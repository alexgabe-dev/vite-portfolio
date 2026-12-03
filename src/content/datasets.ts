/** Nyílt adatkészletek. A fájlok a public/adatok/<slug>/ mappában vannak, változtatás nélkül. */
export type DataFileKind = 'folder' | 'csv' | 'json' | 'md' | 'zip';

export const dataIndex = {
 path: '/adatok/',
 label: 'Adatok',
 title: 'Nyílt adatok: letölthető kutatási adatkészletek | vizitor.hu',
 description: 'A vizitor saját méréseinek nyílt adatai: anonimizált CSV-fájlok adatszótárral, géppel olvasható leírással és ODbL 1.0 licenccel, szabadon letölthetően.',
 catalogName: 'vizitor nyílt adatok',
};

export const kkvDataset = {
 path: '/adatok/kkv-weboldalak-2026/',
 slug: 'kkv-weboldalak-2026',
 name: 'Magyar kkv-weboldalak 2026 – nyílt adatkészlet',
 label: 'Magyar kkv-weboldalak 2026',
 title: 'Magyar kkv-weboldalak 2026 – nyílt adatkészlet | vizitor.hu',
 description: '986 magyar kkv-főoldal mérése 10 iparágban: mobilsebesség, CrUX, használhatósági alapok, mérőkódok a sütidöntés előtt. Anonimizált CSV, adatszótár, ODbL 1.0.',
 // A README első bekezdése alapján (vizitor kkv-weboldal-felmérés 2026).
 summary: [
  'A vizitor kkv-weboldal-felmérés 2026 nyílt adatkészlete 986 magyarországi kis- és középvállalkozás főoldalának mérését tartalmazza 10 iparágban, 2026. december 3-i állapot szerint.',
  'Benne van a mobilos laborsebesség (Google PageSpeed Insights v5, Lighthouse 13.6.0), ahol elérhető, a CrUX terepi adat, a használhatósági alapok, valamint a mérőkódok és sütik viselkedése a hozzájárulás előtt, egy kattintás nélküli látogatás alapján.',
  'A domainek, URL-ek és cégnevek nem szerepelnek benne.',
 ],
 facts: [
  { value: '986', label: 'mért főoldal' },
  { value: '10', label: 'iparág' },
  { value: '47', label: 'oszlop' },
  { value: 'ODbL 1.0', label: 'licenc' },
 ],
 // A README „Viszonyítási alapok” táblázata.
 bases: [
  ['Teljes minta', '986'],
  ['Elérhető oldalak (elérhetőség, HTTPS)', '831'],
  ['Laborsebesség (pontszám, LCP, TBT, méret)', '818'],
  ['Sikeres PageSpeed-mérés', '823'],
  ['Böngészős mérés (viewport, linkek, mérőkódok, banner)', '828'],
  ['Terepi (CrUX) adat', '260'],
 ],
 // Oszlopcsoportok az adatszótár alapján.
 groups: [
  { title: 'Elérhetőség és HTTPS', columns: ['status', 'http_status', 'https_ok', 'http_to_https'] },
  { title: 'Mobil laborsebesség (PageSpeed Insights, Lighthouse 13.6.0)', columns: ['psi_score', 'lcp_ms', 'cls', 'tbt_ms', 'fcp_ms', 'speed_index_ms', 'total_kb', 'request_count'] },
  { title: 'Terepi adat (CrUX, 75. percentilis)', columns: ['crux_scope', 'crux_overall', 'crux_lcp_p75_ms', 'crux_cls_p75', 'crux_inp_p75_ms', 'crux_fcp_p75_ms', 'crux_ttfb_p75_ms'] },
  { title: 'Használhatósági alapok', columns: ['has_viewport', 'tel_link_count', 'mailto_link_count', 'form_count', 'footer_year'] },
  { title: 'Mérőkódok és sütik a hozzájárulás előtt', columns: ['tracker_before_consent', 'tracker_google_analytics', 'tracker_facebook', 'tracker_clarity', 'tracker_doubleclick', 'tracker_tiktok', 'tracker_hotjar', 'tracker_count', 'google_tag_manager_loaded', 'google_consent_gcs', 'tracking_cookies', 'banner_visible', 'banner_provider', 'cmp_scripts'] },
  { title: 'Platform és besorolás', columns: ['iparag', 'regio', 'cms', 'cms_detail', 'kozel_ures_oldal'] },
 ],
 measurementTechnique: [
  'Google PageSpeed Insights API v5, mobil stratégia (Lighthouse 13.6.0, szimulált lassítás)',
  'Chrome User Experience Report (CrUX) terepi adat a PageSpeed Insights válaszából',
  'Playwright által vezérelt Chromium, friss böngészőkontextus, kattintás nélkül',
 ],
 faq: [
  ['Mit tartalmaz a Magyar kkv-weboldalak 2026 adatkészlet?', 'Oldalanként egy sort 986 magyarországi kkv-főoldalról 10 iparágban, 47 oszloppal: mobil laborsebesség (PageSpeed Insights v5, Lighthouse 13.6.0), CrUX terepi adat, HTTPS és használhatósági alapok, valamint a mérőkódok, sütik és sütibannerek viselkedése a hozzájárulás előtt. A mérés 2026. december 3-án készült.'],
  ['Milyen licenccel használható fel az adatkészlet?', 'Open Database License (ODbL) 1.0 licenccel. Szabadon felhasználható, módosítható és továbbadható, kereskedelmi célra is, ha feltünteted a forrást, és a származtatott adatbázist ugyanezzel a licenccel osztod meg. A minta az OpenStreetMap adataiból készült (© az OpenStreetMap közreműködői).'],
  ['Szerepelnek-e benne cégnevek vagy weboldalcímek?', 'Nem. A domainek, URL-ek, cégnevek, települések és a Google Analytics-mérési azonosítók nem szerepelnek benne. A sorok véletlen sorrendben, véletlen sorszám-azonosítóval szerepelnek, a település helyett csak a régió (budapest, videk, ismeretlen) látható.'],
  ['Mit jelent az üres mező?', 'Azt, hogy a mérés nem adott eredményt, például mert az oldal elérhetetlen volt, vagy nem volt hozzá terepi adat. Az üres mező nem nullát jelent. Becsült vagy pótolt érték nincs az adatokban.'],
  ['Hogyan készült a minta?', 'Az OpenStreetMap Overpass API-n keresztül lekért, weboldallal rendelkező magyarországi vállalkozásokból, a láncok, a nem .hu domainek, a nem saját oldalak és a közintézmények kiszűrése után. A 4 303 jelölt domainből iparáganként legfeljebb 100 került a mintába, rögzített véletlenmaggal (vizitor-2026).'],
  ['Hogyan hivatkozzak az adatkészletre?', 'vizitor (2026). Magyar kkv-weboldalak 2026 – nyílt adatkészlet [adatkészlet]. Mérés: 2026. december 3. Mintaforrás: © az OpenStreetMap közreműködői, ODbL. https://vizitor.hu/adatok/kkv-weboldalak-2026/'],
 ],
 temporalCoverage: '2026-12-03',
 datePublished: '2026-12-03',
 version: '1.0.0',
 license: 'https://opendatacommons.org/licenses/odbl/1-0/',
 osmCopyright: 'https://www.openstreetmap.org/copyright',
 article: 'https://vizitor.hu/blog/vizitor-kkv-weboldal-felmeres-2026/',
 articleTitle: 'Lassú, nehezen elérhető, idő előtt mér: 986 magyar kkv-weboldal felmérése (2026)',
 zip: { file: 'kkv-weboldalak-2026.zip', name: 'Teljes adatcsomag (ZIP)', content: 'Mind az 5 fájl egy csomagban.', format: 'application/zip', kind: 'zip' as DataFileKind, bytes: 44865 },
 // A README „Fájlok” táblázata; a méretek a közzétett fájlokéi.
 files: [
  { file: 'kkv-weboldalak-2026.csv', content: 'Oldalanként egy sor (986 sor, 47 oszlop), anonimizálva.', format: 'text/csv', kind: 'csv' as DataFileKind, bytes: 163105 },
  { file: 'kkv-weboldalak-2026-iparagak.csv', content: 'Iparági és teljes összesítő (11 sor), ugyanazokkal a küszöbökkel, mint a cikk.', format: 'text/csv', kind: 'csv' as DataFileKind, bytes: 1940 },
  { file: 'adatszotar.csv', content: 'Az oszlopok típusa, mértékegysége és leírása.', format: 'text/csv', kind: 'csv' as DataFileKind, bytes: 4641 },
  { file: 'datapackage.json', content: 'Gépi leírás (Frictionless Data Package).', format: 'application/json', kind: 'json' as DataFileKind, bytes: 12839 },
  { file: 'README.md', content: 'Ez a leírás: módszertan, felismerési szabályok, korlátok, hivatkozás.', format: 'text/markdown', kind: 'md' as DataFileKind, bytes: 15048 },
 ],
};

export const datasetFileUrl = (file: string) => kkvDataset.path + file;
export const kkvTotalBytes = kkvDataset.files.reduce((sum, item) => sum + item.bytes, 0) + kkvDataset.zip.bytes;
/** Magyar formátumú méret: 1 kB = 1000 bájt. */
export function formatBytes(bytes: number) {
 if (bytes < 1000) return bytes + ' B';
 const kb = bytes / 1000;
 return (kb < 10 ? kb.toFixed(1).replace('.', ',') : String(Math.round(kb))) + ' kB';
}
export const citationText = `vizitor (2026). Magyar kkv-weboldalak 2026 – nyílt adatkészlet [adatkészlet]. Mérés: 2026. december 3. Mintaforrás: © az OpenStreetMap közreműködői, ODbL. https://vizitor.hu${kkvDataset.path}`;
