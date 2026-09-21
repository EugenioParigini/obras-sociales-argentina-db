# Obras sociales y prepagas de Argentina

Dataset de MediFlow en JSON y CSV. Incluye agentes del seguro de salud, entidades de medicina prepaga, institutos provinciales y regímenes especiales. También conserva el registro interno `particular` para compatibilidad; este registro no es una entidad de cobertura de salud.

Los datos se recopilan de las fuentes indicadas en `sourceOfficialUrl` y `sourceType` de cada registro. MediFlow no es un registro gubernamental. `lastVerified` indica la fecha de verificación de la fuente para el registro; no certifica que una entidad siga activa hoy.

## Archivos

- `obras-sociales-argentina.json`: registros canónicos, incluido `particular`.
- `obras-sociales-argentina.csv`: los mismos registros en formato tabular, con protección frente a fórmulas de planilla.
- `index.js`: búsqueda y filtrado en JavaScript.
- `reconciliation-report.json`: conciliación de RNAS y RNEMP, con vínculos y casos ambiguos.
- `generate-expanded-dataset.js`: verificación de esta copia publicada. La generación canónica se hace en MediFlow.

El directorio público muestra las entidades de cobertura de salud y omite `particular`. El número actual se calcula desde el JSON canónico durante la generación de la página. Los códigos `codigoRNAS` y `codigoRNOS` son cadenas cuando existe evidencia de registro; los sistemas provinciales pueden tener ambos campos en `null` y conservar un identificador histórico en `legacyId`.

`jurisdiccion` y `provincias` describen la clasificación administrativa del dataset. `coberturaNacional` y `status` quedan en `null` cuando la fuente no demuestra alcance territorial o estado operativo. No se debe interpretar una inscripción como prueba de vigencia, red prestacional o disponibilidad de servicios. Comprobá condiciones y cobertura con la entidad antes de tomar decisiones.

RNEMP registra personas jurídicas de medicina prepaga; una marca pública puede corresponder a más de una inscripción y algunas no tienen vínculo inequívoco. `rnemp` sólo contiene números verificados. Las inscripciones sin enlace no se clasifican como inválidas. El detalle de las 190 inscripciones consultadas, los vínculos y las ambigüedades está en `reconciliation-report.json`.

## Ejemplo

```js
import { buscarObraSocial, getPorId } from './index.js';

const resultados = buscarObraSocial('OSECAC');
const ioma = getPorId('ioma');
console.log(resultados[0].codigoRNAS, ioma.codigoRNAS);
```

El dataset está disponible bajo licencia MIT. Las correcciones de identidad, código o fuente deben documentarse con una fuente institucional comprobable.
