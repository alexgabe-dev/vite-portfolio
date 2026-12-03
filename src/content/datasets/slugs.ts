/**
 * A közzétett adatkészletek azonosítói, a legújabb elöl. Könnyű modul: az útvonalak innen készülnek,
 * a teljes leírás az index.ts-ben van. Új adatkészletnél ide is fel kell venni (lásd docs/ADATOK.md).
 */
export const datasetSlugs = ['kkv-weboldalak-2026'] as const;
export type DatasetSlug = typeof datasetSlugs[number];

export const dataHomePath = '/adatok/';
export const datasetPath = (slug: string) => `${dataHomePath}${slug}/`;
export const dataPaths = [dataHomePath, ...datasetSlugs.map(datasetPath)];
