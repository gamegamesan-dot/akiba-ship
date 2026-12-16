/* 免税（2026-11-01 からのリファンド方式）と発送の関係
   出典：観光庁「リファンド方式」のページ、JNTO のお知らせ（確認 2026-12-16）。
   当社は税務の助言はしない（LP のフッターと同じ立場）。 */
module.exports = {
  path: 'guides/japan-tax-free-refund-shipping/',
  make: h => ({
    type: 'article',
    title: 'Japan Tax-Free Refund 2026: Do You Lose It If You Ship Home?',
    description: "Under Japan's refund system you get the consumption tax back for goods you carry out of the country yourself. Anything you mail home does not qualify. How to split your shopping so you lose as little as possible.",
    h1: "Japan's tax-free refund and shipping: what you lose if you mail it home",
    crumb: 'Tax refund and shipping',
    blurb: 'Mailed items get no tax refund. How to split what you carry and what you ship.',
    answer: `There is no tax refund on what you ship. Since November 1, 2026 you pay the tax-inclusive price in the shop and get the consumption tax (10% on most goods) back after customs confirms, as you leave Japan, that you are carrying the goods with you. A parcel you mailed home is not with you at the airport, so those items do not qualify. Carry the small, expensive things and ship the bulky, cheaper ones.`,
    body: `
<h2>How the refund works now</h2>
<ul>
<li>At a tax-free shop you pay the <strong>full price including tax</strong>. The shop registers the purchase as tax-free.</li>
<li>The purchase has to total <strong>¥5,000 or more before tax</strong>, per day, at the same store.</li>
<li>You have to leave Japan <strong>within 90 days</strong> of buying.</li>
<li>When you leave, you scan your passport at a tax-free terminal <strong>with all the goods in your possession</strong>. A green result finishes it. A red result means customs checks the goods.</li>
<li>The check has to be done before you board. The refund follows it.</li>
<li>Eligible goods are limited to what you personally carry out of Japan.</li>
</ul>

<h2>The rule that catches people: one missing item voids the receipt</h2>
<p>The check is per receipt. If even one item from a receipt is not with you at departure, none of the goods on that receipt qualify.</p>
<p>So decide before you pay. If you already know you will ship something, ask the shop to ring it up separately as an ordinary sale, and keep it off the tax-free receipt for the things you will carry.</p>

<h2>Why a mailed parcel does not count</h2>
<p>Goods sent home by international parcel have been outside the tax-free scheme since April 1, 2025, and under the refund system the test is simply whether the goods leave with you. A posting receipt does not replace them.</p>

<h2>Carry or ship: a quick guide</h2>
<div class="tw"><table>
<thead><tr><th>Carry it</th><th>Ship it</th></tr></thead>
<tbody>
<tr><td>Small and expensive: watches, cameras, games, trading cards</td><td>Big for its price: scale figures, model kits, plush</td></tr>
<tr><td>Everything on a tax-free receipt</td><td>Things bought as ordinary sales, and arcade prizes</td></tr>
<tr><td>Batteries, power banks, perfume</td><td>Sturdy boxed goods with no batteries</td></tr>
</tbody></table></div>

<h2>Does it still make sense to ship?</h2>
<p>Run the numbers on one item. A figure with a ¥30,000 price tag includes ¥2,727 of tax. That is the most you could get back by carrying it. Shipping the same figure to the US with us costs about ${h.total('US', 1500)} if it weighs 1.5 kg, before US import duty.</p>
<p>Nobody ships to save money on a single figure. You ship because it will not fit in the suitcase, because you have six more of them, or because you are spending another week on the road. The refund you give up on those boxes is part of the price of not carrying them.</p>

<div class="warn">
<p>We pack and ship. We are not tax advisers, and the rules here are summarized from the Japan Tourism Agency. For anything unusual, check the official page below or ask at the shop's tax-free counter.</p>
</div>
`,
    related: ['guides/get-shopping-home-from-japan/', 'guides/ship-anime-figures-from-japan/', 'guides/ship-from-japan-to-usa-customs-duty/', 'faq/'],
    sources: [
      { t: 'Japan Tourism Agency: What is the Refund Method?', u: 'https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html' },
      { t: 'Japan National Tourism Organization: changes are coming to tax-free shopping in Japan', u: 'https://www.japan.travel/en/ca/news/changes-are-coming-to-tax-free-shopping-in-japan/' }
    ]
  })
};
