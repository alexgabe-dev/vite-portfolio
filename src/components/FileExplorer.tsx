import type { DataFileKind } from '../content/datasets/types';

export type ExplorerRow = { name: string; href: string; kind: DataFileKind; type: string; size: string; modified: string; modifiedIso: string; note?: string; download?: boolean };

const extLabel: Record<DataFileKind, string> = { folder: '', csv: 'CSV', json: 'JSON', md: 'MD', zip: 'ZIP', xlsx: 'XLSX', pdf: 'PDF', txt: 'TXT' };

function ItemIcon({ kind }: { kind: DataFileKind }) {
 if (kind === 'folder') return <svg className="fx-icon fx-icon-folder" viewBox="0 0 40 32" aria-hidden="true"><path d="M2 6a4 4 0 0 1 4-4h9.2a4 4 0 0 1 3 1.4L20.6 6H34a4 4 0 0 1 4 4v16a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z"/><path className="fx-icon-tab" d="M2 11h36v15a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z"/></svg>;
 return <span className={'fx-icon fx-icon-file fx-kind-' + kind} aria-hidden="true"><svg viewBox="0 0 32 40"><path d="M5 1h15l11 11v23a4 4 0 0 1-4 4H5a4 4 0 0 1-4-4V5a4 4 0 0 1 4-4z"/><path className="fx-fold" d="M20 1v8a3 3 0 0 0 3 3h8"/></svg><b>{extLabel[kind]}</b></span>;
}

/** Fájlkezelő stílusú lista. A sor egésze link: mappánál megnyitja, fájlnál letölti. */
export function FileExplorer({ crumbs, rows, label, status }: { crumbs: { label: string; href?: string }[]; rows: ExplorerRow[]; label: string; status: string }) {
 return <div className="fx" role="region" aria-label={label}>
  <div className="fx-bar">
   <span className="fx-dots" aria-hidden="true"><i/><i/><i/></span>
   <nav className="fx-path" aria-label="Elérési út">{crumbs.map((crumb, index) => <span key={crumb.label}>{index > 0 && <span className="fx-sep" aria-hidden="true">›</span>}{crumb.href ? <a href={crumb.href}>{crumb.label}</a> : <span aria-current="page">{crumb.label}</span>}</span>)}</nav>
  </div>
  <div className="fx-head" aria-hidden="true"><span>Név</span><span>Típus</span><span>Méret</span><span>Módosítva</span><span/></div>
  <ul className="fx-list">
   {rows.map(row => <li key={row.name}>
    <a className={'fx-row' + (row.kind === 'folder' ? ' is-folder' : '')} href={row.href} {...(row.download ? { download: '' } : {})}>
     <span className="fx-name"><ItemIcon kind={row.kind}/><span><strong>{row.name}</strong>{row.note && <small>{row.note}</small>}</span></span>
     <span className="fx-type">{row.type}</span>
     <span className="fx-size">{row.size}</span>
     <span className="fx-date"><time dateTime={row.modifiedIso}>{row.modified}</time></span>
     <span className="fx-go" aria-hidden="true">{row.kind === 'folder' ? '→' : '↓'}</span>
    </a>
   </li>)}
  </ul>
  <div className="fx-status">{status}</div>
 </div>;
}
