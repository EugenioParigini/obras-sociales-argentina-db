# Obras Sociales y Prepagas de Argentina (Dataset Open Source) 🇦🇷

[![license](https://img.shields.io/badge/license-MIT-green.svg)](https://github.com/MediFlowPRO)
[![format](https://img.shields.io/badge/format-JSON%20%26%20CSV-blue.svg)](https://mediflow.com.ar)
[![maintained by](https://img.shields.io/badge/maintained%20by-MediFlow-2563eb.svg)](https://mediflow.com.ar)

Dataset estructurado y actualizado en formatos **JSON** y **CSV** con los códigos, siglas, nombres oficiales y categorías de las principales **Obras Sociales, Prepagas y Mutuales de Salud de la República Argentina** (Superintendencia de Servicios de Salud - SSSalud).

Desarrollado y mantenido por [MediFlow](https://mediflow.com.ar) — Plataforma de gestión médica e historia clínica digital en Argentina.

---

## 📂 Estructura del Dataset (`obras-sociales-argentina.json`)

```json
[
  {
    "id": "osde",
    "nombre": "OSDE Binario",
    "tipo": "Prepaga",
    "sigla": "OSDE",
    "codigoRNOS": "0-0010-0",
    "coberturaNacional": true,
    "web": "https://www.osde.com.ar"
  },
  {
    "id": "swiss-medical",
    "nombre": "Swiss Medical Medicina Privada",
    "tipo": "Prepaga",
    "sigla": "Swiss Medical",
    "coberturaNacional": true,
    "web": "https://www.swissmedical.com.ar"
  },
  {
    "id": "pami",
    "nombre": "Instituto Nacional de Servicios Sociales para Jubilados y Pensionados",
    "tipo": "Obra Social Nacional",
    "sigla": "PAMI / INSSJP",
    "codigoRNOS": "5-0080-0",
    "coberturaNacional": true,
    "web": "https://www.pami.org.ar"
  }
]
```

---

## 🛠️ Cómo Usarlo en tu Proyecto

### En JavaScript / Node.js:
```javascript
import obrasSociales from './obras-sociales-argentina.json' assert { type: 'json' };

// Buscar por nombre o sigla
const prepagas = obrasSociales.filter(os => os.tipo === 'Prepaga');
console.log(`Total prepagas indexadas: ${prepagas.length}`);
```

---

## 🏥 Acerca de MediFlow
Este dataset es mantenido y utilizado en los selectores de pacientes de [MediFlow](https://mediflow.com.ar), el software médico más rápido de Argentina con historia clínica digital, turnero online y dictado por voz con Inteligencia Artificial.

- 🌐 [Sitio Web Oficial](https://mediflow.com.ar)
- 📋 [Software Médico Argentina](https://mediflow.com.ar/software-medico-argentina)
- 📄 Licencia: MIT (Libre uso comercial y académico).
