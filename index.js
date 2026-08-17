/**
 * @mediflow/obras-sociales-argentina
 * Dataset estructurado y utilidades para búsqueda de Obras Sociales y Prepagas de Argentina.
 */

import obrasSociales from './obras-sociales-argentina.json' with { type: 'json' };

export { obrasSociales };

/**
 * Busca obras sociales por nombre, sigla o código RNOS.
 * @param {string} query 
 * @returns {Array}
 */
export function buscarObraSocial(query) {
  if (!query) return obrasSociales;
  const q = query.toLowerCase().trim();
  return obrasSociales.filter(os => 
    os.nombre.toLowerCase().includes(q) ||
    os.sigla.toLowerCase().includes(q) ||
    os.codigoRNOS.toLowerCase().includes(q) ||
    (os.jurisdiccion && os.jurisdiccion.toLowerCase().includes(q))
  );
}

/**
 * Filtra por tipo (Prepaga, Obra Social Sindical, Obra Social Provincial, etc.)
 * @param {string} tipo
 * @returns {Array}
 */
export function getPorTipo(tipo) {
  return obrasSociales.filter(os => os.tipo.toLowerCase().includes(tipo.toLowerCase()));
}

export default obrasSociales;
