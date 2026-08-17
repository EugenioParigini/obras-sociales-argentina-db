# Obras Sociales y Prepagas de Argentina (Dataset Open Source) 🇦🇷

[![license](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/EugenioParigini/obras-sociales-argentina)
[![dataset-size](https://img.shields.io/badge/entidades-69%20obras%20sociales-blue.svg)](https://github.com/EugenioParigini/obras-sociales-argentina)
[![format](https://img.shields.io/badge/format-JSON%20%26%20CSV-blue.svg)](https://mediflow.com.ar)
[![maintained by](https://img.shields.io/badge/maintained%20by-MediFlow-2563eb.svg)](https://mediflow.com.ar)

Dataset estructurado, normalizado y actualizado en formatos **JSON** y **CSV** con los códigos **RNOS** oficiales, siglas, nombres completos, tipos de cobertura y jurisdicciones de **69 Obras Sociales Nacionales, Sindicales, Prepagas Privadas e Institutos Provinciales de Salud de la República Argentina** (Superintendencia de Servicios de Salud - SSSalud).

Desarrollado y mantenido por [MediFlow](https://mediflow.com.ar) — Plataforma integral de gestión médica, historia clínica digital y turnos online en Argentina.

---

## 📂 Contenido del Repositorio

- **`obras-sociales-argentina.json`**: Dataset estructurado en JSON con 69 entidades de salud de todo el país.
- **`obras-sociales-argentina.csv`**: Formato plano delimitado por comas, listo para importar en PostgreSQL, MySQL, Excel, SQLite o Pandas.
- **`index.js`**: Helper para búsqueda y filtrado rápido en proyectos Node.js / JavaScript / TypeScript.

---

## 📋 Estructura de Datos

```json
[
  {
    "id": "osde",
    "nombre": "OSDE Binario",
    "tipo": "Prepaga",
    "sigla": "OSDE",
    "codigoRNOS": "0-0010-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osde.com.ar"
  },
  {
    "id": "ioma",
    "nombre": "Instituto de Obra Médico Asistencial de la Provincia de Buenos Aires",
    "tipo": "Obra Social Provincial",
    "sigla": "IOMA",
    "codigoRNOS": "Provincial-BA",
    "coberturaNacional": false,
    "jurisdiccion": "Buenos Aires",
    "web": "https://www.ioma.gba.gob.ar"
  },
  {
    "id": "osecac",
    "nombre": "Obra Social de Empleados de Comercio y Actividades Civiles",
    "tipo": "Obra Social Sindical",
    "sigla": "OSECAC",
    "codigoRNOS": "1-0620-3",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osecac.org.ar"
  }
]
```

---

## 🏥 Cobertura de Entidades Incluidas

### 1. Prepagas Nacionales
OSDE, Swiss Medical, Galeno, SanCor Salud, Medifé, OMINT, Medicus, Avalian (ex ACA Salud), Prevención Salud, Accord Salud, Federada Salud, Hominis, Bristol Medicine, SIPSSA, Boreal, OSMECON.

### 2. Obras Sociales Sindicales y de Grandes Padrones
OSECAC (Comercio), Unión Personal (UPCN), OSMATA (Mecánicos), UOCRA (Construir Salud), OSUTHGRA (Gastronómicos), OSPSA (Sanidad), OSPLAD (Docentes), OSDOP (Docentes Privados), OSSEG (Seguros), OSPE (Petroleros), OSPEPRI / MEOPP, Luis Pasteur, La Bancaria (OSBA), OSFATLYF (Luz y Fuerza), OSFE (Ferroviaria), OSPAT (Turf), OSPIL (Lecheros - ATILRA), OSPIC (Caucho), OSPIDA (Imprenta), OSFYMT (Farmacéuticos y Bioquímicos), OSAPM (Visitadores Médicos), OSAM (Minería), OSA (Actores).

### 3. Institutos Provinciales de Salud (24 Jurisdicciones)
IOMA (Bs. As.), IAPOS (Santa Fe), Apross (Córdoba), OSEP (Mendoza), OSEP (Catamarca), IPS (Misiones), IPS (Salta), IOSCOR / IPS (Corrientes), INSSSEP (Chaco), IOSPER (Entre Ríos), DOSEP (San Luis), ISSN (Neuquén), IPROSS (Río Negro), SEROS / ISSyS (Chubut), ISJ (Jujuy), IOSEP (Santiago del Estero), SEMPRE (La Pampa), DOS (San Juan), APOS (La Rioja), ObSBA (CABA).

### 4. Entidades Nacionales Especiales y Universitarias
PAMI / INSSJP, IOSFA (Fuerzas Armadas), OSPJN (Poder Judicial de la Nación), DAS (Congreso de la Nación), DOSUBA (UBA), DASPU (UNC).

---

## 🛠️ Cómo Usarlo

### En Node.js / JavaScript:
```javascript
import { buscarObraSocial, getPorTipo } from './index.js';

// Buscar por coincidencia parcial (nombre, sigla o RNOS)
const resultados = buscarObraSocial('comercio');
console.log(resultados[0].sigla); // "OSECAC"

// Filtrar todas las prepagas o provinciales
const provinciales = getPorTipo('Provincial');
console.log(`Obras sociales provinciales: ${provinciales.length}`);
```

### En Python (Pandas):
```python
import pandas as pd

df = pd.read_csv('obras-sociales-argentina.csv')
prepagas = df[df['tipo'] == 'Prepaga']
print(prepagas[['sigla', 'nombre', 'codigoRNOS']])
```

---

## 🤝 Cómo Contribuir
Si querés corregir un código RNOS, actualizar una URL o sumar una mutual / obra social adicional:
1. Hacé un **Fork** de este repositorio.
2. Agregá la entidad a `generate-expanded-dataset.js` y ejecutá `node generate-expanded-dataset.js`.
3. Enviá tu **Pull Request**.

---

## 🚀 Mantenido por MediFlow
Este dataset abierto forma parte de la infraestructura de validación de pacientes en [MediFlow](https://mediflow.com.ar), la plataforma de gestión médica y turnos online para profesionales de la salud y policonsultorios en Argentina.

- 🌐 **Web:** [https://mediflow.com.ar](https://mediflow.com.ar)
- 📄 **Licencia:** MIT (Libre uso comercial, académico y personal).
