/* ============================================================
   Omakase Ship — ガイド・FAQ・運営者ページの共通の設定
   ここを変えたら `node tools/aio/build.js` で作り直す。
   料金は rates.js、駅からの時間・フッターの文・予約フォームのURLは
   LP（index.html）から読むので、ここには持たない。
   ============================================================ */
module.exports = {
  base: 'https://gamegamesan-dot.github.io/akiba-ship/',   // 公開URL（末尾は /）
  brand: 'Omakase Ship',
  legal: 'Ocean Trading Co., Ltd.',
  licence: '305511207538',                                  // 古物商許可（東京都公安委員会）
  email: 'gamegamesan@gmail.com',
  x: 'https://x.com/Omakase_ship',

  // ページに出す日付。内容（制度・料金）を見直した日に合わせて変える。
  publishedISO: '2026-12-16',
  updatedISO: '2026-12-20',
  lpUpdatedISO: '2026-12-24',                               // LP（index.html）だけを直した日（sitemap.xml に出す）
  updatedText: 'December 2026',

  // 受付時間（LP の s1b と同じ文字。check.js が LP と合っているか確かめる）
  hours: '9:00–12:00 and 13:00–21:00'
};
