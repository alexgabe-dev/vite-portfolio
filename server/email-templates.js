const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const site = 'https://vizitor.hu';

function layout({ preview, label, title, content, footer }) {
  return `<!doctype html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escape(title)}</title><style>@media(max-width:600px){.outer{padding:16px 10px!important}.pad{padding:24px 20px!important}.title{font-size:30px!important;line-height:1.14!important}}a{color:#bd3518}</style></head><body style="margin:0;background:#eff0ed;color:#19232c;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%"><div style="display:none;max-height:0;overflow:hidden;mso-hide:all">${escape(preview)}</div><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td class="outer" align="center" style="padding:40px 16px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#fff;border-radius:16px;overflow:hidden"><tr><td class="pad" style="background:#0c0e11;padding:36px 40px;border-top:4px solid #ff5c35"><a href="${site}" style="text-decoration:none"><img src="${site}/email/vizitor-logo.png" alt="vizitor" width="132" height="42" style="display:block;width:132px;height:auto;border:0"></a><p style="margin:36px 0 12px;color:#ff8b6e;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase">${escape(label)}</p><h1 class="title" style="margin:0;color:#fff;font-size:40px;font-weight:normal;line-height:1.1;letter-spacing:-1.5px">${escape(title)}</h1></td></tr><tr><td class="pad" style="padding:36px 40px;font-size:16px;line-height:1.55;overflow-wrap:anywhere;word-break:break-word">${content}</td></tr><tr><td class="pad" style="padding:24px 40px;border-top:1px solid #e7e9e5;font-size:12px;line-height:1.7;color:#657079">${footer}<br><a href="${site}" style="color:#19232c;text-decoration:none">vizitor.hu</a> &nbsp; / &nbsp; <a href="${site}/adatvedelem/" style="color:#657079">Adatkezelés</a></td></tr></table></td></tr></table></body></html>`;
}

export function leadEmail(lead) {
  const title = 'Új megkeresés érkezett.';
  const rows = [
    ['Szolgáltatások', lead.service],
    ['E-mail-cím', lead.email],
    ...(lead.name ? [['Név', lead.name]] : []),
    ...(lead.package ? [['Csomag', lead.package]] : []),
    ...(lead.consent ? [['Hirdetésmérési hozzájárulás (a CMS „Ügyfelek” listájához)', 'Meta: ' + (lead.consent.meta ? 'igen' : 'nem') + ' · Google Ads: ' + (lead.consent.googleAds ? 'igen' : 'nem')]] : []),
  ];
  const details = rows.map(([label, value]) => `<tr><td style="padding:10px 0;border-bottom:1px solid #e7e9e5;overflow-wrap:anywhere;word-break:break-word"><span style="color:#657079;font-size:12px">${label}</span><br><strong style="font-weight:600">${escape(value)}</strong></td></tr>`).join('');
  const note = lead.message
    ? `<p style="margin:22px 0 6px;font-size:12px;color:#657079">Megjegyzés</p><div style="overflow-wrap:anywhere;word-break:break-word">${escape(lead.message).replace(/\r\n|\r|\n/g, '<br>')}</div>`
    : '<p style="margin:18px 0 0;font-size:14px;color:#657079">Nincs megjegyzés.</p>';
  const content = `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;font-size:14px;line-height:1.6">${details}</table>${note}
    <table role="presentation" cellspacing="0" cellpadding="0" style="margin-top:24px"><tr><td style="background:#ff5c35;border-radius:6px"><a href="mailto:${encodeURIComponent(lead.email)}" style="display:inline-block;padding:13px 20px;color:#0c0e11;font-size:15px;font-weight:bold;text-decoration:none">Válasz az érdeklődőnek &rarr;</a></td></tr></table>`;
  return {
    subject: 'Új megkeresés érkezett — vizitor.hu',
    html: layout({ preview: 'Új megkeresés a Vizitor weboldaláról.', label: 'Kapcsolatfelvétel', title, content, footer: 'Belső értesítő. A levélre válaszolva közvetlenül az érdeklődőt éred el.' }),
    text: `Új megkeresés — vizitor.hu\n\n${rows.map(([label, value]) => `${label}: ${value}`).join('\n')}\n\n${lead.message ? 'Megjegyzés:\n' + lead.message : 'Nincs megjegyzés.'}\n\nVálasz: ${lead.email}`,
  };
}

// A receipt is static so submitted names, text or links cannot be relayed to the recipient.
export function receiptEmail() {
  const first = 'Köszönöm, hogy megkerestél. Személyesen válaszolok erre az e-mail-címre.';
  const second = 'Az első egyeztetés ingyenes és kötelezettségmentes. Ha addig eszedbe jut még valami, válaszolj nyugodtan erre a levélre.';
  const footer = 'Automatikus visszaigazolás a Vizitor kapcsolatfelvételi űrlapjáról. Ha nem te küldted a megkeresést, nincs teendőd.';
  return {
    subject: 'Megérkezett a megkeresésed — vizitor.hu',
    html: layout({
      preview: 'Köszönöm, hogy írtál. Személyesen válaszolok e-mailben.',
      label: 'Vizitor',
      title: 'Megérkezett a megkeresésed.',
      content: `<p style="margin:0 0 14px">Szia!</p><p style="margin:0 0 16px">${first}</p><p style="margin:0 0 24px">${second}</p><p style="margin:0"><strong style="font-size:18px;font-weight:600">Gábor Sándor</strong><br><span style="color:#657079;font-size:14px">Vizitor</span></p>`,
      footer,
    }),
    text: `Szia!\n\n${first}\n\n${second}\n\nGábor Sándor\nVizitor · ${site}\ninfo@vizitor.hu\n\n${footer}`,
  };
}
