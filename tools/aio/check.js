#!/usr/bin/env node
/* ============================================================
   Omakase Ship — 作ったページの確認（node tools/aio/check.js）
   ・構造化データ（JSON-LD）が読めるか
   ・サイト内のリンクが切れていないか
   ・LP の HTML に入れた英語が、I18N.en と同じか／5言語のキーがそろっているか
   ・金額が rates.js と合っているか（LP の説明文・料金ページの表）
   ・sitemap.xml に全ページが入っているか
   問題があれば一覧を出して、終了コード 1 で終わる。
   ============================================================ */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ROOT = path.resolve(__dirname, '..', '..');
const R = require(path.join(ROOT, 'rates.js'));
const SITE = require('./site.js');
const DEFS = require('./pages/index.js');
const yen = n => '¥' + Math.round(n).toLocaleString('en-US');
const errs = [], warns = [];
const E = m => errs.push(m), W = m => warns.push(m);
const read = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

const pages = [''].concat(DEFS.map(d => d.path)).concat(['cost/', 'partner/', 'en/']);
const generated = DEFS.map(d => d.path);
const titles = {};

pages.forEach(p => {
  const file = p + 'index.html';
  if (!fs.existsSync(path.join(ROOT, file))) return E(file + ' がない');
  const html = read(file);
  const isGen = generated.indexOf(p) >= 0;

  /* 構造化データ */
  (html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g) || []).forEach(b => {
    try { JSON.parse(b.replace(/^<script[^>]*>/, '').replace(/<\/script>$/, '')); }
    catch (e) { E(file + ' の JSON-LD が読めない: ' + e.message); }
  });
  if ((isGen || p === '') && html.indexOf('application/ld+json') < 0) E(file + ' に JSON-LD がない');

  /* サイト内リンク */
  const re = /(?:href|src)="([^"#?][^"]*)"/g; let m;
  while ((m = re.exec(html))) {
    const u = m[1];
    if (/^(https?:|mailto:|data:|tel:)/.test(u)) { if (/^http:/.test(u)) W(file + ' に http のリンク: ' + u); continue; }
    if (u.indexOf('${') >= 0) continue;                       // スクリプトの中の文字列
    const clean = u.split('#')[0].split('?')[0];
    let target = path.normalize(path.join(ROOT, p, clean));
    if (clean.slice(-1) === '/' || clean === '.' || clean === '..') target = path.join(target, 'index.html');
    if (!fs.existsSync(target)) E(file + ' のリンク切れ: ' + u);
  }

  if (isGen) {
    ['undefined', 'NaN', '${', '[object', 'null</'].forEach(bad => { if (html.indexOf(bad) >= 0) E(file + ' に「' + bad + '」が残っている'); });
    if ((html.match(/<h1[ >]/g) || []).length !== 1) E(file + ' の h1 が1つではない');
    const t = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    if (titles[t]) E('タイトルが同じ: ' + file + ' と ' + titles[t]); titles[t] = file;
    const d = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
    if (d.length < 70 || d.length > 260) W(file + ' の説明文の長さ: ' + d.length + '字');
    if (html.indexOf('rel="canonical" href="' + SITE.base + p + '"') < 0) E(file + ' の canonical が違う');
    /* 使わないと決めた言い方 */
    [/唯一/, /\bthe only (service|company|shop|place)\b/i, /Japanese-only/i].forEach(r => { if (r.test(html)) E(file + ' に使わない言い方: ' + r); });
    if (/—/.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) W(file + ' に — （全角ダッシュ）がある');
  }
});

/* LP：HTML に入れた英語が I18N.en と同じか／5言語のキー */
(function () {
  const html = read('index.html');
  const a = html.indexOf('var I18N = {'), b = html.indexOf('\n};', a);
  const I18N = vm.runInNewContext('(' + html.slice(a + 'var I18N = '.length, b + 2) + ')');
  const en = I18N.en, keys = Object.keys(en).sort().join(',');
  Object.keys(I18N).forEach(L => {
    const k = Object.keys(I18N[L]).sort().join(',');
    if (k !== keys) {
      const miss = Object.keys(en).filter(x => !(x in I18N[L])), extra = Object.keys(I18N[L]).filter(x => !(x in en));
      E('I18N.' + L + ' のキーが en と違う（無い: ' + miss.join(' ') + ' ／余分: ' + extra.join(' ') + '）');
    }
  });
  const re = /<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g; let m, n = 0;
  while ((m = re.exec(html))) { n++; if (m[3] !== en[m[2]]) E('LP の HTML の英語が I18N.en と違う: ' + m[2] + '（node tools/aio/build.js を実行）'); }
  if (n < 30) E('LP の data-i18n が少なすぎる（' + n + '）');
  const price = yen(R.handling + R.route(4, 500, {}, { country: 'US' }).postage) + '〜';
  if (html.indexOf('id="priceIntl">' + price + '<') < 0) E('LP の「' + price + '」が rates.js と合わない');
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (desc.indexOf(yen(R.handling)) < 0) E('LP の説明文のサービス料が rates.js（' + yen(R.handling) + '）と合わない');
  if (en.s1b.indexOf(SITE.hours) < 0) E('site.js の受付時間が LP（s1b）と違う');
  if (en.s1b.indexOf(yen(R.handling)) < 0) E('LP（s1b）のサービス料が rates.js と違う');
  /* 追加の持ち込みの料金（5言語とも rates.js の addOn と同じ額が入っているか） */
  if (R.addOn == null) E('rates.js に addOn（追加の持ち込みの料金）がない');
  else Object.keys(I18N).forEach(L => ['ship_add', 's4b'].forEach(k => {
    if (String(I18N[L][k] || '').indexOf(yen(R.addOn)) < 0) E('LP（' + L + '.' + k + '）の追加の持ち込みの料金が rates.js（' + yen(R.addOn) + '）と違う');
  }));
  /* 3点までの値段調べ（2026-12-24）：¥1,950 は handling、追加1点は priceCheckExtra。使わない言い方も確かめる */
  if (R.priceCheckExtra == null) E('rates.js に priceCheckExtra（値段調べの追加1点の料金）がない');
  else Object.keys(I18N).forEach(L => {
    if (String(I18N[L].pc_lede || '').indexOf(yen(R.handling)) < 0) E('LP（' + L + '.pc_lede）のチケットの額が rates.js の handling（' + yen(R.handling) + '）と違う');
    if (String(I18N[L].pc_note || '').indexOf(yen(R.priceCheckExtra)) < 0) E('LP（' + L + '.pc_note）の追加1点の料金が rates.js の priceCheckExtra（' + yen(R.priceCheckExtra) + '）と違う');
    const pc = Object.keys(I18N[L]).filter(k => /^pc_/.test(k)).map(k => I18N[L][k]).join(' ');
    [/\bfree\b/i, /\bbonus\b/i, /\bgift\b/i, /無料/, /特典/, /プレゼント/, /最安/, /必ず見つかる/, /cheapest/i, /guarantee/i, /免費/, /免费/, /贈送/, /赠送/, /무료/, /사은품/, /최저가/].forEach(r => { if (r.test(pc)) E('LP（' + L + '）の値段調べに使わない言い方: ' + r); });
  });
  if (html.indexOf('id="btnBookPc"') < 0 || html.indexOf('$("btnBookPc").href = fu;') < 0) E('LP の値段調べの予約ボタン（btnBookPc）が予約のリンクと同じになっていない');
  if (html.indexOf('preload="none"') < 0 || /<video[^>]*\bautoplay/.test(html)) E('LP の動画は preload="none"・自動再生なし');
  ['assets/omakase_ship_lp_video.mp4', 'assets/omakase_ship_lp_video_poster.jpg'].forEach(f => { if (!fs.existsSync(path.join(ROOT, f))) E(f + ' がない（LP の値段調べの動画）'); });
  /* 流れの動画（LP の先頭・2026-12-24） */
  ['assets/omakase_ship_how_it_works.mp4', 'assets/omakase_ship_how_it_works_poster.jpg'].forEach(f => { if (!fs.existsSync(path.join(ROOT, f))) E(f + ' がない（LP の流れの動画）'); });
  if (html.indexOf('id="btnBookVid"') < 0 || html.indexOf('$("btnBookVid").href = fu;') < 0) E('LP の動画の下の予約ボタン（btnBookVid）が予約のリンクと同じになっていない');
  if (html.indexOf('AIO:HEAD:START') < 0 || html.indexOf('AIO:GUIDES:START') < 0) E('LP の目印（AIO:…）がない');
})();

/* 料金ページの表が rates.js と合っているか（README の決まり） */
(function () {
  const html = read('cost/index.html');
  [['US', 'United States'], ['GB', 'United Kingdom'], ['SG', 'Singapore'], ['TW', 'Taiwan']].forEach(c => {
    const row = (html.match(new RegExp('<tr><td>' + c[1] + '[^<]*</td>(.*?)</tr>')) || [])[1] || '';
    const got = (row.match(/<td class="n">([\d,]+)<\/td>/g) || []).map(x => x.replace(/\D/g, ''));
    const want = [500, 1000, 2000, 3000, 5000, 10000].map(g => String(R.handling + R.route(R.country(c[0]).zone, g, {}, { country: c[0] }).postage));
    if (got.join(',') !== want.join(',')) E('cost/ の表（' + c[1] + '）が rates.js と違う: ' + got.join(',') + ' ≠ ' + want.join(','));
  });
})();

/* 追加の持ち込みの料金（手で書いているページ：料金ページ・提携店ページ・FAQ） */
(function () {
  if (R.addOn == null) return;
  const a = yen(R.addOn), jp = R.addOn.toLocaleString('en-US') + '円';
  if (read('cost/index.html').indexOf('>' + a + '</span> per extra drop-off') < 0) E('cost/ の追加の持ち込みの料金が rates.js（' + a + '）と違う');
  const p = read('partner/index.html');
  if (p.indexOf('追加の持ち込みは1回' + jp) < 0 || p.indexOf('(' + a + ' per extra drop-off)') < 0) E('partner/ の追加の持ち込みの料金が rates.js（' + a + '）と違う');
  if (R.priceCheckExtra != null && read('faq/index.html').indexOf('Extra items are ' + yen(R.priceCheckExtra) + ' each.') < 0) E('faq/ の値段調べの追加1点の料金が rates.js（' + yen(R.priceCheckExtra) + '）と違う（node tools/aio/build.js を実行）');
  if (read('faq/index.html').indexOf('Each extra drop-off costs ' + a) < 0) E('faq/ の追加の持ち込みの料金が rates.js（' + a + '）と違う（node tools/aio/build.js を実行）');
  /* 印刷物の元（名刺チラシ・提案書）。直したら PDF も作り直す */
  if (read('tools/card/gen_card.py').indexOf("'addtag': '+" + a + "'") < 0) E('名刺チラシ（tools/card/gen_card.py の addtag）の追加の持ち込みの料金が rates.js（' + a + '）と違う');
  ['hotel', 'retail', 'cafe'].forEach(n => { if (read('tools/proposal/' + n + '.html').indexOf('追加の持ち込みは1回' + jp) < 0) E('提案書（tools/proposal/' + n + '.html）の追加の持ち込みの料金が rates.js（' + a + '）と違う'); });
})();

/* 共有用の画像 */
if (!fs.existsSync(path.join(ROOT, 'assets', 'og.jpg'))) E('assets/og.jpg がない（og:image の画像）');

/* sitemap.xml */
(function () {
  const xml = read('sitemap.xml');
  const locs = (xml.match(/<loc>([^<]+)<\/loc>/g) || []).map(x => x.replace(/<\/?loc>/g, ''));
  locs.forEach(u => {
    if (u.indexOf(SITE.base) !== 0) return E('sitemap.xml に外のURL: ' + u);
    if (!fs.existsSync(path.join(ROOT, u.slice(SITE.base.length), 'index.html'))) E('sitemap.xml のページがない: ' + u);
  });
  [''].concat(generated, ['cost/']).forEach(p => { if (locs.indexOf(SITE.base + p) < 0) E('sitemap.xml に入っていない: ' + p); });
})();

warns.forEach(w => console.log('注意  ' + w));
if (errs.length) { errs.forEach(e => console.log('NG    ' + e)); console.log('\n' + errs.length + ' 件の問題があります'); process.exit(1); }
console.log('OK：' + pages.length + ' ページ、リンク・構造化データ・金額・sitemap を確認しました（注意 ' + warns.length + ' 件）');
