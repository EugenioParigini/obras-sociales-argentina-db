// Compatibility command for the former 69-record generator. The canonical dataset
// is generated in MediFlow; this published snapshot is validated, never rewritten.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const records = JSON.parse(fs.readFileSync(path.join(dir, 'obras-sociales-argentina.json'), 'utf8'));
const csv = fs.readFileSync(path.join(dir, 'obras-sociales-argentina.csv'), 'utf8');
const report = JSON.parse(fs.readFileSync(path.join(dir, 'reconciliation-report.json'), 'utf8'));
const ids = new Set(records.map(record => record.id));
const particular = records.filter(record => record.id === 'particular');
const csvRows = csv.trimEnd().split(/\r?\n/);

if (!Array.isArray(records) || records.length <= 69 || ids.size !== records.length || particular.length !== 1 || particular[0].tipo !== 'Particular') {
  throw new Error('El JSON canónico contiene IDs duplicados, falta Particular o parece una copia antigua.');
}
if (csvRows.length !== records.length + 1 || !csvRows[0].startsWith('id,')) {
  throw new Error('El CSV no coincide con el número de registros del JSON.');
}
if (report.rawRnasUnrepresented.length || report.pseudoRnas.length) {
  throw new Error('La conciliación RNAS declara códigos sin representar o pseudocódigos.');
}
console.log(`Snapshot válido: ${records.length} registros, ${records.length - 1} entidades públicas y 1 Particular.`);
console.log('Fuente generadora: https://github.com/EugenioParigini/MediFlow/blob/master/scripts/tools/ingest-health-entities.mjs');
