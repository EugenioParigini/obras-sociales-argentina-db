import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OBRAS_SOCIALES = [
  {
    "id": "particular",
    "nombre": "Particular / Privado",
    "tipo": "Particular",
    "sigla": "PARTICULAR",
    "codigoRNOS": "N/A",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": ""
  },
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
    "id": "swiss-medical",
    "nombre": "Swiss Medical Medicina Privada",
    "tipo": "Prepaga",
    "sigla": "SMG",
    "codigoRNOS": "0-0020-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.swissmedical.com.ar"
  },
  {
    "id": "galeno",
    "nombre": "Galeno Argentina",
    "tipo": "Prepaga",
    "sigla": "GALENO",
    "codigoRNOS": "0-0030-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.e-galeno.com.ar"
  },
  {
    "id": "sancor-salud",
    "nombre": "SanCor Salud",
    "tipo": "Prepaga",
    "sigla": "SANCOR",
    "codigoRNOS": "0-0040-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.sancorsalud.com.ar"
  },
  {
    "id": "medife",
    "nombre": "Medifé Asociación Civil",
    "tipo": "Prepaga",
    "sigla": "MEDIFE",
    "codigoRNOS": "0-0050-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.medife.com.ar"
  },
  {
    "id": "omint",
    "nombre": "Omint de Servicios de Salud",
    "tipo": "Prepaga",
    "sigla": "OMINT",
    "codigoRNOS": "0-0060-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.omint.com.ar"
  },
  {
    "id": "medicus",
    "nombre": "Medicus Medicina Prepaga",
    "tipo": "Prepaga",
    "sigla": "MEDICUS",
    "codigoRNOS": "0-0070-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.medicus.com.ar"
  },
  {
    "id": "avalian",
    "nombre": "Avalian Cobertura Médica (ex ACA Salud)",
    "tipo": "Prepaga",
    "sigla": "AVALIAN",
    "codigoRNOS": "0-0080-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.avalian.com"
  },
  {
    "id": "prevencion-salud",
    "nombre": "Prevención Salud (Grupo Sancor Seguros)",
    "tipo": "Prepaga",
    "sigla": "PREVENCION",
    "codigoRNOS": "0-0090-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.prevencionsalud.com.ar"
  },
  {
    "id": "accord-salud",
    "nombre": "Accord Salud / Unión Personal",
    "tipo": "Obra Social / Prepaga",
    "sigla": "ACCORD / UP",
    "codigoRNOS": "1-2640-1",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.accordsalud.com.ar"
  },
  {
    "id": "union-personal",
    "nombre": "Obra Social de la Unión del Personal Civil de la Nación (UPCN)",
    "tipo": "Obra Social Nacional",
    "sigla": "UNION PERSONAL",
    "codigoRNOS": "1-2640-1",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.unionpersonal.com.ar"
  },
  {
    "id": "pami",
    "nombre": "Instituto Nacional de Servicios Sociales para Jubilados y Pensionados",
    "tipo": "Obra Social Nacional",
    "sigla": "PAMI / INSSJP",
    "codigoRNOS": "5-0080-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.pami.org.ar"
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
    "id": "iapos",
    "nombre": "Instituto Autárquico Provincial de Obra Social de Santa Fe",
    "tipo": "Obra Social Provincial",
    "sigla": "IAPOS",
    "codigoRNOS": "Provincial-SF",
    "coberturaNacional": false,
    "jurisdiccion": "Santa Fe",
    "web": "https://www.santafe.gob.ar/iapos"
  },
  {
    "id": "apross",
    "nombre": "Administración Provincial del Seguro de Salud de Córdoba",
    "tipo": "Obra Social Provincial",
    "sigla": "APROSS",
    "codigoRNOS": "Provincial-CBA",
    "coberturaNacional": false,
    "jurisdiccion": "Córdoba",
    "web": "https://www.apross.gov.ar"
  },
  {
    "id": "osep-mendoza",
    "nombre": "Obra Social de Empleados Públicos de Mendoza",
    "tipo": "Obra Social Provincial",
    "sigla": "OSEP MENDOZA",
    "codigoRNOS": "Provincial-MDZ",
    "coberturaNacional": false,
    "jurisdiccion": "Mendoza",
    "web": "https://osep.mendoza.gov.ar"
  },
  {
    "id": "osep-catamarca",
    "nombre": "Obra Social de Empleados Públicos de Catamarca",
    "tipo": "Obra Social Provincial",
    "sigla": "OSEP CATAMARCA",
    "codigoRNOS": "Provincial-CAT",
    "coberturaNacional": false,
    "jurisdiccion": "Catamarca",
    "web": "https://www.osep.gob.ar"
  },
  {
    "id": "ips-misiones",
    "nombre": "Instituto de Previsión Social de Misiones",
    "tipo": "Obra Social Provincial",
    "sigla": "IPS MISIONES",
    "codigoRNOS": "Provincial-MIS",
    "coberturaNacional": false,
    "jurisdiccion": "Misiones",
    "web": "https://ipsmisiones.com.ar"
  },
  {
    "id": "ips-salta",
    "nombre": "Instituto Provincial de Salud de Salta",
    "tipo": "Obra Social Provincial",
    "sigla": "IPS SALTA",
    "codigoRNOS": "Provincial-SLA",
    "coberturaNacional": false,
    "jurisdiccion": "Salta",
    "web": "https://ipssalta.gov.ar"
  },
  {
    "id": "ips-corrientes",
    "nombre": "Instituto de Previsión Social de Corrientes / IOSCOR",
    "tipo": "Obra Social Provincial",
    "sigla": "IOSCOR / IPS",
    "codigoRNOS": "Provincial-CRR",
    "coberturaNacional": false,
    "jurisdiccion": "Corrientes",
    "web": "https://www.ioscor.gob.ar"
  },
  {
    "id": "insssep-chaco",
    "nombre": "Instituto de Seguridad Social, Seguros y Préstamos del Chaco",
    "tipo": "Obra Social Provincial",
    "sigla": "INSSSEP",
    "codigoRNOS": "Provincial-CHA",
    "coberturaNacional": false,
    "jurisdiccion": "Chaco",
    "web": "https://www.insssep.gob.ar"
  },
  {
    "id": "iosper-entre-rios",
    "nombre": "Instituto de Obra Social de la Provincia de Entre Ríos",
    "tipo": "Obra Social Provincial",
    "sigla": "IOSPER",
    "codigoRNOS": "Provincial-ER",
    "coberturaNacional": false,
    "jurisdiccion": "Entre Ríos",
    "web": "https://www.iosper.gov.ar"
  },
  {
    "id": "dosep-san-luis",
    "nombre": "Dirección de Obra Social del Estado Provincial de San Luis",
    "tipo": "Obra Social Provincial",
    "sigla": "DOSEP",
    "codigoRNOS": "Provincial-SL",
    "coberturaNacional": false,
    "jurisdiccion": "San Luis",
    "web": "http://dosep.sanluis.gov.ar"
  },
  {
    "id": "issn-neuquen",
    "nombre": "Instituto de Seguridad Social del Neuquén",
    "tipo": "Obra Social Provincial",
    "sigla": "ISSN",
    "codigoRNOS": "Provincial-NQN",
    "coberturaNacional": false,
    "jurisdiccion": "Neuquén",
    "web": "https://www.issn.gov.ar"
  },
  {
    "id": "ipross-rio-negro",
    "nombre": "Instituto Provincial del Seguro de Salud de Río Negro",
    "tipo": "Obra Social Provincial",
    "sigla": "IPROSS",
    "codigoRNOS": "Provincial-RN",
    "coberturaNacional": false,
    "jurisdiccion": "Río Negro",
    "web": "https://ipross.rionegro.gov.ar"
  },
  {
    "id": "seros-chubut",
    "nombre": "Instituto de Seguridad Social y Seguros del Chubut (SEROS)",
    "tipo": "Obra Social Provincial",
    "sigla": "SEROS / ISSyS",
    "codigoRNOS": "Provincial-CHU",
    "coberturaNacional": false,
    "jurisdiccion": "Chubut",
    "web": "https://www.issys.gov.ar"
  },
  {
    "id": "isj-jujuy",
    "nombre": "Instituto de Seguros de Jujuy",
    "tipo": "Obra Social Provincial",
    "sigla": "ISJ",
    "codigoRNOS": "Provincial-JUJ",
    "coberturaNacional": false,
    "jurisdiccion": "Jujuy",
    "web": "http://isj.gov.ar"
  },
  {
    "id": "iosep-santiago",
    "nombre": "Instituto de Obra Social del Empleado Provincial de Santiago del Estero",
    "tipo": "Obra Social Provincial",
    "sigla": "IOSEP",
    "codigoRNOS": "Provincial-SDE",
    "coberturaNacional": false,
    "jurisdiccion": "Santiago del Estero",
    "web": "https://www.iosep.gob.ar"
  },
  {
    "id": "sempre-la-pampa",
    "nombre": "Servicio Médico Previsional de La Pampa",
    "tipo": "Obra Social Provincial",
    "sigla": "SEMPRE",
    "codigoRNOS": "Provincial-LP",
    "coberturaNacional": false,
    "jurisdiccion": "La Pampa",
    "web": "https://www.isslapampa.gob.ar/sempre"
  },
  {
    "id": "dos-san-juan",
    "nombre": "Dirección de Obra Social de San Juan",
    "tipo": "Obra Social Provincial",
    "sigla": "DOS SAN JUAN",
    "codigoRNOS": "Provincial-SJ",
    "coberturaNacional": false,
    "jurisdiccion": "San Juan",
    "web": "https://obrasocial.sanjuan.gob.ar"
  },
  {
    "id": "apos-la-rioja",
    "nombre": "Administración Provincial de Obra Social de La Rioja",
    "tipo": "Obra Social Provincial",
    "sigla": "APOS",
    "codigoRNOS": "Provincial-LR",
    "coberturaNacional": false,
    "jurisdiccion": "La Rioja",
    "web": "https://aposlr.gob.ar"
  },
  {
    "id": "iosfa",
    "nombre": "Instituto de Obra Social de las Fuerzas Armadas y de Seguridad",
    "tipo": "Obra Social Nacional Especial",
    "sigla": "IOSFA",
    "codigoRNOS": "5-0020-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://iosfa.gob.ar"
  },
  {
    "id": "ospjn",
    "nombre": "Obra Social del Poder Judicial de la Nación",
    "tipo": "Obra Social Nacional Especial",
    "sigla": "OSPJN",
    "codigoRNOS": "9-0010-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.ospjn.gov.ar"
  },
  {
    "id": "das-congreso",
    "nombre": "Dirección de Ayuda Social del Congreso de la Nación",
    "tipo": "Obra Social Especial",
    "sigla": "DAS",
    "codigoRNOS": "9-0020-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.das.gob.ar"
  },
  {
    "id": "dosuba",
    "nombre": "Dirección de Obra Social de la Universidad de Buenos Aires",
    "tipo": "Obra Social Universitaria",
    "sigla": "DOSUBA",
    "codigoRNOS": "7-0010-0",
    "coberturaNacional": false,
    "jurisdiccion": "CABA / Bs. As.",
    "web": "https://www.dosuba.uba.ar"
  },
  {
    "id": "daspu",
    "nombre": "Dirección de Asistencia Social del Personal de la Universidad Nacional de Córdoba",
    "tipo": "Obra Social Universitaria",
    "sigla": "DASPU",
    "codigoRNOS": "7-0020-0",
    "coberturaNacional": false,
    "jurisdiccion": "Córdoba",
    "web": "https://daspu.com.ar"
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
  },
  {
    "id": "osdepym",
    "nombre": "Obra Social de Empresarios, Profesionales y Monotributistas",
    "tipo": "Obra Social",
    "sigla": "OSDEPYM",
    "codigoRNOS": "4-0080-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osdepym.com.ar"
  },
  {
    "id": "osmata",
    "nombre": "Obra Social del Sindicato de Mecánicos y Afines del Transporte Automotor",
    "tipo": "Obra Social Sindical",
    "sigla": "OSMATA",
    "codigoRNOS": "1-1220-4",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osmata.com.ar"
  },
  {
    "id": "uocra-construir-salud",
    "nombre": "Obra Social del Personal de la Construcción (Construir Salud)",
    "tipo": "Obra Social Sindical",
    "sigla": "UOCRA / CONSTRUIR SALUD",
    "codigoRNOS": "1-0570-1",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.construirsalud.com.ar"
  },
  {
    "id": "osuthgra",
    "nombre": "Obra Social de la Unión de Trabajadores Hoteleros y Gastronómicos de la República Argentina",
    "tipo": "Obra Social Sindical",
    "sigla": "OSUTHGRA",
    "codigoRNOS": "1-0880-1",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osuthgra.org.ar"
  },
  {
    "id": "ospsa-sanidad",
    "nombre": "Obra Social del Personal de la Sanidad Argentina",
    "tipo": "Obra Social Sindical",
    "sigla": "OSPSA / SANIDAD",
    "codigoRNOS": "1-1800-4",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.sanidad.org.ar"
  },
  {
    "id": "osplad",
    "nombre": "Obra Social para la Actividad Docente",
    "tipo": "Obra Social Sindical",
    "sigla": "OSPLAD",
    "codigoRNOS": "1-2550-3",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osplad.org.ar"
  },
  {
    "id": "osdop",
    "nombre": "Obra Social de Docentes Particulares (SADOP)",
    "tipo": "Obra Social Sindical",
    "sigla": "OSDOP",
    "codigoRNOS": "1-0740-8",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osdop.org.ar"
  },
  {
    "id": "osseg",
    "nombre": "Obra Social del Seguro y Reaseguros",
    "tipo": "Obra Social Sindical",
    "sigla": "OSSEG",
    "codigoRNOS": "1-1970-4",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osseg.org.ar"
  },
  {
    "id": "ospe",
    "nombre": "Obra Social de Petroleros (OSPE)",
    "tipo": "Obra Social",
    "sigla": "OSPE",
    "codigoRNOS": "1-1580-9",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.ospesalud.com.ar"
  },
  {
    "id": "ospepri",
    "nombre": "Obra Social de Petroleros Privados de Río Negro, Neuquén y La Pampa (Meopp)",
    "tipo": "Obra Social",
    "sigla": "OSPEPRI / MEOPP",
    "codigoRNOS": "1-1600-4",
    "coberturaNacional": false,
    "jurisdiccion": "Patagonia Norte",
    "web": "https://meoppsalud.org.ar"
  },
  {
    "id": "luis-pasteur",
    "nombre": "Obra Social del Personal de Dirección de la Sanidad Argentina (Luis Pasteur)",
    "tipo": "Obra Social de Dirección",
    "sigla": "LUIS PASTEUR",
    "codigoRNOS": "4-0070-3",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.oslpasteur.com.ar"
  },
  {
    "id": "bancaria-osba",
    "nombre": "Instituto de Servicios Sociales Bancarios (La Bancaria)",
    "tipo": "Obra Social Sindical",
    "sigla": "LA BANCARIA / OSBA",
    "codigoRNOS": "1-0280-9",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osba.org.ar"
  },
  {
    "id": "osfatlyf",
    "nombre": "Obra Social de la Federación Argentina de Trabajadores de Luz y Fuerza",
    "tipo": "Obra Social Sindical",
    "sigla": "OSFATLYF",
    "codigoRNOS": "1-1020-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osfatlyf.org"
  },
  {
    "id": "osfe",
    "nombre": "Obra Social Ferroviaria",
    "tipo": "Obra Social Sindical",
    "sigla": "OSFE",
    "codigoRNOS": "1-0780-2",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osfe.org.ar"
  },
  {
    "id": "ospat",
    "nombre": "Obra Social del Personal de la Actividad del Turf",
    "tipo": "Obra Social Sindical",
    "sigla": "OSPAT",
    "codigoRNOS": "1-2360-8",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.ospat.com.ar"
  },
  {
    "id": "osap",
    "nombre": "Asociación Mutual del Personal de Aceros Paraná (OSAP)",
    "tipo": "Mutual / Prepaga Regional",
    "sigla": "OSAP",
    "codigoRNOS": "0-0110-0",
    "coberturaNacional": false,
    "jurisdiccion": "Buenos Aires / Santa Fe",
    "web": "https://www.osap.org.ar"
  },
  {
    "id": "boreal",
    "nombre": "Boreal Cobertura de Salud",
    "tipo": "Prepaga Regional",
    "sigla": "BOREAL",
    "codigoRNOS": "0-0120-0",
    "coberturaNacional": false,
    "jurisdiccion": "NOA / Cuyo / Centro",
    "web": "https://borealsalud.com.ar"
  },
  {
    "id": "federada-salud",
    "nombre": "Federada Salud (Federada 25 de Junio)",
    "tipo": "Mutual / Prepaga",
    "sigla": "FEDERADA SALUD",
    "codigoRNOS": "0-0130-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.federada.com"
  },
  {
    "id": "hominis",
    "nombre": "Hominis Medicina Prepaga (Sanatorio Güemes)",
    "tipo": "Prepaga",
    "sigla": "HOMINIS",
    "codigoRNOS": "0-0140-0",
    "coberturaNacional": false,
    "jurisdiccion": "AMBA / CABA",
    "web": "https://www.hominis.com.ar"
  },
  {
    "id": "bristol-medicine",
    "nombre": "Bristol Medicine",
    "tipo": "Prepaga",
    "sigla": "BRISTOL",
    "codigoRNOS": "0-0150-0",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.bristolmedicine.com.ar"
  },
  {
    "id": "sipssa",
    "nombre": "SIPSSA Medicina Prepaga",
    "tipo": "Prepaga Regional",
    "sigla": "SIPSSA",
    "codigoRNOS": "0-0160-0",
    "coberturaNacional": false,
    "jurisdiccion": "Córdoba",
    "web": "https://sipssa.com.ar"
  },
  {
    "id": "osfymt",
    "nombre": "Obra Social de Farmacéuticos y Bioquímicos",
    "tipo": "Obra Social Sindical",
    "sigla": "OSFYMT",
    "codigoRNOS": "1-0790-1",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osfymt.org.ar"
  },
  {
    "id": "osapm",
    "nombre": "Obra Social de Agentes de Propaganda Médica (Visitadores Médicos)",
    "tipo": "Obra Social Sindical",
    "sigla": "OSAPM",
    "codigoRNOS": "1-0210-6",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.apm.org.ar"
  },
  {
    "id": "ospil",
    "nombre": "Obra Social del Personal de la Industria Lechera (ATILRA)",
    "tipo": "Obra Social Sindical",
    "sigla": "OSPIL / ATILRA",
    "codigoRNOS": "1-0940-2",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.ospil.com.ar"
  },
  {
    "id": "ospic",
    "nombre": "Obra Social del Personal de la Industria del Caucho",
    "tipo": "Obra Social Sindical",
    "sigla": "OSPIC",
    "codigoRNOS": "1-0440-7",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.ospic.com.ar"
  },
  {
    "id": "ospida",
    "nombre": "Obra Social del Personal de Imprentas, Diarios y Afines",
    "tipo": "Obra Social Sindical",
    "sigla": "OSPIDA",
    "codigoRNOS": "1-0910-5",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.ospida.org.ar"
  },
  {
    "id": "ospore",
    "nombre": "Obra Social del Personal de Organismos de Control Externo",
    "tipo": "Obra Social",
    "sigla": "OSPORE",
    "codigoRNOS": "1-1490-1",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.ospore.org.ar"
  },
  {
    "id": "osa-actores",
    "nombre": "Obra Social de Actores",
    "tipo": "Obra Social Sindical",
    "sigla": "OSA",
    "codigoRNOS": "1-0020-7",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.actores.org.ar"
  },
  {
    "id": "osam-minera",
    "nombre": "Obra Social de la Actividad Minera",
    "tipo": "Obra Social Sindical",
    "sigla": "OSAM",
    "codigoRNOS": "1-1140-5",
    "coberturaNacional": true,
    "jurisdiccion": "Nacional",
    "web": "https://www.osam.org.ar"
  },
  {
    "id": "osmecon",
    "nombre": "OSMECON Salud (Círculos Médicos de la Provincia de Buenos Aires)",
    "tipo": "Prepaga / Entidad Médica",
    "sigla": "OSMECON",
    "codigoRNOS": "0-0170-0",
    "coberturaNacional": false,
    "jurisdiccion": "Buenos Aires",
    "web": "https://www.osmecon.com.ar"
  },
  {
    "id": "obsba",
    "nombre": "Obra Social de la Ciudad de Buenos Aires (ObSBA)",
    "tipo": "Obra Social Municipal / CABA",
    "sigla": "ObSBA",
    "codigoRNOS": "Provincial-CABA",
    "coberturaNacional": false,
    "jurisdiccion": "CABA",
    "web": "https://www.obsba.org.ar"
  }
];

// 1. Guardar JSON
const jsonPath = path.join(__dirname, 'obras-sociales-argentina.json');
fs.writeFileSync(jsonPath, JSON.stringify(OBRAS_SOCIALES, null, 2), 'utf8');
console.log(`✅ [JSON] Guardadas ${OBRAS_SOCIALES.length} obras sociales en ${jsonPath}`);

// 2. Guardar CSV
const csvPath = path.join(__dirname, 'obras-sociales-argentina.csv');
const headers = ['id', 'nombre', 'tipo', 'sigla', 'codigoRNOS', 'coberturaNacional', 'jurisdiccion', 'web'];
const csvRows = [headers.join(',')];

for (const item of OBRAS_SOCIALES) {
  const row = [
    `"${item.id}"`,
    `"${item.nombre.replace(/"/g, '""')}"`,
    `"${item.tipo}"`,
    `"${item.sigla}"`,
    `"${item.codigoRNOS}"`,
    item.coberturaNacional ? 'true' : 'false',
    `"${item.jurisdiccion}"`,
    `"${item.web}"`
  ];
  csvRows.push(row.join(','));
}

fs.writeFileSync(csvPath, csvRows.join('\n'), 'utf8');
console.log(`✅ [CSV] Guardadas ${OBRAS_SOCIALES.length} filas en ${csvPath}`);
