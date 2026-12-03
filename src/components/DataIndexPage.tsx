import { dataIndex, kkvDataset as d, formatBytes, kkvTotalBytes } from '../content/datasets';
import { FileExplorer } from './FileExplorer';

/** /adatok/: a nyílt adatkészletek fájlkezelő stílusú listája. Menüben nem szerepel, linkről és a sitemapből érhető el. */
export function DataIndexPage() {
 return <main id="main" className="imprint-page dataset-page">
  <div className="wrap imprint-wrap">
   <nav className="page-breadcrumb" aria-label="Morzsamenü"><a href="/">Főoldal</a><span aria-hidden="true">/</span><span aria-current="page">{dataIndex.label}</span></nav>
   <header className="imprint-head dataset-head">
    <div>
     <p className="eyebrow"><span className="copper-rule"/>vizitor · Nyílt adatok</p>
     <h1>Nyílt adatok<span>.</span></h1>
     <div className="dataset-summary">
      <p>A vizitor saját méréseinek adatai, letölthető és géppel olvasható formában. Minden adatkészlethez tartozik adatszótár, módszertani leírás és Frictionless Data Package-leírás.</p>
      <p>Az adatok anonimizáltak, és az Open Database License (ODbL) 1.0 szerint szabadon felhasználhatók a forrás megjelölésével.</p>
     </div>
    </div>
    <p>1 adatkészlet<br/><time dateTime={d.datePublished}>Frissítve: 2026. december 3.</time></p>
   </header>
   <FileExplorer label="Nyílt adatkészletek" crumbs={[{ label: 'vizitor.hu', href: '/' }, { label: 'adatok' }]} status="1 mappa · kattints a megnyitáshoz" rows={[{
    name: d.slug, href: d.path, kind: 'folder', type: `Mappa · ${d.files.length + 1} fájl`, size: formatBytes(kkvTotalBytes), modified: '2026. 12. 03.',
    note: `${d.name}: 986 kkv-főoldal mérése 10 iparágban (sebesség, használhatóság, mérőkódok a sütidöntés előtt).`,
   }]}/>
   <section className="dataset-howto" aria-labelledby="data-howto">
    <h2 id="data-howto">Így használd az adatokat</h2>
    <ul>
     <li><strong>Formátum:</strong> UTF-8 kódolású, vesszővel tagolt CSV. Excelben, Google Táblázatokban, Pythonban és R-ben is közvetlenül megnyitható.</li>
     <li><strong>Értelmezés:</strong> az oszlopok jelentését és mértékegységét az <code>adatszotar.csv</code>, a mérés módszertanát a <code>README.md</code> írja le.</li>
     <li><strong>Hiányzó érték:</strong> az üres mező azt jelenti, hogy a mérés nem adott eredményt. Becsült vagy pótolt érték nincs az adatokban.</li>
     <li><strong>Hivatkozás:</strong> minden adatkészlet oldalán van javasolt hivatkozás. A licenc a származtatott adatbázisok ugyanilyen feltételekkel történő megosztását kéri.</li>
    </ul>
   </section>
  </div>
 </main>;
}
