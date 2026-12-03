/** A kkv-weboldalak-2026 oszlopai az adatszotar.csv alapján (generálva: node scripts/dataset-variables.mjs kkv-weboldalak-2026). */
import type { DatasetVariable } from "./types";
export const variables: DatasetVariable[] = [
 {
  "name": "iparag",
  "description": "Az iparág, amelyben az oldal a mintába került (10 érték)."
 },
 {
  "name": "regio",
  "description": "budapest / videk / ismeretlen – az OpenStreetMap addr:city címkéje alapján."
 },
 {
  "name": "status",
  "description": "Elérhetőség: ok, dns_hiba, http_4xx, http_5xx, kapcsolodasi_hiba. A 4xx/5xx csak akkor, ha böngészőben is hibakódot kapott."
 },
 {
  "name": "http_status",
  "description": "A főoldal HTTP-válaszkódja (sima HTTP-kérésre). Üres, ha nem jött válasz."
 },
 {
  "name": "https_ok",
  "description": "1, ha a https:// cím választ ad, és nem irányít vissza http-re."
 },
 {
  "name": "http_to_https",
  "description": "1, ha a http:// cím végül https-re érkezik. Üres, ha a http-s cím nem válaszolt."
 },
 {
  "name": "psi_status",
  "description": "PageSpeed-mérés: ok, lighthouse_hiba, kvota_tullepes. Üres, ha az oldal elérhetetlen volt."
 },
 {
  "name": "psi_score",
  "description": "Lighthouse teljesítménypontszám, mobil.",
  "unit": "pont (0–100)"
 },
 {
  "name": "lcp_ms",
  "description": "Largest Contentful Paint, labor (Lighthouse).",
  "unit": "ms"
 },
 {
  "name": "cls",
  "description": "Cumulative Layout Shift, labor (Lighthouse), 3 tizedesre kerekítve."
 },
 {
  "name": "tbt_ms",
  "description": "Total Blocking Time, labor (Lighthouse).",
  "unit": "ms"
 },
 {
  "name": "fcp_ms",
  "description": "First Contentful Paint, labor (Lighthouse).",
  "unit": "ms"
 },
 {
  "name": "speed_index_ms",
  "description": "Speed Index, labor (Lighthouse).",
  "unit": "ms"
 },
 {
  "name": "total_kb",
  "description": "A főoldal betöltésekor letöltött összes bájt (Lighthouse total-byte-weight), 1 kB = 1000 bájt.",
  "unit": "kB (10 kB-ra kerekítve)"
 },
 {
  "name": "request_count",
  "description": "Hálózati kérések száma a betöltés során (Lighthouse network-requests).",
  "unit": "db"
 },
 {
  "name": "lighthouse_version",
  "description": "A PageSpeed Insights által futtatott Lighthouse verziója."
 },
 {
  "name": "crux_scope",
  "description": "Terepi (CrUX) adat szintje: oldal (a főoldal URL-jére), origin (a teljes domainre), üres = nincs terepi adat."
 },
 {
  "name": "crux_overall",
  "description": "A CrUX összesített besorolása: FAST, AVERAGE, SLOW."
 },
 {
  "name": "crux_lcp_p75_ms",
  "description": "Terepi LCP, 75. percentilis (CrUX, 28 nap).",
  "unit": "ms"
 },
 {
  "name": "crux_cls_p75",
  "description": "Terepi CLS, 75. percentilis."
 },
 {
  "name": "crux_inp_p75_ms",
  "description": "Terepi Interaction to Next Paint, 75. percentilis.",
  "unit": "ms"
 },
 {
  "name": "crux_fcp_p75_ms",
  "description": "Terepi First Contentful Paint, 75. percentilis.",
  "unit": "ms"
 },
 {
  "name": "crux_ttfb_p75_ms",
  "description": "Terepi Time to First Byte, 75. percentilis.",
  "unit": "ms"
 },
 {
  "name": "browser_status",
  "description": "Böngészős mérés: ok, idotullepes. Üres, ha az oldal elérhetetlen volt."
 },
 {
  "name": "has_viewport",
  "description": "1, ha a főoldalon van <meta name=\"viewport\"> elem."
 },
 {
  "name": "tel_link_count",
  "description": "tel: hivatkozások száma a főoldalon.",
  "unit": "db"
 },
 {
  "name": "mailto_link_count",
  "description": "mailto: hivatkozások száma a főoldalon.",
  "unit": "db"
 },
 {
  "name": "form_count",
  "description": "<form> elemek száma a főoldalon.",
  "unit": "db"
 },
 {
  "name": "footer_year",
  "description": "A láblécben talált legnagyobb ©-évszám (1995 és a mérés éve + 1 között). Üres, ha nem található.",
  "unit": "év"
 },
 {
  "name": "tracker_before_consent",
  "description": "1, ha kattintás nélkül legalább egy mérőkód kérése elindult, vagy követősüti jött létre."
 },
 {
  "name": "tracker_google_analytics",
  "description": "Google Analytics / gtag kérés, vagy _ga*, _gid, _gcl_* süti."
 },
 {
  "name": "tracker_facebook",
  "description": "Meta (Facebook) Pixel kérés, vagy _fbp süti."
 },
 {
  "name": "tracker_clarity",
  "description": "Microsoft Clarity kérés, vagy _clck süti."
 },
 {
  "name": "tracker_doubleclick",
  "description": "DoubleClick kérés."
 },
 {
  "name": "tracker_tiktok",
  "description": "TikTok Pixel kérés."
 },
 {
  "name": "tracker_hotjar",
  "description": "Hotjar kérés."
 },
 {
  "name": "tracker_count",
  "description": "Hány különböző mérőeszköz (a fenti hat közül) indult el kattintás nélkül.",
  "unit": "db"
 },
 {
  "name": "google_tag_manager_loaded",
  "description": "1, ha betöltött a Google Tag Manager-tároló (gtm.js). Önmagában nem számít mérőkódnak."
 },
 {
  "name": "google_consent_gcs",
  "description": "A Google Consent Mode gcs paramétere az első GA-kérésben (pl. G100 = hirdetési és analitikai tárolás megtagadva, G111 = mindkettő megadva). Üres, ha nem volt."
 },
 {
  "name": "tracking_cookies",
  "description": "A kattintás nélkül létrejött követősütik nevei szóközzel elválasztva (_ga, _ga_<azonosító>, _gid, _fbp, _clck, _gcl_*)."
 },
 {
  "name": "banner_visible",
  "description": "1, ha látható sütibannert azonosítottunk."
 },
 {
  "name": "banner_provider",
  "description": "A felismert bannermegoldás neve, vagy „általános” (látható, sütikről szóló elem elfogadó/elutasító gombbal)."
 },
 {
  "name": "cmp_scripts",
  "description": "A betöltött hozzájárulás-kezelő (CMP) szkriptek felismert nevei, szóközzel elválasztva."
 },
 {
  "name": "cms",
  "description": "Platform: WordPress, Joomla, Wix, UNAS, Shoprenter, Shopify, Webflow, Squarespace, egyéb."
 },
 {
  "name": "cms_detail",
  "description": "Részletezés: „WordPress + WooCommerce”, illetve az „egyéb” kategórián belül a felismert rendszer, vagy „nem azonosított”."
 },
 {
  "name": "kozel_ures_oldal",
  "description": "Származtatott jelző: 1, ha a főoldal 50 kB alatti, és legfeljebb 2 kérésből állt (valószínűleg parkoló vagy üres oldal)."
 }
];
