import { kkvDataset as d, datasetFileUrl } from '../content/datasets';

export function DatasetPage() {
 const citation = `vizitor (2026). Magyar kkv-weboldalak 2026 – nyílt adatkészlet [adatkészlet]. Mérés: 2026. december 3. Mintaforrás: © az OpenStreetMap közreműködői, ODbL. https://vizitor.hu${d.path}`;
 return <main id="main" className="imprint-page dataset-page">
  <div className="wrap imprint-wrap">
   <nav className="page-breadcrumb" aria-label="Morzsamenü"><a href="/">Főoldal</a><span aria-hidden="true">/</span><span aria-current="page">{d.label}</span></nav>
   <header className="imprint-head dataset-head">
    <div>
     <p className="eyebrow"><span className="copper-rule"/>vizitor · Nyílt adatok</p>
     <h1>{d.name}<span>.</span></h1>
     <div className="dataset-summary">{d.summary.map(text => <p key={text}>{text}</p>)}</div>
     <p className="dataset-actions">
      <a className="button orange" href={datasetFileUrl(d.zip.file)} download>Teljes adatcsomag letöltése (ZIP)</a>
      <a className="dataset-article" href={d.article}>A felmérés eredményei a blogon</a>
     </p>
    </div>
    <p>Verzió: {d.version}<br/><time dateTime={d.temporalCoverage}>Mérés: 2026. december 3.</time><br/>Licenc: ODbL 1.0</p>
   </header>
   <div className="imprint-sheet">
    <section className="imprint-row" aria-labelledby="dataset-files">
     <h2 id="dataset-files"><span aria-hidden="true">01</span>Fájlok</h2>
     <div className="imprint-body">
      <div className="dataset-table-wrap">
       <table className="dataset-table">
        <thead><tr><th scope="col">Fájl</th><th scope="col">Tartalom</th></tr></thead>
        <tbody>{d.files.map(item => <tr key={item.file}><td><a href={datasetFileUrl(item.file)} download>{item.file}</a></td><td>{item.content}</td></tr>)}</tbody>
       </table>
      </div>
      <p className="imprint-note">Formátum: UTF-8, vesszővel tagolt CSV. Az üres mező azt jelenti, hogy a mérés nem adott eredményt; becsült vagy pótolt érték nincs az adatokban. A módszertan és a felismerési szabályok teljes leírása a README.md-ben van.</p>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-license">
     <h2 id="dataset-license"><span aria-hidden="true">02</span>Licenc</h2>
     <div className="imprint-body">
      <p className="dataset-text">Az adatkészlet licence: <a href={d.license}>Open Database License (ODbL) 1.0</a>. Szabadon felhasználható, módosítható és továbbadható, ha feltünteted a forrást, és a származtatott adatbázist ugyanezzel a licenccel osztod meg.</p>
      <p className="imprint-note">A minta az OpenStreetMap adataiból készült: <a href={d.osmCopyright}>© az OpenStreetMap közreműködői</a>, ODbL.</p>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-citation">
     <h2 id="dataset-citation"><span aria-hidden="true">03</span>Javasolt hivatkozás</h2>
     <div className="imprint-body">
      <blockquote className="dataset-citation">{citation}</blockquote>
     </div>
    </section>
    <section className="imprint-row" aria-labelledby="dataset-article">
     <h2 id="dataset-article"><span aria-hidden="true">04</span>A felmérés</h2>
     <div className="imprint-body">
      <p className="dataset-text">Az eredmények értelmezése, a módszertan és a korlátok: <a href={d.article}>Lassú, nehezen elérhető, idő előtt mér: 986 magyar kkv-weboldal felmérése (2026)</a>.</p>
     </div>
    </section>
   </div>
  </div>
 </main>;
}
