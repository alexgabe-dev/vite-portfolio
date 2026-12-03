#!/usr/bin/env node
// Az adatszótárból (public/adatok/<slug>/adatszotar.csv, oszlopok: oszlop, tipus, mertekegyseg, leiras)
// legenerálja a src/content/datasets/<slug>.variables.ts fájlt. Az „id” oszlop kimarad.
// Használat: node scripts/dataset-variables.mjs <slug>
import { readFile, writeFile } from 'node:fs/promises';
const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) { console.error('Használat: node scripts/dataset-variables.mjs <slug>'); process.exit(1); }
const text = (await readFile(`public/adatok/${slug}/adatszotar.csv`, 'utf8')).replace(/^﻿/, '');
function parse(csv) {
 const rows = []; let row = [], field = '', quoted = false;
 for (let i = 0; i < csv.length; i++) {
  const c = csv[i];
  if (quoted) { if (c === '"' && csv[i + 1] === '"') { field += '"'; i++; } else if (c === '"') quoted = false; else field += c; }
  else if (c === '"') quoted = true;
  else if (c === ',') { row.push(field); field = ''; }
  else if (c === '\n' || c === '\r') { if (c === '\r' && csv[i + 1] === '\n') i++; row.push(field); field = ''; if (row.some(Boolean)) rows.push(row); row = []; }
  else field += c;
 }
 if (field || row.length) { row.push(field); rows.push(row); }
 return rows;
}
const [header, ...rows] = parse(text);
const col = name => { const i = header.indexOf(name); if (i < 0) throw Error(`Hiányzó oszlop az adatszótárban: ${name}`); return i; };
const [iName, iUnit, iDesc] = [col('oszlop'), col('mertekegyseg'), col('leiras')];
const variables = rows.filter(r => r[iName] && r[iName] !== 'id').map(r => ({ name: r[iName], description: r[iDesc], ...(r[iUnit] ? { unit: r[iUnit] } : {}) }));
const out = `/** A ${slug} oszlopai az adatszotar.csv alapján (generálva: node scripts/dataset-variables.mjs ${slug}). */\nimport type { DatasetVariable } from "./types";\nexport const variables: DatasetVariable[] = ${JSON.stringify(variables, null, 1)};\n`;
await writeFile(`src/content/datasets/${slug}.variables.ts`, out);
console.log(`${variables.length} változó → src/content/datasets/${slug}.variables.ts`);
