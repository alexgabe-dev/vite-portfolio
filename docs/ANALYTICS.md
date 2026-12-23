# Vizitor mérési terv

## Bekötött szolgáltatók

- GA4: `G-6XTDE9Y48B`, `GTM-KGN8CMBL` webkonténer. **Consent Mode v2 advanced** (2026-12-18): a GTM minden látogatónál betöltődik (kivéve `?belso=1`), minden jel alapból `denied`, `ads_data_redaction: true`, `url_passthrough: false`, `wait_for_update: 500`. Hozzájárulás nélkül csak a tisztított `page_view` és a `generate_lead` megy ki sütimentes pingként; minden más esemény csak engedéllyel. Hozzájárulás utáni oldalon nincs ismételt page_view (nincs duplázás). A GTM-ben a Google-címkének, a `GA4 – page_view` és `GA4 – generate_lead` címkének nem szabad további `analytics_storage` engedélyt igényelnie (különben nem mennek ki a pingek). Google Ads (`AW-18608908186`): az elsődleges konverzió a GA4-ből importált `generate_lead`; a GTM `Google Ads – konverzió – Submit lead form` címkéje ugyanarra az eseményre fut, de az Adsben másodlagos, hogy egy ajánlatkérés ne számítson duplán; **Enhanced Conversions** Google Ads-engedéllyel: a `generate_lead` előtt `gtag('set','user_data',{sha256_email_address})` (Google-normalizálás: kisbetű, trim, gmail-pontok törlése). A GA4-ben a „User-provided data collection” bekapcsolása szükséges. A Google Signals és a hirdetési személyre szabás kikapcsolva marad.
- Microsoft Clarity: `zxkispcc8c`, egyetlen betöltő. Külön „Hőtérkép és visszajátszás” engedély, `consentv2` API: `analytics_Storage: granted`, `ad_Storage: denied`. Elutasítva nincs mérőkód, cookieless felvétel sem.
- GTM: `GTM-KGN8CMBL`, 12-es verzió. A régi CookieYes és Conversion Linker címke kikerült az éles verzióból.
- Meta Pixel és Conversions API: a `META_PIXEL_ID` kapcsolja be a külön hozzájárulást és a Pixelt. A Vercel Production környezetében szerveroldalon a `META_CAPI_ACCESS_TOKEN` is szükséges. Minden Meta-esemény kétszer megy ki, közös `event_id`-vel, a Meta deduplikálja:
  - `PageView` (`vzp_…`): Pixel + `POST /api/meta-event/`, az `fbevents.js` betöltése után (hogy legyen `_fbp`). A Pixel automatikus history-mérése (`disablePushState`) ki van kapcsolva.
  - `Contact` (`vzc_…`): `mailto:`/`tel:` kattintás (saját delegált figyelő, analitikai engedély nélkül is) és e-mail-cím másolása; `contact_method`: `email` / `phone` / `copy_email`.
  - `Lead` (`vz_…`): az `/api/contact/` küldi sikeres Resend-elfogadás után, a böngésző a visszakapott azonosítóval. `user_data`: IP, user agent, `_fbp`, `_fbc`, SHA-256 `em` és `external_id` (kisbetűs e-mail-cím hash-e). Név és üzenet nem kerül a Metához.
  - A szerver csak éles Vercelen, `vizitor.hu` originről, ellenőrzött eseményazonosítóval és oldal-URL-lel (query nélkül) továbbít; IP-nként 150 kérés / 15 perc.
  - Hozzájárulási verzió: `2026-12-18.1` (a bővített Meta-adatkör miatt mindenkitől újra kérjük).

## Szerveroldali GTM

A webkonténer Google-címkéje `server_container_url: https://tracking.vizitor.hu` beállítással a saját VPS-en futó sGTM-en (`GTM-M5WTL232`) keresztül küld; részletek: [SGTM.md](SGTM.md). A Meta CAPI ettől független (Vercel).

## Lead-minőség visszajelzése (CMS → Meta, Google Ads)

- A CMS „Ügyfelek” listájában (`lead-outcomes`) rögzített minőségi lead / megnyert ügyfél mentéskor a `POST /api/crm-event/` végponton (Bearer `BLOG_EXPORT_TOKEN`) megy a Metának: `QualifiedLead` vagy `Purchase` (érték, HUF), `action_source: system_generated`, ugyanazzal az `em` és `external_id` hash-sel, mint az eredeti Lead. Csak Meta-hozzájárulással és 7 napon belül.
- Google Ads: a CMS-ben bejelentkezve `https://cms.vizitor.hu/api/lead-export/google-ads.csv` (Enhanced conversions for leads sablon, hashelt e-mail, csak Google Ads-hozzájárulással, utolsó 90 nap). Feltöltés: Google Ads → Célok → Feltöltések. Konverziós műveletek: „Minőségi lead”, „Megnyert ügyfél” (Import → CRM, enhanced conversions for leads).
- A beérkező ajánlatkérő e-mail kiírja a hozzájárulást („Meta: igen · Google Ads: nem”), ezt kell bepipálni a CMS-ben.

## Tartalomcsoportok

Minden esemény `content_group` paramétert kap (GA4 beépített „Content group” dimenzió): Főoldal, Szolgáltatás, Árak, Kapcsolat, GYIK, Így dolgozom, Projektek, Nyílt adatok, Jogi, 404, Blog – lista, és cikkeknél `Blog: <kategória>` (a BlogLayout `data-content-group` attribútumából). A GTM-ben a `GA4 – page_view` és a `GA4 – generate_lead` címke adja tovább.

## Saját forgalom kizárása

A `https://vizitor.hu/?belso=1` megnyitása után az adott böngésző (`localStorage: vizitor.internal`) nem tölt be GA4-et, Clarityt és Meta Pixelt, a Lead sem kap Meta-eseményt; a `?belso=0` visszakapcsolja. Teszteléshez (Meta Test Events, GA4 DebugView) előbb `?belso=0`. A GA4 IP-alapú „Internal Traffic” szűrő változó otthoni IP mellett nem megbízható.

## GA4 bővített mérés

Bekapcsolva: oldalbetöltés, videó, fájlletöltés. Kikapcsolva: history-alapú page_view (a webhely saját, tisztított `page_view`-t küld), Scrolls (`scroll_depth` helyett), Outbound clicks (`external_link` helyett), Site search (nincs keresés, nyers query-paraméterek miatt), Form interactions.

## Események

| Esemény | Mit jelent |
| --- | --- |
| page_view + GA4 alapmérés | Oldalak, kampányforrás, eszköz, böngésző, hozzávetőleges hely. Egy config, nincs külön duplázott page_view. |
| section_view | Szekciócím legalább 600 ms-ig látható, egyszer dokumentumonként. |
| package_view / package_select | Valóban látható csomag, illetve konkrét ajánlatkérés. Kategória, nyilvános csomagazonosító, meghirdetett díj, fizetési gyakoriság. A meghirdetett ár nem bevétel. |
| package_category / billing_change | Árfül és havi/éves váltás, csak állapotváltásnál. |
| service_select / navigation_click / inquiry_open | Szolgáltatás, navigáció és kapcsolatfelvételi CTA, elhelyezés szerint. |
| contact_click / external_link | E-mail, telefon, sikeres címmásolás és nyilvános külső domainek. Mailto-tartalom nélkül. |
| faq_open / faq_topic / process_step / card_swipe / project_filter | Tartalmi interakciók és mobilkártyák. |
| inquiry_start / inquiry_field_complete / inquiry_interest | Valódi begépelés, kitöltött mező ténye, választott nyilvános szolgáltatáskategória. Nem mezőértékek. |
| inquiry_validation / inquiry_submit / inquiry_error | Ellenőrzési hibatípus, érvényes küldési kísérlet, HTTP/kapcsolódási hiba. |
| generate_lead | Csak szerveroldali Resend-elfogadás és HTTP-siker + `ok: true` válasz után. Nincs fiktív monetáris érték. |
| inquiry_exit | Elkezdett, de visszaigazolt lead nélkül elhagyott oldal. Nem bizonyítja, hogy egy folyamatban lévő szerverkérés végleg sikertelen lett. |
| calculator_view / calculator_start / calculator_result | A Black Friday-kalkulátor címsora látható, az első valódi módosítás megtörtént, illetve az első érvényes beállítás eredményt adott. Egyszer az adott oldalon. |
| calculator_field_change / calculator_input_invalid | Az érintett mező és sikeres módosításnál a beviteli mód. Mezőnként és beviteli módonként egyszer mérjük a változtatást. A megadott szám és az eredmény értéke helyben marad. |
| dataset_download | Fájl letöltése az `/adatok/` alól. Paraméterek: `dataset_id` (slug), `file_name`, `file_extension`, `location` (`files`: fájlkezelő, `hero`: fő letöltőgomb). Csak a nyilvántartásban szereplő adatkészletekre. |
| calculator_contact_click / calculator_service_click | Az ajánlatkérő vagy a webanalitika szolgáltatás linkjére kattintott a kalkulátor használata után. |
| scroll_depth | 25/50/75/90/100%, küszöbönként egyszer. |
| engagement_milestone / visit_summary | 15/30/60/120 aktív másodperc, elhagyáskori aktív idő és mélység. Rejtett lap és 30 mp inaktivitás nem növeli az aktív időt. |
| web_vital | Hivatalos `web-vitals` 6.2.3: LCP, INP, CLS, FCP, TTFB. Érték/delta/minősítés/metrikaazonosító, DOM-attribúció nélkül. |
| site_error / page_not_found | Csak a saját domain hibái (a letiltott külső címkék és böngészőbővítmények nem számítanak), korlátozott hibatípusok és 404, nyers hibaüzenet, stack és kért privát útvonal nélkül. |

A Clarity a hőtérképek/visszajátszások mellett `generate_lead`, `inquiry_submit`, `package_select`, `contact_click` smart eventet kap külön felvételi hozzájárulás esetén. Nincs egyedi user ID, `identify` API vagy e-mailes felhasználó-összekapcsolás.

## Adatvédelem és teljesítmény

A `track()` minden hívásnál ellenőrzi az aktuális, le nem járt hozzájárulást. Nincs előzetes eseménypuffer vagy elutasítási viselkedés gyűjtése. Egy engedélyezett eseményhez csak az adott séma engedélyezett paraméterei kerülnek. Név, e-mail, üzenet, FormData, DOM-elem, hibaszöveg, stack és szabad szöveges csomagkérés nem eseményparaméter.

A saját GA4-konfiguráció és események canonical útvonalat, öt korlátozott kampányparamétert és referrer-origint kapnak. A `gclid`, `gbraid` és `wbraid` csak Google Ads-engedéllyel kerülhet a tisztított oldal-URL-be, ismert útvonalon, egyszer szereplő és ellenőrzött értékként. A Google a beérkezési eseményből és a munkamenetből rendeli hozzá a GA4-ben importált `generate_lead` eseményt a hirdetéshez. A webhely saját tárhelyre nem menti a kattintásazonosítót. Az ismeretlen URL-ek `/404/` névre kerülnek. A Clarity saját maga olvassa a böngésző URL-jét, ezért ismeretlen útvonalon, töredék, nem engedélyezett query (ideértve a `gclid` paramétert) vagy nem biztonságos referrer esetén egyáltalán nem töltjük be.

A teljes `.inquiry-card` szerveroldaltól `data-clarity-mask="true"`, beleértve a sikeres visszaigazolást. A levélküldési hiba alternatívája gomb; a felhasználó kitöltött szövege nem kerül megfigyelhető `<a href>` attribútumba. Clarityben tilos ezt a kártyát unmask-szabállyal felülírni.

A Black Friday-kalkulátort tartalmazó cikken a Clarity nem indul el, így a csúszkák állása és a kiszámolt eredmények sem kerülnek munkamenet-felvételbe.

A részletes megfigyelők + web-vitals külön, körülbelül 5,4 KB gzip chunkként csak analitikai engedély után töltődnek be. Delegált eseménykezelők, passzív görgetés, egy rAF/scroll és 5 másodperces időzítő. Nincs plusz render, állandó 60 FPS-es mérőhurok vagy belépést blokkoló külső mérőkód. Clarity is csak külön engedély után, async indul; hatása készülék és hálózat szerint eltérhet.

## GA4 kezelőfelületen befejezendő beállítások

A repo nem rendelkezik GA4 admin-hozzáféréssel. Az alábbiak külön, a mérési fiókban állíthatók:

1. `generate_lead` megjelölése key eventként; az automatikus `form_submit` ne számítson sikeres ajánlatkérésnek.
2. Egyéni eseményszintű dimenziók: `section_id`, `location`, `service_id`, `package_id`, `package_category`, `billing_period`, `method`, `form_id`, `field_id`, `error_type`, `question_id`, `topic_id`, `deck_id`, `metric_name`, `metric_rating`.
3. Numerikus metrikák: `listed_price`, `metric_value`, `metric_delta`, `seconds`, `percent`. A Web Vitals eloszlásokhoz BigQuery-export / külön riport kell; ezek nem lesznek automatikusan GA4 alapriportok.
4. Enhanced Measurement: lásd fent, 2026-12-18-án beállítva.
5. Adatmegőrzés, belső forgalom szűrése, adatredakció és Google Ads-linkelés ellenőrzése. A szerveroldali megőrzési beállítást a tájékoztatóban pontosítani kell.

Clarityben: Consent Mode bekapcsolva (EEA esetén alapértelmezett), hirdetési adattovábbítás kikapcsolva, maszkolás ellenőrizve. Dashboard-hozzáférés nélkül a felvételek portálbeli megjelenését nem tudjuk igazolni.

## GTM-adatszerződés

Minden saját GA4-eseményhez egyetlen, csak engedély után létrejövő adatréteg-esemény:

```js
{ event: 'vizitor_analytics', vizitor_event: 'package_select', vizitor_params: { /* csak tisztított, engedélyezett paraméterek */ } }
```

A GTM-ben a `vizitor_analytics` egyéni esemény és a `vizitor_event` értéke választja ki a megfelelő GA4-címkét. A `vizitor_params.*` változók adják át az adott esemény engedélyezett paramétereit. A Google-címke automatikus oldalmegtekintése ki van kapcsolva, az oldalmegtekintést a webhely egy külön `page_view` adatréteg-eseménnyel küldi. A Clarity saját engedéllyel és a sütibannerből indul.

A kalkulátor és a `dataset_download` eseményei a GTM által már betöltött Google-címkén keresztül, célzott `gtag('event', ...)` hívással kerülnek ugyanebbe a GA4-adatfolyamba. A mező és a beviteli mód riportolásához a `calculator_field` és a `calculator_input_method` eseményszintű dimenziók használhatók. A letöltésekhez a `dataset_id`, `file_name` és `file_extension` egyéni dimenzióként vehető fel. Ha a bővített mérés fájlletöltés-követése be van kapcsolva, az a CSV és ZIP fájlokra külön `file_download` eseményt is küld; a megbízható, adatkészletre bontott szám a `dataset_download`.

## Tesztelés

`npm run build:vercel`, `npm run check:consent`, `npm run check:analytics`. Böngészőben 4 engedélymátrix (semmi / csak GA4 / csak Clarity / mindkettő), visszavonás, normál UI-események, dummy űrlap-válaszok, nincs valódi e-mail-küldés. A QA során a mérési gyűjtővégpontok tiltva maradnak, hogy a riportokba ne kerüljön tesztforgalom; ezért a teszt a helyes küldési kísérletet és paramétereket igazolja, nem a szolgáltatói riportfeldolgozást.

## Források

- https://developers.google.com/analytics/devguides/collection/ga4/reference/events
- https://developers.google.com/tag-platform/gtagjs/routing
- https://github.com/GoogleChrome/web-vitals
- https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2
- https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-api
- https://learn.microsoft.com/en-us/clarity/data-retention

A régi `cookieyes-consent` sütit eltávolítjuk. A `_gcl_*` sütik csak Google Ads-engedéllyel maradhatnak meg, az `_fbp` és `_fbc` sütik külön Meta-engedéllyel. A korábbi tájékoztatóverzióhoz tartozó engedélyt nem olvassuk át az új rekordba. Más szolgáltató domainjén tárolt sütit a Vizitor domain nem törölhet.
