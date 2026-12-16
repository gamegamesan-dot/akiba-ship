/* ページの並び順（ガイドの一覧・LP のリンク・sitemap.xml はこの順になる） */
module.exports = [
  require('./guides-index.js'),
  require('./compare.js'),
  require('./figures.js'),
  require('./usa-duty.js'),
  require('./cannot-ship.js'),
  require('./post-office.js'),
  require('./tax-free.js'),
  require('./faq.js'),
  require('./about.js')
];
