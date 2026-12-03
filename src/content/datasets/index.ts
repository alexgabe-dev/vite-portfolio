import type { Dataset, DatasetFile } from './types';
import { datasetSlugs, datasetPath, dataHomePath, type DatasetSlug } from './slugs';
import { dataset as kkvWeboldalak2026 } from './kkv-weboldalak-2026';

export type { Dataset, DatasetFile, DataFileKind, DatasetVariable } from './types';
export { dataHomePath, datasetPath, dataPaths, datasetSlugs } from './slugs';

/** Az összes adatkészlet. A kulcsok típusa a slugs.ts listája, így kimaradt vagy elírt bejegyzésnél a build megáll. */
const registry: Record<DatasetSlug, Dataset> = {
 'kkv-weboldalak-2026': kkvWeboldalak2026,
};

/** Az adatkészletek a slugs.ts sorrendjében (a legújabb elöl). */
export const datasets: Dataset[] = datasetSlugs.map(slug => {
 const item = registry[slug];
 if (item.slug !== slug) throw new Error(`Az adatkészlet slugja (${item.slug}) nem egyezik a kulccsal (${slug}).`);
 return item;
});

export const dataIndex = {
 path: dataHomePath,
 label: 'Adatok',
 title: 'Nyílt adatok: letölthető kutatási adatkészletek | vizitor.hu',
 description: 'A vizitor saját méréseinek nyílt adatai: anonimizált CSV-fájlok adatszótárral, géppel olvasható leírással, szabad licenccel, közvetlenül letölthetően.',
 catalogName: 'vizitor nyílt adatok',
};

export const datasetBySlug = (slug: string) => datasets.find(item => item.slug === slug);
export const datasetByPath = (path: string) => datasets.find(item => datasetPath(item.slug) === path);
export const fileUrl = (item: Dataset, file: string) => datasetPath(item.slug) + file;
export const allFiles = (item: Dataset): DatasetFile[] => item.bundle ? [item.bundle, ...item.files] : item.files;
export const totalBytes = (item: Dataset) => allFiles(item).reduce((sum, file) => sum + file.bytes, 0);
export const citationFor = (item: Dataset) => `${item.citation} https://vizitor.hu${datasetPath(item.slug)}`;
export const doiUrl = (doi: string) => `https://doi.org/${doi}`;
/** A cikkhez tartozó adatkészlet verzió-DOI-ja (a BlogPosting isBasedOn mezőjéhez). */
export const datasetDoiForArticle = (url: string) => datasets.find(item => item.article?.url === url && item.doi)?.doi?.version;
export const latestModified = () => { const dates = datasets.map(item => item.dateModified).sort(); return dates[dates.length - 1] || ''; };

/** Magyar formátumú méret: 1 kB = 1000 bájt. */
export function formatBytes(bytes: number) {
 if (bytes < 1000) return bytes + ' B';
 if (bytes >= 1_000_000) return (bytes / 1_000_000).toFixed(1).replace('.', ',') + ' MB';
 const kb = bytes / 1000;
 return (kb < 10 ? kb.toFixed(1).replace('.', ',') : String(Math.round(kb))) + ' kB';
}
const months = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
/** 2026-12-03 → „2026. december 3.” */
export const formatDateLong = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return `${y}. ${months[m - 1]} ${d}.`; };
/** 2026-12-03 → „2026. 12. 03.” (fájlkezelő oszlop) */
export const formatDateShort = (iso: string) => iso.replaceAll('-', '. ') + '.';
