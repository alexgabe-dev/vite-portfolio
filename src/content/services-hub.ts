import type { GlyphName } from '../components/ServiceGlyph';

/** One concrete service inside a service area. `text` is written answer-first so search and AI engines can quote it on its own. */
export type HubItem = { name: string; text: string; icon: GlyphName };
export type HubArea = {
  id: string;
  number: string;
  title: string;
  short: string;
  tagline: string;
  /** Two or three sentences: what it is, who it is for, what the client gets. */
  summary: string;
  outcome: string;
  icon: GlyphName;
  /** Contact form service option (see contact-intent.ts). */
  inquiry: string;
  price?: { value: number; suffix: string; href: string };
  links: { href: string; label: string }[];
  items: HubItem[];
};

export const hubAreas: HubArea[] = [
  {
    id: 'webfejlesztes', number: '01', title: 'Webfejlesztés', short: 'Weboldalak, webshopok, webalkalmazások',
    tagline: 'Gyors, mobilra tervezett weboldalak, amelyek ügyfelet hoznak.',
    summary: 'A vizitor egyedi céges weboldalakat, landing oldalakat, webshopokat és webalkalmazásokat tervez és fejleszt magyar vállalkozásoknak. WordPress, Elementor vagy egyedi React- és Next.js-fejlesztés, a feladathoz választva. Modern, komponensalapú felépítés, amely később gond nélkül bővíthető.',
    outcome: 'Átlátható felépítés, gyors betöltés, mérhető ajánlatkérések.',
    icon: 'area-web', inquiry: 'Weboldal',
    price: { value: 99990, suffix: 'Ft-tól', href: '/weboldalkeszites/' },
    links: [{ href: '/weboldalkeszites/', label: 'Weboldalkészítés' }, { href: '/egyedi-webfejlesztes/', label: 'Egyedi webfejlesztés' }, { href: '/weboldal-karbantartas/', label: 'Karbantartás' }],
    items: [
      { name: 'Egyedi céges weboldalak', icon: 'browser', text: 'Sablon nélkül tervezett céges honlap, amely a szolgáltatásaidat, referenciáidat és az ajánlatkérést egy világos útvonalra fűzi.' },
      { name: 'Landing page készítés', icon: 'target', text: 'Egyetlen ajánlatra vagy kampányra fókuszáló oldal, konverziós szerkezettel, gyors betöltéssel és beépített méréssel.' },
      { name: 'Webshopfejlesztés', icon: 'cart', text: 'WooCommerce-alapú webáruház termékekkel, online fizetéssel, számlázással és szállítási módokkal, betanítással átadva.' },
      { name: 'Egyedi webalkalmazások', icon: 'app', text: 'Ügyfélportál, foglalási rendszer vagy belső kezelőfelület React, Next.js és Node.js alapon, a folyamataidra szabva.' },
      { name: 'Meglévő weboldalak újratervezése', icon: 'refresh', text: 'Elavult oldal modernizálása úgy, hogy a Google-ben már rangsoroló URL-ek átirányítással megmaradjanak.' },
      { name: 'WordPress-fejlesztés', icon: 'code', text: 'Egyedi WordPress-sablon, Elementor-oldalak és saját bővítmények PHP-ban, felesleges pluginok nélkül.' },
      { name: 'Weboldal-karbantartás és üzemeltetés', icon: 'shield', text: 'Rendszeres frissítés, napi vagy heti mentés, biztonsági és elérhetőség-figyelés havidíjas csomagban.' },
      { name: 'CMS-rendszerek kialakítása', icon: 'layers', text: 'Olyan tartalomkezelő, amelyben a csapatod fejlesztő nélkül szerkeszt oldalakat, blogot és referenciákat.' },
    ],
  },
  {
    id: 'seo-geo', number: '02', title: 'Keresőoptimalizálás (SEO & GEO)', short: 'Google és AI-keresők',
    tagline: 'Legyél ott, ahol az ügyfeleid keresnek: a Google-ben és a ChatGPT-ben is.',
    summary: 'A keresőoptimalizálás (SEO) azt segíti, hogy a weboldalad a releváns Google-keresésekben előrébb jelenjen meg. A GEO (generatív keresőoptimalizálás) ugyanezt az AI-alapú keresőkre teszi: ChatGPT, Google AI Overviews, Perplexity. A vizitor technikai auditot, tartalomstratégiát és strukturált adatokat egy havi folyamatban kezel.',
    outcome: 'Több organikus látogató, aki már vásárlási szándékkal érkezik.',
    icon: 'area-seo', inquiry: 'Marketing és mérés',
    price: { value: 59990, suffix: 'Ft/hó-tól', href: '/keresooptimalizalas/' },
    links: [{ href: '/keresooptimalizalas/', label: 'Keresőoptimalizálás' }],
    items: [
      { name: 'Technikai SEO audit', icon: 'scan', text: 'Feltérképezés, indexelés, sebesség, canonical- és átirányítási hibák feltárása, priorizált javítási listával.' },
      { name: 'On-page keresőoptimalizálás', icon: 'heading', text: 'Címek, meta leírások, címsorok, belső linkek és képek optimalizálása a célkulcsszavakhoz.' },
      { name: 'Kulcsszókutatás és tartalomstratégia', icon: 'search', text: 'Azoknak a kereséseknek a feltárása, amelyekből ajánlatkérés lesz, és egy havi tartalomterv hozzájuk.' },
      { name: 'AI-keresőkre történő optimalizálás (GEO)', icon: 'sparkle', text: 'Idézhető, tényszerű tartalom, llms.txt és entitás-jelölés, hogy a ChatGPT és a Google AI Overviews is ajánljon.' },
      { name: 'Strukturált adatok implementálása', icon: 'braces', text: 'Schema.org jelölés (Organization, Service, FAQ, Breadcrumb, Product), hogy a kereső pontosan értse az oldalt.' },
      { name: 'Lokális SEO és Google Cégprofil', icon: 'pin', text: 'Google Cégprofil beállítása és optimalizálása, értékelésgyűjtés és helyi kulcsszavak a térképes találatokhoz.' },
      { name: 'Weboldalmigráció SEO-támogatása', icon: 'route', text: 'URL-térkép, 301-es átirányítások és utóellenőrzés költözéskor, hogy a meglévő helyezések ne vesszenek el.' },
      { name: 'Organikus teljesítmény elemzése', icon: 'chart', text: 'Search Console- és GA4-adatokból havi riport: helyezések, kattintások, konverziók és a következő lépések.' },
    ],
  },
  {
    id: 'hirdeteskezeles', number: '03', title: 'Online hirdetéskezelés', short: 'Google Ads és Meta Ads',
    tagline: 'Hirdetések, amelyek mögött mérés és rendszeres optimalizálás áll.',
    summary: 'Google Ads- és Meta- (Facebook, Instagram) kampányok tervezése, beállítása és heti optimalizálása. Minden kampány konverziómérésre épül, így látod, mennyibe kerül egy ajánlatkérés vagy vásárlás. A hirdetési keretet közvetlenül a platformnak fizeted, a kezelési díj ettől külön van.',
    outcome: 'Kiszámítható leadköltség és átlátható havi riport.',
    icon: 'area-ads', inquiry: 'Marketing és mérés',
    price: { value: 49990, suffix: 'Ft/hó-tól', href: '/online-marketing/' },
    links: [{ href: '/online-marketing/', label: 'Hirdetéskezelés' }],
    items: [
      { name: 'Google Ads kampánykezelés', icon: 'search-ad', text: 'Kereső-, Performance Max- és remarketingkampányok kulcsszókutatással, hirdetésszövegekkel és heti optimalizálással.' },
      { name: 'Meta Ads kampánykezelés', icon: 'social', text: 'Facebook- és Instagram-hirdetések célzással, kreatívtesztekkel és Conversions API-alapú méréssel.' },
      { name: 'Remarketing kampányok', icon: 'repeat', text: 'Azok visszahozása, akik már jártak az oldaladon, de még nem kértek ajánlatot vagy nem vásároltak.' },
      { name: 'Leadgenerálás', icon: 'magnet', text: 'Kampány, landing oldal és űrlap egy rendszerben, hogy az érdeklődők elérhetősége közvetlenül hozzád jusson.' },
      { name: 'Kampányaudit és optimalizálás', icon: 'scan', text: 'Meglévő fiók átvilágítása: elpazarolt költés, hibás mérés és kihasználatlan lehetőségek, konkrét javaslatokkal.' },
      { name: 'Hirdetési kreatívok készítése', icon: 'image', text: 'Statikus és animált hirdetési képek, szövegvariációk a platformok méretezési előírásai szerint.' },
      { name: 'Konverzióoptimalizálás (CRO)', icon: 'funnel', text: 'Az oldal és az űrlap finomítása adatok és A/B-tesztek alapján, hogy ugyanabból a forgalomból több ügyfél legyen.' },
    ],
  },
  {
    id: 'analitika', number: '04', title: 'Analitika és konverziómérés', short: 'GA4, GTM, Meta Pixel',
    tagline: 'Pontos adatok, hogy tudd, melyik forint hoz vissza többet.',
    summary: 'Google Analytics 4, Google Tag Manager és Meta Pixel beállítása úgy, hogy az ajánlatkérések, hívások és vásárlások valóban mérve legyenek. Szerveroldali méréssel és Consent Mode v2-vel a sütiszabályok mellett is pontosabb adatot kapsz. A számokból áttekinthető riport készül.',
    outcome: 'Megbízható konverzióadat a döntésekhez és a hirdetési algoritmusokhoz.',
    icon: 'area-analytics', inquiry: 'Marketing és mérés',
    links: [{ href: '/webanalitika-meres/', label: 'Webanalitika és MarTech' }],
    items: [
      { name: 'Google Analytics 4', icon: 'chart', text: 'GA4-tulajdon beállítása eseményekkel, konverziókkal, szűrőkkel és a Google Ads-összekötéssel.' },
      { name: 'Google Tag Manager', icon: 'tag', text: 'Rendezett GTM-tároló elnevezési renddel, változókkal és dokumentált címkékkel, kódmódosítás nélkül bővíthetően.' },
      { name: 'Server-side Tag Manager', icon: 'server', text: 'Szerveroldali GTM-konténer saját domainen: pontosabb mérés, gyorsabb oldal és nagyobb kontroll az adatok felett.' },
      { name: 'Meta Pixel és Conversions API', icon: 'pulse', text: 'Böngésző- és szerveroldali Meta-mérés deduplikációval, hogy a Facebook-kampányok tanulása pontos adatból dolgozzon.' },
      { name: 'Google Consent Mode', icon: 'toggle', text: 'Consent Mode v2 beállítása a sütihozzájárulás alapján, az EU-s előírásoknak és a Google-követelményeknek megfelelően.' },
      { name: 'Sütikezelési rendszerek integrációja', icon: 'cookie', text: 'Sütibanner és hozzájáruláskezelő bekötése, hogy a mérőkódok csak engedéllyel fussanak.' },
      { name: 'Egyedi konverziómérés', icon: 'target', text: 'Űrlapküldés, telefonhívás, e-mail-kattintás vagy egyedi esemény mérése, értékkel együtt.' },
      { name: 'Mérési rendszerek auditálása', icon: 'checklist', text: 'Meglévő GA4-, GTM- és pixelbeállítások ellenőrzése: duplikált, hiányzó vagy hibás események feltárása.' },
      { name: 'Egyedi riportok és dashboardok', icon: 'dashboard', text: 'Looker Studio-dashboard a legfontosabb számokkal, hogy egy pillantással lásd a kampányok és az oldal teljesítményét.' },
    ],
  },
  {
    id: 'automatizacio', number: '05', title: 'Automatizáció és rendszerintegráció', short: 'Make.com, API, AI',
    tagline: 'Kevesebb kézi adminisztráció, kevesebb elveszett érdeklődő.',
    summary: 'Az ismétlődő munkát szoftver végzi: az űrlapból CRM-bejegyzés lesz, a megrendelésből számla, az érdeklődőből automatikus e-mail-sorozat. A vizitor Make.com, n8n, API-integrációk és AI-modellek segítségével köti össze a meglévő rendszereidet, és egyedi belső eszközöket is fejleszt.',
    outcome: 'Heti órák megspórolva, hibamentes adatátadás.',
    icon: 'area-automation', inquiry: 'AI és automatizálás',
    links: [{ href: '/automatizalas/', label: 'Üzleti automatizálás' }, { href: '/ai-chatbot-keszites/', label: 'AI-chatbot készítés' }],
    items: [
      { name: 'Üzleti folyamatok automatizálása', icon: 'flow', text: 'Ismétlődő feladatok felmérése és automatizálása: értesítések, adatátvitel, dokumentumgenerálás.' },
      { name: 'CRM- és ATS-integráció', icon: 'users', text: 'Weboldal, űrlapok és hirdetések összekötése CRM- vagy toborzórendszerrel, duplikáció és kézi másolás nélkül.' },
      { name: 'API-integrációk', icon: 'plug', text: 'Számlázó, fizetési, raktár- vagy foglalási rendszerek összekapcsolása REST- és webhook-alapú integrációval.' },
      { name: 'Make.com automatizációk', icon: 'nodes', text: 'Átlátható, dokumentált Make.com- és n8n-forgatókönyvek hibakezeléssel és értesítéssel.' },
      { name: 'Leadkezelési folyamatok automatizálása', icon: 'inbox', text: 'Az érdeklődő azonnal visszaigazolást kap, a csapatod értesítést, a CRM pedig rendezett adatlapot.' },
      { name: 'Egyedi belső vállalati rendszerek', icon: 'app', text: 'Admin felület, nyilvántartás vagy ügyfélportál, amikor a dobozos szoftver nem illeszkedik a folyamataidhoz.' },
      { name: 'AI-alapú munkafolyamatok kialakítása', icon: 'sparkle', text: 'Nagy nyelvi modellek bevonása szövegösszegzésbe, besorolásba, válaszjavaslatokba, emberi jóváhagyással.' },
      { name: 'AI-chatbot fejlesztés', icon: 'chat', text: 'Saját tudásanyagból dolgozó weboldalas vagy belső asszisztens, amely a gyakori kérdésekre éjjel-nappal válaszol.' },
    ],
  },
  {
    id: 'teljesitmeny-infrastruktura', number: '06', title: 'Weboldal-teljesítmény és infrastruktúra', short: 'Sebesség, szerver, DNS',
    tagline: 'Gyors, biztonságos és mindig elérhető weboldal.',
    summary: 'A lassú oldal ügyfelet és Google-helyezést is veszít. A vizitor Core Web Vitals-optimalizálást, szerver- és CDN-beállítást, domain- és DNS-kezelést, valamint mentést és monitorozást vállal. Céges levelezés beállítását és üzemeltetését is.',
    outcome: 'Zöld Lighthouse-értékek, gyors betöltés mobilon is.',
    icon: 'area-performance', inquiry: 'Karbantartás',
    price: { value: 24990, suffix: 'Ft/hó-tól', href: '/weboldal-karbantartas/' },
    links: [{ href: '/weboldal-karbantartas/', label: 'Weboldal-karbantartás' }, { href: '/email-szerver-uzemeltetes/', label: 'E-mail-szerverek' }],
    items: [
      { name: 'Weboldal-gyorsítás', icon: 'bolt', text: 'Képtömörítés, kódbontás, gyorsítótárazás és felesleges szkriptek eltávolítása a mérhetően gyorsabb betöltésért.' },
      { name: 'Core Web Vitals optimalizálás', icon: 'gauge', text: 'LCP, INP és CLS javítása valós felhasználói adatok alapján, mert ezek a Google rangsorolási jelzései.' },
      { name: 'Technikai weboldalaudit', icon: 'checklist', text: 'Sebesség, biztonság, akadálymentesség és SEO egy jelentésben, sürgősség szerint rendezve.' },
      { name: 'Szerverkonfiguráció', icon: 'server', text: 'Tárhely, PHP-verzió, HTTPS, HTTP/2 és biztonsági fejlécek beállítása, a forgalomhoz méretezve.' },
      { name: 'Domain- és DNS-kezelés', icon: 'globe', text: 'Domainregisztráció, DNS-rekordok, SPF, DKIM és DMARC rendbetétele, hogy a leveleid ne spambe érkezzenek.' },
      { name: 'CDN és Cloudflare integráció', icon: 'cloud', text: 'Cloudflare-proxy, gyorsítótárazási szabályok és tűzfal a gyorsabb és támadásoknak ellenállóbb oldalért.' },
      { name: 'Biztonsági mentések és monitoring', icon: 'shield', text: 'Automatikus, külön helyre mentett biztonsági másolat és elérhetőség-figyelés, riasztással.' },
      { name: 'Céges e-mail-szerver üzemeltetése', icon: 'mail', text: 'Céges levelezés beállítása, költöztetése és felügyelete, hitelesített domainnel.' },
    ],
  },
];

export const hubFaq: [string, string][] = [
  ['Mennyibe kerül egy weboldal a vizitornál?', 'Egy landing oldal 99 990 Ft-tól, egy többoldalas céges weboldal 199 990 Ft-tól, egy WooCommerce-webshop 349 990 Ft-tól készül. A pontos díjat az egyeztetés után írásos ajánlat rögzíti, és havi részletekben is fizethető.'],
  ['Mi a különbség a SEO és a GEO között?', 'A SEO a hagyományos Google-találati listában javítja a helyezést. A GEO (generatív keresőoptimalizálás) azt segíti, hogy a ChatGPT, a Google AI Overviews vagy a Perplexity a te oldaladat idézze és ajánlja. A kettő ugyanarra épül: gyors, jól strukturált, tényszerű tartalomra.'],
  ['Csak egy szolgáltatást is kérhetek?', 'Igen. Mindegyik terület külön is megrendelhető, de ha a weboldal, a mérés és a hirdetés egy kézben van, gyorsabb a hibakeresés és pontosabb a riport.'],
  ['Milyen modern megoldásokkal dolgoztok?', 'Gyors betöltésre optimalizált, előre renderelt oldalakkal (Next.js, Astro), szerveroldali méréssel és Consent Mode v2-vel, AI-keresőkre is felkészített tartalommal (GEO), valamint Make.com-, n8n- és AI-alapú automatizációkkal. A cél minden esetben a mérhető üzleti eredmény.'],
  ['Milyen technológiával készül a weboldalam?', 'A feladattól függ. Szerkeszthető céges oldalhoz és webshophoz többnyire WordPress, Elementor és WooCommerce, egyedi alkalmazáshoz vagy kiemelten gyors oldalhoz React, Next.js vagy Astro. Az ajánlatban leírom, miért az adott megoldás.'],
  ['Országosan is vállalsz munkát?', 'Igen. A vizitor budapesti, de az egyeztetés online zajlik, így az ország bármely pontjáról, illetve külföldön működő magyar vállalkozásoknak is dolgozom.'],
];

/** Brand logos (Simple Icons, CC0) are in tech-icons.ts; here only the grouping and labels. */
export const techGroups: { title: string; items: { key: string; label: string }[] }[] = [
  { title: 'Fejlesztés', items: [{ key: 'nextdotjs', label: 'Next.js' }, { key: 'react', label: 'React' }, { key: 'typescript', label: 'TypeScript' }, { key: 'javascript', label: 'JavaScript' }, { key: 'nodedotjs', label: 'Node.js' }, { key: 'astro', label: 'Astro' }, { key: 'vite', label: 'Vite' }, { key: 'tailwindcss', label: 'Tailwind CSS' }, { key: 'php', label: 'PHP' }] },
  { title: 'CMS és webshop', items: [{ key: 'wordpress', label: 'WordPress' }, { key: 'elementor', label: 'Elementor' }, { key: 'woocommerce', label: 'WooCommerce' }, { key: 'shopify', label: 'Shopify' }, { key: 'strapi', label: 'Strapi' }, { key: 'sanity', label: 'Sanity' }, { key: 'yoast', label: 'Yoast SEO' }, { key: 'stripe', label: 'Stripe' }, { key: 'mysql', label: 'MySQL' }] },
  { title: 'Mérés és marketing', items: [{ key: 'googleanalytics', label: 'GA4' }, { key: 'googletagmanager', label: 'Tag Manager' }, { key: 'googleads', label: 'Google Ads' }, { key: 'meta', label: 'Meta Ads' }, { key: 'googlesearchconsole', label: 'Search Console' }, { key: 'googlecloud', label: 'Google Cloud' }, { key: 'hotjar', label: 'Hotjar' }, { key: 'semrush', label: 'Semrush' }, { key: 'hubspot', label: 'HubSpot' }] },
  { title: 'Infrastruktúra és automatizáció', items: [{ key: 'cloudflare', label: 'Cloudflare' }, { key: 'vercel', label: 'Vercel' }, { key: 'github', label: 'GitHub' }, { key: 'docker', label: 'Docker' }, { key: 'nginx', label: 'Nginx' }, { key: 'make', label: 'Make.com' }, { key: 'n8n', label: 'n8n' }, { key: 'zapier', label: 'Zapier' }, { key: 'claude', label: 'Claude AI' }] },
];
