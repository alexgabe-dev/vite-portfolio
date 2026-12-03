#!/usr/bin/env node
// SHA-256 ellenőrzőösszegek egy adatkészlet fájljaihoz: public/adatok/<slug>/SHA256SUMS.txt (sha256sum formátum).
// Az adatfájlokat nem módosítja. A build ellenőrzi, hogy az összegek egyeznek-e a közzétett fájlokkal.
// Használat: node scripts/dataset-checksums.mjs <slug>
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
const slug = process.argv[2];
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) { console.error('Használat: node scripts/dataset-checksums.mjs <slug>'); process.exit(1); }
const dir = `public/adatok/${slug}`;
const names = (await readdir(dir)).filter(name => name !== 'SHA256SUMS.txt' && !name.startsWith('.')).sort();
const lines = [];
for (const name of names) {
 if (!(await stat(`${dir}/${name}`)).isFile()) continue;
 lines.push(`${createHash('sha256').update(await readFile(`${dir}/${name}`)).digest('hex')}  ${name}`);
}
await writeFile(`${dir}/SHA256SUMS.txt`, lines.join('\n') + '\n');
console.log(`${dir}/SHA256SUMS.txt: ${lines.length} fájl, ${(await stat(`${dir}/SHA256SUMS.txt`)).size} bájt`);
