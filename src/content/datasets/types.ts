/** A nyílt adatkészletek közös leírása. Egy új kutatás felvétele: lásd docs/ADATOK.md. */
export type DataFileKind = 'folder' | 'csv' | 'json' | 'md' | 'zip' | 'xlsx' | 'pdf' | 'txt';

export type DatasetFile = {
 /** Fájlnév a public/adatok/<slug>/ mappában. */
 file: string;
 /** Egymondatos leírás a fájlkezelőben és a sémában. */
 content: string;
 /** MIME-típus (a sémába és a Content-Type ellenőrzéséhez). */
 format: string;
 kind: DataFileKind;
 /** Pontos méret bájtban. A build ellenőrzi, hogy egyezik-e a közzétett fájléval. */
 bytes: number;
};

export type DatasetVariable = { name: string; description: string; unit?: string };

export type DatasetLicense = {
 name: string;
 short: string;
 url: string;
 /** Közérthető összefoglaló a felhasználás feltételeiről. */
 summary: string;
};

export type Dataset = {
 /** URL-részlet és mappanév: /adatok/<slug>/. Csak kisbetű, szám és kötőjel. */
 slug: string;
 /** Teljes név (H1, sémanév). */
 name: string;
 /** Rövid név (morzsamenü). */
 label: string;
 /** <title>, legfeljebb ~70 karakter. */
 title: string;
 /** Meta description, 80–200 karakter. */
 description: string;
 /** Egy mondat az /adatok/ listába. */
 teaser: string;
 /** 1–3 bekezdés az oldal tetejére, egyben a séma leírása. */
 summary: string[];
 alternateName?: string;
 /** ISO dátumok. */
 datePublished: string;
 dateModified: string;
 temporalCoverage: string;
 /** Megjelenített mérési idő, pl. „2026. december 3.”. */
 temporalLabel: string;
 spatialCoverage: string;
 version: string;
 /** DOI előtag nélkül, pl. „10.5281/zenodo.24785935”. version: ez a verzió; concept: mindig a legfrissebb verzió (az oldal és az identifier ezt használja). */
 doi?: { version: string; concept: string };
 license: DatasetLicense;
 /** Forrásmegjelölés, ha a minta vagy az adat más forrásra épül. */
 attribution?: { text: string; linkText: string; url: string };
 isBasedOn?: string;
 keywords: string[];
 measurementTechnique?: string[];
 /** A kapcsolódó cikk. */
 article?: { url: string; title: string };
 /** Kiemelt számok (érték + felirat). */
 facts?: { value: string; label: string }[];
 /** Rövid formátum-megjegyzés a fájllista alatt. */
 formatNote?: string;
 /** Mintaméretek mutatócsoportonként. */
 bases?: { rows: [string, string][]; note?: string };
 /** Oszlopcsoportok; az oszlopok leírása a variables listából jön. */
 groups?: { title: string; columns: string[] }[];
 variables?: DatasetVariable[];
 faq?: [string, string][];
 /** Javasolt hivatkozás, URL nélkül; az oldal URL-jét a rendszer fűzi hozzá. */
 citation: string;
 /** Egycsomagos letöltés (ZIP), ha van. */
 bundle?: DatasetFile;
 files: DatasetFile[];
};
