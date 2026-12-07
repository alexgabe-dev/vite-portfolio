import { track as trackEvent } from '../analytics';
import { Icon } from './Icon';
import { useEffect, useRef, useState } from 'react';
const stages = [
  { label: 'Terv', title: 'Először a feladat.', text: 'Átbeszéljük, kiknek szól az oldal és mi legyen a feladata. A felépítést, a tartalmat, a díjat és a határidőt még fejlesztés előtt rögzítjük.', caption: 'Felépítés és irány', note: 'A vázlatnál még könnyű változtatni.' },
  { label: 'Felület', title: 'Aztán a megvalósítás.', text: 'Először a dizájnt nézzük át, utána kipróbálhatod a működő oldalt. A visszajelzéseid alapján haladunk, az előre egyeztetett módosítási körökben.', caption: 'Dizájn és fejlesztés', note: 'Már készülés közben kipróbálhatod.' },
  { label: 'Indulás', title: 'Végül élesben.', text: 'Mobilon és asztali gépen is tesztelem az oldalt, az űrlapokat és a megbeszélt funkciókat. Élesítéskor megkapod a hozzáféréseket és a kezelési útmutatót.', caption: 'Ellenőrzés és átadás', note: 'Átadáskor a használatát is ismered.' },
];
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smoother = (x: number) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const ramp = (from: number, to: number, x: number) => smoother((x - from) / (to - from));
function Blueprint() {
  return <div className="studio-blueprint" aria-hidden="true"><div className="blueprint-sheet sheet-behind"/><div className="blueprint-sheet sheet-front"><div className="blueprint-ruler"><span>OLDALVÁZLAT</span><span>VIZITOR / PÉLDA</span></div><div className="wire-nav"><img src="/vizitor-logo.svg" alt="" width="92" height="29"/><div><i/><i/><i/></div></div><div className="wire-hero"><span className="selection-corner corner-tl"/><span className="selection-corner corner-tr"/><span className="selection-corner corner-bl"/><span className="selection-corner corner-br"/><div className="wire-copy"><span className="wire-eyebrow"/><strong>A fő üzeneted.<br/>Egyértelműen.</strong><i/><i/><div className="wire-buttons"><b/><span/></div></div><div className="wire-visual"><span className="wire-orbit"/><span className="wire-orbit orbit-secondary"/><div className="wire-object"/></div><span className="wire-dimension">NYITÓKÉPERNYŐ</span></div><div className="wire-flow"><div><span/>Bemutatkozás</div><i/><div><span/>Szolgáltatások</div><i/><div><span/>Kapcsolat</div></div><div className="wire-footer"><i/><i/><span/></div></div><div className="studio-pointer"><svg viewBox="0 0 22 27" fill="none"><path d="M2 2l16 13-8 1-4 8L2 2Z" fill="#ff5c35" stroke="#fff" strokeWidth="1.5"/></svg><span>Előbb a felépítés.</span></div></div>;
}
function Surface() {
  return <div className="studio-surface" aria-hidden="true"><div className="surface-backplate"/><div className="surface-window"><div className="surface-chrome"><div><i/><i/><i/></div><span>VIZITOR / VIZUÁLIS PÉLDA</span></div><img src="/process/desktop.webp" srcSet="/process/desktop-700.webp 700w, /process/desktop.webp 1200w" sizes="(max-width: 600px) 310px, (max-width: 1100px) 540px, 690px" alt="" width="1200" height="680" loading="lazy" decoding="async"/></div><div className="surface-swatch"><span/><div><b>Saját karakter.</b><small>Az eredeti Vizitor-arculatból.</small></div><span className="swatch-mark" aria-hidden="true"><Icon name="spark"/></span></div></div>;
}
function Launch() {
  return <div className="studio-launch" aria-hidden="true"><div className="launch-desktop"><div className="launch-chrome"><span/><span/><span/></div><img src="/process/desktop.webp" srcSet="/process/desktop-700.webp 700w, /process/desktop.webp 1200w" sizes="(max-width: 600px) 310px, (max-width: 1100px) 540px, 690px" alt="" width="1200" height="680" loading="lazy" decoding="async"/></div><div className="launch-phone"><div className="phone-speaker"/><img src="/process/mobile.webp" srcSet="/process/mobile-180.webp 180w, /process/mobile.webp 360w" sizes="125px" alt="" width="360" height="797" loading="lazy" decoding="async"/></div></div>;
}
export function ProcessStudio({standalone=false}:{standalone?:boolean}) {
  const Heading=standalone?'h1':'h2';
  const Subheading=standalone?'h2':'h3';
  const [active, setActive] = useState(0);
  const [horizontal, setHorizontal] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const progress = useRef(0);
  const goTo = useRef<(index: number) => void>(() => {});
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 800px)');
    let frame = 0, previous = 0, target = 0, from = 0;
    // Paints the crossfade between stages; the page scroll is never touched.
    const paint = (value: number) => {
      progress.current = value;
      const root = track.current;
      if (!root) return;
      root.style.setProperty('--journey', String(value / 2));
      const travel = compact.matches ? 18 : 26;
      for (let i = 0; i < 3; i++) {
        const d = value - i;
        let scene = 0, copy = 0, shift = 0, scale = 1;
        if (d > -1 && d < 1) {
          if (d >= 0) {
            scene = 1 - ramp(.42, .9, d); copy = 1 - ramp(0, .42, d);
            shift = -d * travel * .6; scale = 1 - d * .045;
          } else {
            const e = 1 + d;
            scene = ramp(.1, .62, e); copy = ramp(.58, 1, e);
            shift = (1 - e) * travel; scale = .965 + e * .035;
          }
        }
        root.style.setProperty('--scene-' + i, scene.toFixed(4));
        root.style.setProperty('--copy-' + i, copy.toFixed(4));
        root.style.setProperty('--text-' + i, copy.toFixed(4));
        root.style.setProperty('--shift-' + i, shift.toFixed(2) + 'px');
        root.style.setProperty('--scale-' + i, scale.toFixed(4));
      }
    };
    const duration = () => 520 + Math.abs(target - from) * 180;
    const tick = (now: number) => {
      if (!previous) previous = now;
      const t = clamp01((now - previous) / duration());
      const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      paint(from + (target - from) * eased);
      if (t < 1) frame = requestAnimationFrame(tick); else { frame = 0; previous = 0; }
    };
    goTo.current = (index: number) => {
      cancelAnimationFrame(frame); frame = 0; previous = 0;
      setActive(index);
      target = index; from = progress.current;
      if (motion.matches || from === target) paint(target);
      else frame = requestAnimationFrame(tick);
    };
    const configure = () => setHorizontal(compact.matches);
    configure();
    compact.addEventListener('change', configure);
    return () => {
      cancelAnimationFrame(frame);
      compact.removeEventListener('change', configure);
    };
  }, []);
  const select = (index: number) => {
    trackEvent('process_step',{card_index:index});
    goTo.current(index);
  };
  return <div ref={track} className="process-scroll-track">
    <div className="process-pin"><div className="process-studio-layout">
      <div className="process-studio-copy"><p className="eyebrow">Így lesz belőle kész oldal</p><Heading id="process-title">Egy asztalnál.<br/>Az elejétől.</Heading><p className="studio-intro">Közvetlenül azzal egyeztetsz, aki megtervezi és megépíti az oldaladat.</p>
        <div className="process-stage-tabs" role="tablist" aria-label="A közös munka lépései" aria-orientation={horizontal?'horizontal':'vertical'}>{stages.map((stage,i)=><button key={stage.label} id={'process-tab-'+i} ref={el=>{refs.current[i]=el;}} role="tab" aria-selected={active===i} aria-controls="process-stage-panel" tabIndex={active===i?0:-1} onClick={()=>select(i)} onKeyDown={e=>{if(['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?0:e.key==='End'?2:(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:2))%3;select(next);refs.current[next]?.focus({preventScroll:true});}}}><span className="stage-tab-symbol" aria-hidden="true"><Icon name={(['diamond','grid','spark'] as const)[i]}/></span><span className="stage-tab-copy"><b>{stage.label}</b><span>{stage.title}</span></span><span className="stage-tab-indicator" aria-hidden="true">{String(i+1).padStart(2,'0')}</span></button>)}</div>
        <p className="studio-action-hint">Válts a lépések között, és nézd meg a részleteket.</p>
      </div>
      <div className="process-stage-panel" id="process-stage-panel" role="tabpanel" aria-labelledby={'process-tab-'+active} tabIndex={0}>
        <div className="studio-board">
          <div className="studio-stage studio-continuous">{[<Blueprint/>,<Surface/>,<Launch/>].map((scene,i)=><div className={'studio-scene studio-scene-'+i} key={i} aria-hidden="true">{scene}</div>)}</div>
          <div className="studio-board-bottom"><div className="studio-caption-stack">{stages.map((stage,i)=><span className={'studio-caption studio-caption-'+i} key={i} aria-hidden={active!==i}>{stage.caption}</span>)}</div><span className="studio-counter" aria-hidden="true">0{active+1}<span> / 03</span></span></div>
          <div className="studio-journey-line" aria-hidden="true"><i/></div>
        </div>
        <div className="studio-description-stack">{stages.map((stage,i)=><div className={'studio-stage-description studio-description-'+i} key={i} aria-hidden={active!==i}><Subheading>{stage.note}</Subheading><p>{stage.text}</p></div>)}</div>
      </div>
    </div></div>
  </div>;
}