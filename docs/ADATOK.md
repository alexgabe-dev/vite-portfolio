# Nyílt adatok (/adatok/)

A `vizitor.hu/adatok/` a vizitor kutatásainak letölthető adatkészleteit gyűjti. A menüben nem szerepel, linkről és a sitemapből érhető el. Minden adatkészlet egy mappa: `/adatok/<slug>/` (oldal + fájlok).

Az `/adatok/` a lábléc „Nézz körül” blokkjából, a „Kérdések és válaszok” alatt, is linkelve van.

Ami egy új adatkészletnél **automatikusan** frissül a buildben: az `/adatok/` fájlkezelő listája, az adatkészlet saját oldala, a sitemap, a JSON-LD (Dataset, DataCatalog, FAQPage, BreadcrumbList), az `llms.txt` „Nyílt adatok” szakasza és a SEO-ellenőrzés.

## Új adatkészlet felvétele

1. **Slug választása:** kisbetű, szám, kötőjel, évszámmal, pl. `kkv-hirlevelek-2027`. Ez lesz az URL és a mappanév; utólag ne változtasd.
2. **Fájlok:** másold a közzéteendő fájlokat a `public/adatok/<slug>/` mappába, tartalmukon ne módosíts. Csak anonimizált adat kerülhet ide (nincs domain, URL, cégnév, mérési azonosító).
3. **Adatszótár (ha van `adatszotar.csv`, oszlopai: `oszlop, tipus, mertekegyseg, leiras`):**
   ```bash
   node scripts/dataset-variables.mjs <slug>
   ```
   Ez létrehozza a `src/content/datasets/<slug>.variables.ts` fájlt.
4. **Ellenőrzőösszegek:**
   ```bash
   node scripts/dataset-checksums.mjs <slug>
   ```
   Ez létrehozza a `public/adatok/<slug>/SHA256SUMS.txt` fájlt (sha256sum-formátum). Vedd fel a fájllistába is (`kind: 'txt'`). Ha egy fájl változik, futtasd újra; eltérésnél a build leáll.
5. **Leírás:** másold le a `src/content/datasets/kkv-weboldalak-2026.ts`-t `src/content/datasets/<slug>.ts` néven, és töltsd ki. A mezők jelentése a `types.ts`-ben van. Kötelező: `slug`, `name`, `label`, `title`, `description`, `teaser`, `summary`, dátumok, `license`, `keywords`, `citation`, `files`. Minden más (GYIK, oszlopcsoportok, viszonyítási alapok, cikk, ZIP) elhagyható, ilyenkor az oldal szakasza sem jelenik meg.
   - DOI (pl. Zenodo): a `doi` mezőbe előtag nélkül (`version`: az adott verzió, `concept`: mindig a legfrissebb). Az oldal és a Dataset `identifier`/`sameAs` a concept DOI-t mutatja, a kapcsolódó blogcikk (`article.url`) `isBasedOn` mezője pedig a verzió-DOI-t kapja.
   - A fájlok pontos méretét így kapod meg: `wc -c public/adatok/<slug>/*`. Ha eltér, a build leáll.
6. **Regisztrálás:**
   - `src/content/datasets/slugs.ts`: a slug a lista **elejére** (a legújabb elöl).
   - `src/content/datasets/index.ts`: import és egy sor a `registry`-be. Ha kimarad, a típusellenőrzés hibát ad.
7. **Ellenőrzés és build:**
   ```bash
   npx tsc --noEmit
   ```
   ```bash
   VIZITOR_INDEXABLE=true node scripts/build-vercel.mjs
   ```
   A build megáll, ha hiányzik egy fájl, eltér a mérete, vagy hibás a slug.
8. **Fejlécek:** a `vercel.json` a CSV, MD, JSON, ZIP és TXT fájlokat UTF-8-cal szolgálja ki. Más formátumnál (pl. XLSX, PDF) adj hozzá egy szabályt.

## Letöltésmérés

Minden `/adatok/<slug>/<fájl>` linkre kattintás `dataset_download` eseményt küld a GA4-be (`dataset_id`, `file_name`, `file_extension`, `location`: `files` = fájlkezelő, `hero` = fő letöltőgomb), csak a látogatottságmérés engedélyezése után. Részletek: docs/ANALYTICS.md.

## Frissítés

Új fájlverziónál írd át a méreteket, futtasd újra a `dataset-checksums.mjs`-t, és frissítsd a `dateModified`-ot és a `version`-t. Az URL marad, a régi hivatkozások továbbra is működnek.
