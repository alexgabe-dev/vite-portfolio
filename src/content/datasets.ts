/** Nyílt adatkészletek. A fájlok a public/adatok/<slug>/ mappában vannak, változtatás nélkül. */
export const kkvDataset = {
 path: '/adatok/kkv-weboldalak-2026/',
 name: 'Magyar kkv-weboldalak 2026 – nyílt adatkészlet',
 label: 'Nyílt adatkészlet',
 title: 'Magyar kkv-weboldalak 2026 – nyílt adatkészlet | vizitor.hu',
 description: '986 magyar kkv-főoldal mérése 10 iparágban: mobilsebesség, CrUX, használhatósági alapok, mérőkódok a sütidöntés előtt. Anonimizált CSV, adatszótár, ODbL 1.0.',
 // A README első bekezdése alapján (vizitor kkv-weboldal-felmérés 2026).
 summary: [
  'A vizitor kkv-weboldal-felmérés 2026 nyílt adatkészlete 986 magyarországi kis- és középvállalkozás főoldalának mérését tartalmazza 10 iparágban, 2026. december 3-i állapot szerint.',
  'Benne van a mobilos laborsebesség (Google PageSpeed Insights v5, Lighthouse 13.6.0), ahol elérhető, a CrUX terepi adat, a használhatósági alapok, valamint a mérőkódok és sütik viselkedése a hozzájárulás előtt, egy kattintás nélküli látogatás alapján.',
  'A domainek, URL-ek és cégnevek nem szerepelnek benne.',
 ],
 temporalCoverage: '2026-12-03',
 version: '1.0.0',
 license: 'https://opendatacommons.org/licenses/odbl/1-0/',
 osmCopyright: 'https://www.openstreetmap.org/copyright',
 article: 'https://vizitor.hu/blog/vizitor-kkv-weboldal-felmeres-2026/',
 zip: { file: 'kkv-weboldalak-2026.zip', name: 'Teljes adatcsomag (ZIP)', format: 'application/zip' },
 // A README „Fájlok” táblázata.
 files: [
  { file: 'kkv-weboldalak-2026.csv', content: 'Oldalanként egy sor (986 sor, 47 oszlop), anonimizálva.', format: 'text/csv' },
  { file: 'kkv-weboldalak-2026-iparagak.csv', content: 'Iparági és teljes összesítő (11 sor), ugyanazokkal a küszöbökkel, mint a cikk.', format: 'text/csv' },
  { file: 'adatszotar.csv', content: 'Az oszlopok típusa, mértékegysége és leírása.', format: 'text/csv' },
  { file: 'datapackage.json', content: 'Gépi leírás (Frictionless Data Package).', format: 'application/json' },
  { file: 'README.md', content: 'Ez a leírás: módszertan, felismerési szabályok, korlátok, hivatkozás.', format: 'text/markdown' },
 ],
} as const;

export const datasetFileUrl = (file: string) => kkvDataset.path + file;
