/**
 * @mediflow/obras-sociales-argentina
 * Dataset estructurado y utilidades para búsqueda de Obras Sociales, Agentes RNAS y Prepagas de Argentina.
 */

import obrasSociales from './obras-sociales-argentina.json' with { type: 'json' };

export { obrasSociales };

/**
 * Normaliza un texto eliminando acentos, puntuación redundante y convirtiendo a minúsculas.
 * @param {string} str
 * @returns {string}
 */
export function normalizeText(str) {
  if (!str) return '';
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

/**
 * Normaliza un código RNAS/RNOS extrayendo únicamente los dígitos.
 * @param {string|number} code
 * @returns {string}
 */
export function normalizeDigits(code) {
  if (!code) return '';
  return String(code).replace(/\D/g, '');
}

/**
 * Busca obras sociales y entidades de salud por múltiples criterios normalizados.
 * Busca por:
 * - Nombre comercial y de fantasía
 * - Razón social / Nombre legal
 * - Sigla y acrónimos
 * - Aliases y nombres históricos
 * - Código RNAS oficial (con o sin guiones)
 * - Código RNOS histórico (si aplica)
 * - Número de registro RNEMP (prepagas)
 * - Jurisdicción y provincias administrativas
 *
 * @param {string} query
 * @param {Array} [dataset=obrasSociales]
 * @returns {Array}
 */
export function buscarObraSocial(query, dataset = obrasSociales) {
  if (!query || !query.trim()) return dataset;

  const rawQ = query.trim();
  const qNorm = normalizeText(rawQ);
  const qDigits = normalizeDigits(rawQ);
  const isDigitQuery = qDigits.length >= 3 && /^\d+$/.test(qDigits);

  return dataset.filter(os => {
    // 1. Coincidencia por código RNAS o RNOS con dígitos
    if (isDigitQuery) {
      if (os.codigoRNAS) {
        const rnasDigits = normalizeDigits(os.codigoRNAS);
        if (rnasDigits.includes(qDigits) || rnasDigits.endsWith(qDigits)) return true;
      }
      if (os.codigoRNOS) {
        const rnosDigits = normalizeDigits(os.codigoRNOS);
        if (rnosDigits.includes(qDigits) || rnosDigits.endsWith(qDigits)) return true;
      }
      if (os.rnemp && String(os.rnemp).includes(qDigits)) {
        return true;
      }
    }

    // 2. Coincidencia por texto normalizado en Sigla
    if (os.sigla && normalizeText(os.sigla).includes(qNorm)) return true;

    // 3. Coincidencia por Nombre y Nombre Legal
    if (os.nombre && normalizeText(os.nombre).includes(qNorm)) return true;
    if (os.nombreLegal && normalizeText(os.nombreLegal).includes(qNorm)) return true;

    // 4. Coincidencia en Aliases
    if (Array.isArray(os.aliases)) {
      for (const alias of os.aliases) {
        if (normalizeText(alias).includes(qNorm)) return true;
      }
    }

    // 5. Coincidencia exacta o parcial de código RNAS/RNOS formateado
    if (os.codigoRNAS && normalizeText(os.codigoRNAS).includes(qNorm)) return true;
    if (os.codigoRNOS && normalizeText(os.codigoRNOS).includes(qNorm)) return true;
    if (os.legacyId && normalizeText(os.legacyId).includes(qNorm)) return true;

    // 6. Coincidencia en Jurisdicción o Provincias
    if (os.jurisdiccion && normalizeText(os.jurisdiccion).includes(qNorm)) return true;
    if (Array.isArray(os.provincias)) {
      for (const prov of os.provincias) {
        if (normalizeText(prov).includes(qNorm)) return true;
      }
    }

    // 7. Coincidencia por Tipo o Subtipo
    if (os.tipo && normalizeText(os.tipo).includes(qNorm)) return true;
    if (os.subtipo && normalizeText(os.subtipo).includes(qNorm)) return true;

    return false;
  });
}

/**
 * Filtra entidades por tipo canónico.
 * @param {string} tipo
 * @param {Array} [dataset=obrasSociales]
 * @returns {Array}
 */
export function getPorTipo(tipo, dataset = obrasSociales) {
  if (!tipo || tipo === 'todas') return dataset;
  const tNorm = normalizeText(tipo);
  return dataset.filter(os => os.tipo && normalizeText(os.tipo).includes(tNorm));
}

/**
 * Filtra entidades por jurisdicción.
 * @param {string} jurisdiccion
 * @param {Array} [dataset=obrasSociales]
 * @returns {Array}
 */
export function getPorJurisdiccion(jurisdiccion, dataset = obrasSociales) {
  if (!jurisdiccion || jurisdiccion === 'todas') return dataset;
  const jNorm = normalizeText(jurisdiccion);
  return dataset.filter(os => {
    if (os.jurisdiccion && normalizeText(os.jurisdiccion) === jNorm) return true;
    if (Array.isArray(os.provincias)) {
      return os.provincias.some(p => normalizeText(p) === jNorm);
    }
    return false;
  });
}

/**
 * Obtiene una entidad por su ID o Slug canónico.
 * @param {string} idOrSlug
 * @param {Array} [dataset=obrasSociales]
 * @returns {Object|null}
 */
export function getPorId(idOrSlug, dataset = obrasSociales) {
  if (!idOrSlug) return null;
  const target = String(idOrSlug).toLowerCase().trim();
  return dataset.find(os => os.id === target || os.slug === target) || null;
}

export default obrasSociales;
