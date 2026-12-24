#!/usr/bin/env node
/* ============================================================
   Omakase Ship — 検索・AI検索向けの静的ページを作る
   ------------------------------------------------------------
   使い方：  node tools/aio/build.js
   作るもの：
     ・guides/…/index.html, faq/index.html, about/index.html（tools/aio/pages/*.js から）
     ・sitemap.xml
     ・LP（index.html）の中の、目印で囲んだ部分（canonical・OGP・構造化データ・ガイドへのリンク）
     ・LP の英語の本文を HTML に直接入れる（JavaScript を動かさないクローラーにも読めるように）
   決まり：
     ・金額は必ず rates.js から計算する（手で打たない）。
     ・LP の英語の文（I18N.en）を変えたら、これを実行して HTML 側もそろえる。
     ・作ったあと `node tools/aio/check.js` で確かめる。
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const R = require(path.join(ROOT, 'rates.js'));
const SITE = require('./site.js');
const DEFS = require('./pages/index.js');

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const yen = n => '¥' + Math.round(n).toLocaleString('en-US');
const must = (v, what) => { if (v == null) throw new Error('rates.js から計算できない: ' + what); return v; };
const stripTags = s => String(s).replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

/* ---------- LP（index.html）から読むもの ---------- */
const LP_PATH = path.join(ROOT, 'index.html');
function readLP() {
  const html = fs.readFileSync(LP_PATH, 'utf8');
  const a = html.indexOf('var I18N = {');
  const b = html.indexOf('\n};', a);
  if (a < 0 || b < 0) throw new Error('index.html の I18N が見つからない');
  const I18N = vm.runInNewContext('(' + html.slice(a + 'var I18N = '.length, b + 2) + ')');
  const formUrl = must((html.match(/url:\s*"(https:\/\/docs\.google\.com\/forms\/[^"]+)"/) || [])[1], '予約フォームのURL');
  const formRef = must((html.match(/ref:\s*"(entry\.\d+)"/) || [])[1], '予約フォームの紹介コード欄');
  return { html, I18N, formUrl, formRef };
}
const LP = readLP();
const EN = LP.I18N.en;
const STATIONS = [1, 2, 3, 4].map(i => [must(EN['where_st' + i], 'where_st' + i), must(EN['where_m' + i], 'where_m' + i)]);

/* ---------- ページの一覧 ---------- */
const PATHS = DEFS.map(d => d.path);
const STATIC_PATHS = ['', 'cost/', 'partner/'];          // もとからあるページ
function relOf(p) { return '../'.repeat(p.split('/').filter(Boolean).length) || './'; }

/* ---------- ページの中で使う道具（金額はここからだけ出す） ---------- */
function helpers(def) {
  const rel = relOf(def.path);
  const country = code => must(R.country(code), '国 ' + code);
  const quote = (code, g) => must(R.route(country(code).zone, g, {}, { country: code }), code + ' ' + g + 'g');
  const h = {
    site: SITE, en: EN, stations: STATIONS, formUrl: LP.formUrl, yen,
    fee: yen(R.handling),
    freeDays: R.freeDays,
    perDay: yen(R.perDay),
    /* 追加の持ち込み（同じ予約の箱に、あとから足す）1回の料金 */
    addOn: yen(must(R.addOn, 'addOn')),
    /* 3点までの値段調べの追加1点の料金（addOn とは別・2026-12-24） */
    priceCheckExtra: yen(must(R.priceCheckExtra, 'priceCheckExtra')),
    /* お買い物の重さ g（梱包前）→ 送料＋サービス料の合計 */
    total: (code, g) => yen(R.handling + quote(code, g).postage),
    /* お買い物の重さ g（梱包前）→ 送料だけ */
    ship: (code, g) => yen(quote(code, g).postage),
    /* 数字のまま（円）。文章の前提（「5kg までは預け荷物とほぼ同じ」など）が今の料金でも正しいか、ページ側で確かめるのに使う */
    num: { total: (code, g) => R.handling + quote(code, g).postage, ship: (code, g) => quote(code, g).postage },
    /* 梱包後の重さ */
    packedKg: g => (R.packedWeight(g) / 1000).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' kg',
    /* 自分で郵便局から送るとき（梱包後の重さ g・地帯 zone）の送料 */
    ems: (zone, g) => yen(must(R.emsYen(zone, g), 'EMS z' + zone + ' ' + g)),
    ap: (zone, g) => yen(must(R.airPacketYen(zone, g), 'air packet z' + zone + ' ' + g)),
    /* 日数（'6–13 days' → '6 to 13 days'） */
    days: (zone, svc) => must(R.days[svc][zone], 'days').replace('–', ' to '),
    emsLimit: code => R.emsLimit(code),
    small: R.smallSize,
    duty: {
      rate: (Math.round(R.usDuty.rate * 1000) / 10) + '%',
      fee: yen(R.usDuty.feeMin) + ' to ' + yen(R.usDuty.feeMax),
      exv: yen(R.usDuty.example),
      ex: yen(R.usDuty.example * R.usDuty.rate)
    },
    countries: R.COUNTRIES.filter(c => !c.other).map(c => c.nameEn),
    domestic: R.DOMESTIC,
    /* サイト内のリンク（'cost/' や 'guides/xxx/'）。無いページを指したら止める。 */
    link: p => {
      const clean = p.split('#')[0];
      if (PATHS.indexOf(clean) < 0 && STATIC_PATHS.indexOf(clean) < 0) throw new Error(def.path + ' → 無いページへのリンク: ' + p);
      return rel + p;
    },
    mail: '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a>'
  };
  return h;
}

/* ---------- 構造化データ ---------- */
const ORG = {
  '@type': 'Organization', '@id': SITE.base + '#org',
  name: SITE.brand, legalName: SITE.legal, url: SITE.base, email: SITE.email,
  sameAs: [SITE.x],
  address: { '@type': 'PostalAddress', addressRegion: 'Tokyo', addressCountry: 'JP' }
};
function crumbsOf(def, P) {
  const out = [['Home', SITE.base]];
  if (def.path.indexOf('guides/') === 0 && def.path !== 'guides/') out.push(['Guides', SITE.base + 'guides/']);
  out.push([P.crumb, SITE.base + def.path]);
  return out;
}
function jsonLd(def, P, all) {
  const url = SITE.base + def.path;
  const graph = [];
  const crumbs = { '@type': 'BreadcrumbList', itemListElement: crumbsOf(def, P).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c[0], item: c[1] })) };
  if (P.type === 'faq') {
    graph.push({ '@type': 'FAQPage', '@id': url + '#faq', url, name: P.h1, inLanguage: 'en', dateModified: SITE.updatedISO,
      mainEntity: P.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) } })) });
  } else if (P.type === 'about') {
    graph.push({ '@type': 'AboutPage', '@id': url + '#about', url, name: P.h1, inLanguage: 'en', dateModified: SITE.updatedISO, about: { '@id': SITE.base + '#org' } });
  } else if (P.type === 'index') {
    graph.push({ '@type': 'CollectionPage', '@id': url + '#guides', url, name: P.h1, inLanguage: 'en', dateModified: SITE.updatedISO,
      hasPart: all.filter(x => x.P.type === 'article').map(x => ({ '@type': 'Article', headline: x.P.h1, url: SITE.base + x.def.path })) });
  } else {
    graph.push({ '@type': 'Article', '@id': url + '#article', headline: P.h1, description: P.description, inLanguage: 'en',
      datePublished: SITE.publishedISO, dateModified: SITE.updatedISO, mainEntityOfPage: url, image: SITE.base + 'assets/og.jpg',
      author: { '@id': SITE.base + '#org' }, publisher: { '@id': SITE.base + '#org' } });
  }
  graph.push(ORG, crumbs);
  return { '@context': 'https://schema.org', '@graph': graph };
}
const ldTag = obj => '<script type="application/ld+json">' + JSON.stringify(obj).replace(/</g, '\\u003c') + '</script>';

/* ---------- ページの HTML ---------- */
function bookScript() {
  /* 紹介コード（tracking.js が保存したもの）があれば、予約フォームのリンクに入れる。LP と同じ決まり。 */
  /* 先に保存済みのコード、無ければ今の URL の ?s=（初めて開いた回は tracking.js がこのあとで保存するため）。 */
  return '<script>(function(){var re=/^[A-Z]{2}\\d{2,3}$/,c="";'
    + 'try{var o=JSON.parse(localStorage.getItem("omakase_ref")||"null");c=o&&String(o.code||"")||"";}catch(e){}'
    + 'if(!re.test(c)){try{c=String(new URLSearchParams(location.search).get("s")||"");}catch(e){c="";}}'
    + 'try{if(!re.test(c))return;var a=document.querySelectorAll("a[data-book]");'
    + 'for(var i=0;i<a.length;i++){a[i].href=' + JSON.stringify(LP.formUrl + '?usp=pp_url&' + LP.formRef + '=') + '+encodeURIComponent(c);}'
    + '}catch(e){}})();</script>';
}
function ctaBlock(h, P) {
  const c = P.cta || {};
  return '<section class="cta">\n'
    + '  <h2>' + (c.h || 'Hands full in Akihabara?') + '</h2>\n'
    + '  <p>' + (c.p || 'Drop your shopping with us and we pack it, do the customs label and post it home. By appointment, ' + SITE.hours + ', a few minutes on foot from Suehirocho and Akihabara stations.') + '</p>\n'
    + '  <div class="btns">\n'
    + '    <a class="btn book" data-book href="' + esc(LP.formUrl) + '" target="_blank" rel="noopener">Book a drop-off</a>\n'
    + '    <a class="btn ghost" href="' + h.link('cost/') + '">See the price for your box</a>\n'
    + '  </div>\n'
    + '  <p class="ask">Questions first? Email <a href="mailto:' + SITE.email + '">' + SITE.email + '</a>. We usually reply within a day.</p>\n'
    + '</section>';
}
function render(def, P, h, all) {
  const url = SITE.base + def.path;
  const rel = relOf(def.path);
  const crumbs = crumbsOf(def, P);
  const crumbHtml = crumbs.map((c, i) => i === crumbs.length - 1 ? esc(c[0])
    : '<a href="' + rel + c[1].slice(SITE.base.length) + '">' + esc(c[0]) + '</a>').join(' › ');
  const related = (P.related || []).map(p => {
    const t = all.find(x => x.def.path === p);
    if (!t) throw new Error(def.path + ' → 関連ページが無い: ' + p);
    return '    <li><a href="' + h.link(p) + '">' + esc(t.P.h1) + '<span>' + esc(t.P.blurb) + '</span></a></li>';
  }).join('\n');
  const sources = (P.sources || []).map(s => '    <li><a href="' + esc(s.u) + '" rel="noopener">' + esc(s.t) + '</a></li>').join('\n');
  const fullTitle = P.title.indexOf(SITE.brand) >= 0 ? P.title : P.title + ' | ' + SITE.brand;
  let body = P.body || '';
  if (P.type === 'index') {
    /* ガイドの一覧は、ページの定義から自動で作る */
    body += '<section class="more" style="margin-top:8px">\n  <ul>\n'
      + all.filter(x => x.P.type !== 'index').map(x =>
        '    <li><a href="' + h.link(x.def.path) + '">' + esc(x.P.h1) + '<span>' + esc(x.P.blurb) + '</span></a></li>').join('\n')
      + '\n  </ul>\n</section>';
  }
  /* 文章の表（class="tw stack"）は、スマホでは1行ずつカードにする。各マスに列の見出しを持たせる。 */
  body = body.replace(/<div class="tw stack"><table>([\s\S]*?)<\/table><\/div>/g, (m, inner) => {
    const heads = (inner.match(/<th[^>]*>[\s\S]*?<\/th>/g) || []).map(stripTags);
    const out = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (row, cells) => {
      if (cells.indexOf('<th') >= 0) return row;
      let i = 0;
      return '<tr>' + cells.replace(/<td([^>]*)>/g, (t, attrs) => (i++ === 0) ? t : '<td' + attrs + ' data-th="' + esc(heads[i - 1] || '') + '">') + '</tr>';
    });
    return '<div class="tw stack"><table>' + out + '</table></div>';
  });
  if (P.type === 'faq') {
    body = '<div class="faq">\n' + P.faq.map(f => '<h2>' + esc(f.q) + '</h2>\n<p>' + f.a + '</p>').join('\n') + '\n</div>';
  }
  return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
    + '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
    + '<!-- このファイルは tools/aio/build.js が作ります。直すときは tools/aio/pages/ の元を直して作り直してください。 -->\n'
    + '<title>' + esc(fullTitle) + '</title>\n'
    + '<meta name="description" content="' + esc(P.description) + '">\n'
    + '<link rel="canonical" href="' + url + '">\n'
    + '<meta property="og:type" content="' + (P.type === 'article' ? 'article' : 'website') + '">\n'
    + '<meta property="og:site_name" content="' + SITE.brand + '">\n'
    + '<meta property="og:title" content="' + esc(P.h1) + '">\n'
    + '<meta property="og:description" content="' + esc(P.description) + '">\n'
    + '<meta property="og:url" content="' + url + '">\n'
    + '<meta property="og:image" content="' + SITE.base + 'assets/og.jpg">\n'
    + '<meta name="twitter:card" content="summary_large_image">\n'
    + '<meta name="theme-color" content="#16181d">\n'
    + '<link rel="stylesheet" href="' + rel + 'assets/guide.css?v=' + SITE.updatedISO.replace(/-/g, '') + '">\n'
    + ldTag(jsonLd(def, P, all)) + '\n'
    + '</head>\n<body>\n'
    + '<div class="top"><div class="wrap">\n'
    + '  <a class="brand" href="' + rel + '">OMAKASE SHIP<small>AKIHABARA · TOKYO</small></a>\n'
    + '  <nav class="topnav" aria-label="Site"><a href="' + h.link('cost/') + '">Price calculator</a><a href="' + h.link('guides/') + '">Guides</a><a href="' + h.link('faq/') + '">FAQ</a></nav>\n'
    + '</div></div>\n'
    + '<main class="wrap">\n'
    + '<nav class="crumbs" aria-label="Breadcrumb">' + crumbHtml + '</nav>\n'
    + '<h1>' + esc(P.h1) + '</h1>\n'
    + '<p class="meta">Updated ' + SITE.updatedText + ' · By the ' + SITE.brand + ' team, Akihabara</p>\n'
    + (P.answer ? '<div class="answer"><b class="lbl">Short answer</b><p>' + P.answer + '</p></div>\n' : '')
    + body + '\n'
    + ctaBlock(h, P) + '\n'
    + (related ? '<section class="more">\n  <h2>Keep reading</h2>\n  <ul>\n' + related + '\n  </ul>\n</section>\n' : '')
    + (sources ? '<section class="src">\n  <h2>Sources</h2>\n  <ul>\n' + sources + '\n  </ul>\n  <p>Rules and prices change. We checked these pages in ' + SITE.updatedText + '; follow the links for the current version.</p>\n</section>\n' : '')
    + '</main>\n'
    + '<footer><div class="wrap">\n'
    + '  <div><b>' + SITE.brand + '</b> · Akihabara, Tokyo</div>\n'
    + '  <div>' + esc(EN.foot) + '</div>\n'
    + '  <div class="links"><a href="' + rel + '">Home</a><a href="' + h.link('cost/') + '">Price calculator</a><a href="' + h.link('guides/') + '">Guides</a>'
    + '<a href="' + h.link('faq/') + '">FAQ</a><a href="' + h.link('about/') + '">About</a><a href="' + h.link('partner/') + '">For businesses</a></div>\n'
    + '</div></footer>\n'
    + bookScript() + '\n'
    + '<script src="' + rel + 'tracking.js"></script>\n'
    + '</body>\n</html>\n';
}

/* ---------- LP（index.html）を直す ---------- */
function between(html, name, inner) {
  const a = '<!-- AIO:' + name + ':START', b = '<!-- AIO:' + name + ':END -->';
  const i = html.indexOf(a), j = html.indexOf(b);
  if (i < 0 || j < 0) throw new Error('index.html に目印がない: ' + name);
  const startEnd = html.indexOf('-->', i) + 3;
  return html.slice(0, startEnd) + '\n' + inner + '\n' + html.slice(j);
}
function fillById(html, id, inner) {
  const re = new RegExp('(<([a-z0-9]+)\\b[^>]*\\bid="' + id + '"[^>]*>)([\\s\\S]*?)(</\\2>)');
  if (!re.test(html)) throw new Error('index.html に id="' + id + '" がない');
  return html.replace(re, (m, open, tag, old, close) => open + inner + close);
}
function setAttrById(html, id, attr, value) {
  const re = new RegExp('(<[a-z0-9]+\\b[^>]*\\bid="' + id + '"[^>]*?\\b' + attr + '=")[^"]*(")');
  if (!re.test(html)) throw new Error('index.html の id="' + id + '" に ' + attr + ' がない');
  return html.replace(re, (m, a, b) => a + esc(value) + b);
}
function buildLP(all) {
  let html = LP.html;
  const price = R.handling + must(R.route(4, 500, {}, { country: 'US' }), 'US 500g').postage;
  const desc = (html.match(/<meta name="description" content="([^"]*)">/) || [])[1];
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];

  /* 1) head：canonical・OGP・構造化データ */
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': SITE.base + '#website', url: SITE.base, name: SITE.brand, inLanguage: 'en', publisher: { '@id': SITE.base + '#org' } },
    ORG,
    { '@type': 'Service', '@id': SITE.base + '#service', name: 'Packing and international shipping for travelers in Akihabara, Tokyo',
      serviceType: 'Packing and international shipping', provider: { '@id': SITE.base + '#org' }, url: SITE.base,
      areaServed: { '@type': 'Place', name: 'Akihabara, Tokyo, Japan' },
      description: stripTags(EN.lede) + ' Drop-off by appointment, ' + SITE.hours + '. Parcels go by Japan Post (small packet or EMS) or to your next hotel in Japan.',
      offers: { '@type': 'Offer', price: String(R.handling), priceCurrency: 'JPY', url: SITE.base + 'cost/',
        description: 'Service fee per parcel, any box size: packing, the box, padding and the customs label. Postage is charged at cost. Storage is free for ' + R.freeDays + ' days, then ' + yen(R.perDay) + ' per day. Adding more to the same box later costs ' + yen(must(R.addOn, 'addOn')) + ' per extra drop-off.' },
      availableChannel: { '@type': 'ServiceChannel', name: 'Booking form', serviceUrl: LP.formUrl } },
    /* 流れの動画（LP の先頭・2026-12-24） */
    { '@type': 'VideoObject', '@id': SITE.base + '#video', name: 'How Omakase Ship works: ship your Akihabara shopping home from Tokyo',
      description: 'Book online, drop your shopping off near Akihabara Station, and we pack it, do the customs form and ship it home with tracking. Every booking includes a price check for up to 3 items and our Mt. Fuji guide.',
      thumbnailUrl: SITE.base + 'assets/omakase_ship_how_it_works_poster.jpg', contentUrl: SITE.base + 'assets/omakase_ship_how_it_works.mp4',
      uploadDate: '2026-12-24T12:00:00+09:00', duration: 'PT1M39S', inLanguage: 'en', publisher: { '@id': SITE.base + '#org' } }
  ] };
  html = between(html, 'HEAD', [
    '<link rel="canonical" href="' + SITE.base + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="' + SITE.brand + '">',
    '<meta property="og:title" content="' + title + '">',          // title・desc は HTML から取ったので、もうエスケープ済み
    '<meta property="og:description" content="' + desc + '">',
    '<meta property="og:url" content="' + SITE.base + '">',
    '<meta property="og:image" content="' + SITE.base + 'assets/og.jpg">',
    '<meta name="twitter:card" content="summary_large_image">',
    ldTag(ld)
  ].join('\n'));

  /* 2) ガイドへのリンク（本文の最後） */
  const guideLinks = all.filter(x => x.P.type === 'article' || x.P.type === 'faq').map(x =>
    '      <a href="./' + x.def.path + '">' + esc(x.P.h1) + '</a>').join('\n');
  html = between(html, 'GUIDES', [
    '  <section>',
    '    <h2 data-i18n="guides_h"></h2>',
    '    <div class="card guides">',
    guideLinks,
    '    </div>',
    '  </section>'
  ].join('\n'));

  /* 3) 英語の本文を HTML に直接入れる（JavaScript が動けば、今までどおり選んだ言語に差し替わる） */
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/g, (m, open, tag, key, old, close) => {
    if (EN[key] === undefined) throw new Error('I18N.en に無いキー: ' + key);
    if (EN[key].indexOf('</' + tag + '>') >= 0) throw new Error('I18N.en.' + key + ' に </' + tag + '> が入っている');
    return open + EN[key] + close;
  });
  html = html.replace(/(<option\b[^>]*\bdata-i18n-opt="([^"]+)"[^>]*>)([\s\S]*?)(<\/option>)/g, (m, open, key, old, close) => open + esc(must(EN[key], key)) + close);
  html = fillById(html, 'noList', EN.no.map(x => '<span>' + esc(x) + '</span>').join(''));
  html = fillById(html, 'priceIntl', yen(price) + '〜');
  html = fillById(html, 'priceHotel', EN.hotel_price.replace('{fee}', yen(R.handling)) + '<span class="small note">' + EN.hotel_price_note + '</span>');
  html = fillById(html, 'mailAddr', SITE.email);
  html = fillById(html, 'dest', R.COUNTRIES.map(c => '<option value="' + c.code + '"' + (c.code === 'US' ? ' selected' : '') + '>' + esc(c.nameEn) + '</option>').join(''));
  html = setAttrById(html, 'btnBookHero', 'href', LP.formUrl);
  html = setAttrById(html, 'btnBook', 'href', LP.formUrl);
  html = setAttrById(html, 'btnBookPc', 'href', LP.formUrl);
  html = setAttrById(html, 'btnBookVid', 'href', LP.formUrl);
  html = setAttrById(html, 'btnMail', 'href', 'mailto:' + SITE.email);
  return html;
}

/* ---------- sitemap.xml ---------- */
function gitDate(p) {
  try { return execSync('git log -1 --format=%cs -- "' + p + '"', { cwd: ROOT }).toString().trim() || SITE.updatedISO; }
  catch (e) { return SITE.updatedISO; }
}
function sitemap(all) {
  const rows = [['', SITE.lpUpdatedISO || SITE.updatedISO], ['cost/', gitDate('cost/index.html')]]
    .concat(all.map(x => [x.def.path, SITE.updatedISO]))
    .concat([['partner/', gitDate('partner/index.html')]]);
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + rows.map(r => '  <url><loc>' + SITE.base + r[0] + '</loc><lastmod>' + r[1] + '</lastmod></url>').join('\n')
    + '\n</urlset>\n';
}

/* ---------- 実行 ---------- */
function main() {
  const all = DEFS.map(def => { const h = helpers(def); return { def, h, P: def.make(h) }; });
  all.forEach(x => {
    ['title', 'description', 'h1', 'crumb', 'blurb', 'type'].forEach(k => { if (!x.P[k]) throw new Error(x.def.path + ' に ' + k + ' がない'); });
    const out = path.join(ROOT, x.def.path, 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, render(x.def, x.P, x.h, all));
  });
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemap(all));
  fs.writeFileSync(LP_PATH, buildLP(all));
  console.log('作りました：' + all.length + ' ページ ＋ sitemap.xml ＋ index.html（LP）');
  all.forEach(x => console.log('  ' + x.def.path + '  ' + x.P.title.length + '字  ' + x.P.title));
}
main();
