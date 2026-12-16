/* 米国あて：関税の前払い（Zonos／SafePackage）
   出典：日本郵便のお知らせ（2026-04-13、07-14、10-14、10-23）、Zonos の日本郵便向けページ、CBP。
   制度が変わったら、ここの日付と表を直し、site.js の更新日も変える。
   関税の目安（率・手数料）は rates.js の usDuty から出す。 */
module.exports = {
  path: 'guides/ship-from-japan-to-usa-customs-duty/',
  make: h => ({
    type: 'article',
    title: 'Shipping from Japan to the USA in 2026: Prepaid Duty Explained',
    description: 'Since October 15, 2026 every parcel of goods worth up to US$2,500 mailed from Japan to the United States needs an advance customs declaration and prepaid duty. What that means for travelers, what it costs, and how to do it.',
    h1: 'Shipping from Japan to the USA in 2026: duty is prepaid before you mail',
    crumb: 'Shipping to the USA',
    blurb: 'The prepaid-duty rule for US-bound parcels, what it costs and how to do it.',
    answer: `You can still mail your shopping from Japan to the United States, but not the way it used to work. A parcel of goods worth US$2,500 or less has to be declared to US Customs in advance, and its duty paid, before a Japanese post office will accept it. You do that in an app from Zonos or SafePackage, the two providers Japan Post recommends, or you have a service like ours do it. For figures, games and controllers we usually see duty of about ${h.duty.rate} of what you paid, plus a processing fee of roughly ${h.duty.fee} per parcel.`,
    body: `
<h2>What changed, in order</h2>
<ul>
<li><strong>August 2025.</strong> The United States ended duty-free entry for low-value imports (the old US$800 "de minimis" rule). Japan Post stopped accepting most parcels of goods for the US from August 27, 2025.</li>
<li><strong>April 14, 2026.</strong> Japan Post started accepting them again at designated post offices, on the condition that the sender prepays the duty through an approved app.</li>
<li><strong>July 24, 2026.</strong> The prepayment rule was widened from parcels worth up to US$800 to parcels worth up to US$2,500.</li>
<li><strong>October 15, 2026.</strong> Advance declaration became required for all goods worth up to US$2,500, and nearly every post office that handles international mail accepts US-bound parcels again.</li>
</ul>

<h2>The rule as it stands</h2>
<div class="tw"><table>
<thead><tr><th>What is in the parcel</th><th>Advance declaration and prepaid duty</th></tr></thead>
<tbody>
<tr><td class="k">Letters and postcards</td><td>Not needed</td></tr>
<tr><td class="k">A gift worth US$100 or less, sent by one private person to another</td><td>Optional until January 19, 2027, though Japan Post recommends it</td></tr>
<tr><td class="k">Any other goods worth up to US$2,500</td><td><strong>Required.</strong> The label carries "DDP" and a 13-digit declaration number</td></tr>
<tr><td class="k">Goods worth more than US$2,500</td><td>Not done in the app. US Customs collects the duty from the recipient when the parcel arrives</td></tr>
</tbody></table></div>
<p class="cap">From Japan Post's notices of October 14 and October 23, 2026. Your own shopping falls in the third row.</p>
<p>The gift line is for a present one private person sends to another. Shopping that you mail to your own address is declared as goods.</p>

<h2>How much is the duty?</h2>
<p>It depends on what the item is and where it was made, not on where you bought it. The app works out the amount when you enter each item.</p>
<ul>
<li><strong>What we usually see:</strong> for figures, games and controllers, about ${h.duty.rate} of the item value. Items worth ${h.duty.exv} come to about ${h.duty.ex} in duty. Bags, clothing and some other categories can be much higher.</li>
<li><strong>Processing fee:</strong> the provider charges a fee on every parcel, roughly ${h.duty.fee} in our experience, even when no duty is due. One box is cheaper than three.</li>
<li><strong>No refunds after shipping.</strong> Once the parcel has left Japan, the duty and fee are not refunded.</li>
<li><strong>Nothing more on delivery.</strong> Zonos says duty paid through its app is guaranteed, so the recipient is not asked for more when the parcel arrives.</li>
</ul>
<p>The duty is separate from postage. It depends on the declared value, so it is the same whether the box goes as a small packet or by EMS.</p>

<h2>If you live in the US: carry the expensive things</h2>
<p>Returning US residents have a personal exemption, usually US$800, for goods they bring back with them. It applies to what is in your luggage when you land. Items sent separately are not covered by it, and a mailed parcel is charged duty from the first dollar.</p>
<p>So carry the small, expensive things and mail the bulky, cheaper ones. Japan's tax refund works the same way: it is for goods you carry out yourself (<a href="${h.link('guides/japan-tax-free-refund-shipping/')}">details</a>).</p>

<h2>Doing it yourself, step by step</h2>
<ol>
<li><strong>Install the Zonos app</strong> and create an account. The app is free. You pay a fee per shipment.</li>
<li><strong>Choose Japan Post and photograph your items.</strong> The app suggests a description, value and country of origin for each one. Check and correct them.</li>
<li><strong>Pay the duty</strong> in yen, in the app.</li>
<li><strong>Create the shipping label in the same app and print it</strong> within 5 days of paying. A label made on Japan Post's own website is not linked to your declaration, so it has to come from the app.</li>
<li><strong>Take the packed box to a post office and pay the postage.</strong> Arrive with the label already printed. Counter staff cannot help with the app.</li>
</ol>
<p>Each box needs its own declaration and its own payment. For the rest of the post office routine, see <a href="${h.link('guides/mail-parcel-from-japan-post-office/')}">how to mail a parcel from a Japanese post office</a>.</p>

<h2>What we do for you</h2>
<p>Tell us what is in the box and what you paid for each item. We enter it, prepay the duty through Zonos, make the label and post the parcel. You hear the exact duty amount at drop-off, before anything is sent. Parcels worth more than US$2,500 are not prepaid. US Customs bills the recipient when the parcel arrives.</p>
`,
    related: ['guides/get-shopping-home-from-japan/', 'guides/mail-parcel-from-japan-post-office/', 'guides/ship-anime-figures-from-japan/', 'guides/japan-tax-free-refund-shipping/'],
    sources: [
      { t: 'Japan Post: Expansion of acceptance points for mail items destined for the United States (October 23, 2026)', u: 'https://www.post.japanpost.jp/service/send/oversea/information/2026/1023_01_en.html' },
      { t: 'Japan Post: notice of October 14, 2026 on mail to the United States', u: 'https://www.post.japanpost.jp/service/send/oversea/information/2026/1014_01_en.html' },
      { t: 'Japan Post: Resumption of acceptance of mail to the United States (April 13, 2026, updated through July 24, 2026)', u: 'https://www.post.japanpost.jp/int/information/2026/0413_01_en.html' },
      { t: 'Zonos: Japan Post and Zonos', u: 'https://zonos.com/japan-post' },
      { t: 'U.S. Customs and Border Protection: what to expect when you return', u: 'https://www.cbp.gov/travel/us-citizens/know-before-you-go/what-expect-when-you-return' }
    ]
  })
};
