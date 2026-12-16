/* 比較記事：買いすぎた荷物を持ち帰る5つの方法（預け荷物の追加・郵便局・クーリエ・発送代行）
   料金だけでなく「誰がどこまで運ぶか」も比べる（2026-12-16 梶さんの方針：
   預け荷物は空港まで運ぶ手間・到着後に持ち帰る手間がある。Omakase Ship は手ぶらで旅行を楽しめるのが売り）。
   料金の事実（重い荷物は預け荷物のほうが安い）は消さずに、運ぶ手間と並べて書く。
   航空会社の料金（確認 2026-12-16・ANA 公式「超過手荷物料金」）：個数超過1個は、通貨ごとに別々に決まっている。
     エリアをまたぐ区間（日本〜北米・ヨーロッパ）＝ 20,000円／200米ドル／200カナダドル／150ユーロ
     同じエリア内（日本〜アジア・オセアニア）  ＝ 10,000円／100米ドル
   どの通貨になるかは「支払う空港の場所」で決まる。日本の空港で払えば円（＝2万円）。
   ★「2万円＝200ドル」と書かない（為替で大きくずれる。2026-12 は1ドル161円で、200ドルは約3.2万円）。
   JAL も同じ水準（米国発は200米ドルと公式ページにある）。変わったらここを直す。 */
module.exports = {
  path: 'guides/get-shopping-home-from-japan/',
  make: h => { check(h); return page(h); }
};

/* 預け荷物の追加1個の料金（日本の空港で払う場合・日本〜北米／ヨーロッパ・ANA。JAL も同じ水準）。文章にも同じ数字を書いているので、変わったら両方直す。 */
const BAG = 20000;
/* 文章で言い切っていることが、今の料金（rates.js）でも正しいか。崩れていたら作成を止める（文章を見直す合図）。 */
function check(h) {
  const need = (ok, msg) => { if (!ok) throw new Error('compare.js の文章の前提が今の料金と合わない: ' + msg); };
  const s5 = h.num.ship('US', 5000), t5 = h.num.total('US', 5000);
  need(s5 <= BAG * 1.05, '「5kg までは送料が預け荷物と同じくらいか安い」（米国 5kg の送料 ' + s5 + '円）');
  need(Math.max(BAG, s5, t5) - Math.min(BAG, s5, t5) <= 2500, '「5kg では3つの値段の差が約2,000円以内」');
  need(h.num.total('US', 1000) <= BAG / 2, '「1kg は預け荷物よりずっと安い」');
  need(h.num.ship('US', 15000) >= BAG * 1.5, '「15kg は預け荷物のほうがずっと安い」');
  need(h.num.ship('GB', 5000) <= BAG * 1.05, '「ヨーロッパも 5kg までは送料が預け荷物と同じくらいか安い」');
}
function page(h) {
  return {
    type: 'article',
    title: 'Bought Too Much in Japan? 5 Ways to Get It Home, Compared (2026)',
    description: 'Extra checked bag, post office, courier or a drop-off shipping service: what each costs from Tokyo in 2026, how much of the carrying is left to you, and when each one makes sense.',
    h1: 'Bought too much in Japan? Five ways to get it home, compared',
    crumb: 'Five ways to get it home',
    blurb: 'Extra bag, post office, courier or drop-off service: the price, and who carries it.',
    answer: `Compare two things: what you pay and what you carry. An extra checked bag is usually the cheapest way to move a heavy, sturdy haul, but the bag is yours to move at every step: from the shops to your hotel, to the airport, off the baggage carousel and home. Shipping ends the carrying on the day you hand the box over, and the box is delivered to your address. To North America or Europe, up to about 5 kg the postage is about the same as an extra bag or less. Above that, shipping costs more, and what you are buying is the rest of your trip with your hands free.`,
    body: `
<h2>The five options at a glance</h2>
<div class="tw stack"><table>
<thead><tr><th>Option</th><th>Typical cost</th><th>What you carry</th><th>Works best for</th></tr></thead>
<tbody>
<tr><td class="k">1. Fit it in your bags</td><td>Free, or the price of a cheap suitcase</td><td>Everything, from the shops to your front door</td><td>Small things, expensive things, anything you want a tax refund on</td></tr>
<tr><td class="k">2. Extra checked bag</td><td>¥20,000 per bag on ANA when you check in in Japan for North America or Europe, ¥10,000 within Asia or to Oceania. JAL is at the same level</td><td>One more bag: to your hotel, to the airport, off the carousel and home</td><td>A heavy, sturdy haul, when price matters more than carrying</td></tr>
<tr><td class="k">3. Post office, do it yourself</td><td>Postage only. A 2 kg box to the US: ${h.ap(4, 2000)} as a small packet, ${h.ems(4, 2000)} by EMS</td><td>The box as far as a post office, after you have packed it and made the customs label online</td><td>One or two small items, if you have a spare half-day</td></tr>
<tr><td class="k">4. Courier counter</td><td>Usually more than EMS for a small box at walk-in rates</td><td>The packed box as far as the courier's counter</td><td>Urgent or high-value parcels</td></tr>
<tr><td class="k">5. Drop-off shipping service</td><td>Postage at cost plus ${h.fee} per box with us. 1 kg of shopping to the US: ${h.total('US', 1000)} in total</td><td>Your shopping bags as far as our drop-off point near Akihabara. Nothing after that</td><td>Boxed figures and kits, shopping from several stores, anyone who wants the rest of the trip hands-free</td></tr>
</tbody></table></div>
<p class="cap">Checked ${h.site.updatedText}. Airline fees are set per airline and route, so look at your own ticket. Postage is Japan Post's published rate.</p>

<h2>Price is half of it. The other half is who carries it</h2>
<p>A baggage fee and a postage rate are easy to compare. The carrying is not on either price list, so here it is.</p>
<div class="box">
<p><strong>With an extra checked bag, you carry it:</strong></p>
<ol>
<li>From the shops back to your hotel.</li>
<li>To your next hotel, if your trip goes on to another city.</li>
<li>To the airport, on the train or the bus, along with your suitcase.</li>
<li>Through the check-in line.</li>
<li>Off the baggage carousel when you land. If you connect to another flight inside the United States, you collect it at your first US airport and check it in again.</li>
<li>From the airport to your front door.</li>
</ol>
</div>
<div class="box">
<p><strong>With Omakase Ship, you carry it once:</strong></p>
<ol>
<li>From the shops to our drop-off point, a few minutes on foot from Suehirocho and Akihabara stations.</li>
</ol>
<p>After that your hands are free. We pack the box, post it on the date you choose, and it is delivered to your address.</p>
</div>

<h2>1. Make it fit in the bags you already have</h2>
<p>Weigh your suitcase before you decide anything. Many full-service economy tickets out of Japan include one or two checked bags of 23 kg each, so check what your ticket allows. A cheap luggage scale from an electronics store pays for itself here.</p>
<p>Carrying has two money advantages that shipping does not:</p>
<ul>
<li><strong>Tax refund.</strong> Japan refunds consumption tax for goods you carry out of the country yourself. Things you mail home do not qualify. See <a href="${h.link('guides/japan-tax-free-refund-shipping/')}">how the refund works with shipping</a>.</li>
<li><strong>US duty.</strong> If you live in the United States, your US$800 personal exemption covers what travels with you. A parcel you mail is charged duty from the first dollar. See <a href="${h.link('guides/ship-from-japan-to-usa-customs-duty/')}">shipping to the USA</a>.</li>
</ul>
<p>The limit is volume. A boxed figure is mostly air, so a suitcase fills up long before it reaches 23 kg.</p>
<p>If the problem is carrying rather than space, ask your hotel front desk about luggage delivery to the airport. You send the suitcase ahead a day or two before your flight and pick it up at the terminal.</p>

<h2>2. Pay your airline for an extra checked bag</h2>
<p>ANA charges ¥20,000 for an extra checked bag when you pay at a Japanese airport for a flight to North America or Europe, and ¥10,000 for a flight within Asia or to Oceania. JAL's fees are at the same level. The fee is set separately in each currency, and the same bag is US$200 when it is paid for in the United States, so on the way home from Japan it is the yen price that applies.</p>
<p>Other airlines set their own fees and low-cost carriers price by weight. Check the baggage page for your booking, and buy the extra bag online before you get to the airport if your airline offers that.</p>
<p><strong>Where it wins:</strong> on price, for heavy things. Mailing 15 kg of shopping to the US by EMS costs ${h.ship('US', 15000)} in postage. The same 15 kg as an extra bag is ¥20,000.</p>
<p><strong>What the fee does not cover:</strong></p>
<ul>
<li><strong>Something to put it in.</strong> You need a bag or a box that survives the hold. Retail boxes in a soft bag are easily crushed.</li>
<li><strong>The ride to the airport.</strong> One more bag on the train, with your suitcase in the other hand.</li>
<li><strong>The days in between.</strong> If your trip goes on to Kyoto or Osaka, the extra bag comes with you.</li>
<li><strong>The other end.</strong> The carousel, customs, and the trip home from the airport.</li>
</ul>

<h2>3. Mail it yourself at a post office</h2>
<p>This is the cheapest way to ship, because you pay postage and nothing else. What it costs by weight, for the box as it sits on the counter scale:</p>
<div class="tw wide"><table>
<thead><tr><th>Packed parcel</th><th class="n">USA</th><th class="n">UK, Canada, Australia, Europe</th><th class="n">Hong Kong, Singapore, Southeast Asia</th><th class="n">Taiwan, South Korea, China</th></tr></thead>
<tbody>
<tr><td class="k">1 kg, small packet</td><td class="n">${h.ap(4, 1000)}</td><td class="n">${h.ap(3, 1000)}</td><td class="n">${h.ap(2, 1000)}</td><td class="n">${h.ap(1, 1000)}</td></tr>
<tr><td class="k">2 kg, small packet</td><td class="n">${h.ap(4, 2000)}</td><td class="n">${h.ap(3, 2000)}</td><td class="n">${h.ap(2, 2000)}</td><td class="n">${h.ap(1, 2000)}</td></tr>
<tr><td class="k">2 kg, EMS</td><td class="n">${h.ems(4, 2000)}</td><td class="n">${h.ems(3, 2000)}</td><td class="n">${h.ems(2, 2000)}</td><td class="n">${h.ems(1, 2000)}</td></tr>
<tr><td class="k">5 kg, EMS</td><td class="n">${h.ems(4, 5000)}</td><td class="n">${h.ems(3, 5000)}</td><td class="n">${h.ems(2, 5000)}</td><td class="n">${h.ems(1, 5000)}</td></tr>
<tr><td class="k">10 kg, EMS</td><td class="n">${h.ems(4, 10000)}</td><td class="n">${h.ems(3, 10000)}</td><td class="n">${h.ems(2, 10000)}</td><td class="n">${h.ems(1, 10000)}</td></tr>
</tbody></table></div>
<p class="cap">Japan Post rates. A small packet (International Air Packet) is for boxes up to 2 kg and ${h.small.sum3} cm in length plus width plus height. Anything bigger goes by EMS.</p>
<p>What the price does not show is the work. You need a box and padding, a customs label made on Japan Post's website (handwritten labels have not been accepted for goods since March 2024), and for a parcel to the United States you also have to prepay the import duty in an app and print the label before you go. The full walkthrough is in <a href="${h.link('guides/mail-parcel-from-japan-post-office/')}">how to mail a parcel from a Japanese post office</a>.</p>

<h2>4. Use a courier counter</h2>
<p>International couriers such as DHL and FedEx take parcels from individuals at their Tokyo counters. They are fast and track every step. For a small box at walk-in rates they usually cost more than EMS, so get a quote on the courier's own site before you carry a box across town. The rules on batteries and flammable items apply to couriers too.</p>

<h2>5. Hand it to a drop-off shipping service and travel hands-free</h2>
<p>This is what we do at Omakase Ship. You book a time, bring your shopping to our drop-off point near Akihabara, and leave it with us. We pack everything into one box, make the customs label in your name, and post it by Japan Post on the date you choose.</p>
<p>What the fee buys is the rest of your trip without the box:</p>
<ul>
<li><strong>Hands free from the same day.</strong> No extra bag in your hotel room, on the train to your next city, or on the way to the airport.</li>
<li><strong>Nothing extra at the airport.</strong> No third bag to check in, wait for at the carousel, or get home from the terminal. The box is delivered to your address.</li>
<li><strong>Packed for the post.</strong> Retail boxes go into one sturdy carton with padding, the same way we pack the parcels we send overseas every day.</li>
<li><strong>Timed to your return.</strong> We hold the box free for ${h.freeDays} days, then for ${h.perDay} a day, and post it when you say, so it arrives after you are home.</li>
<li><strong>Space back in your suitcase.</strong> What you hand over no longer has to fit.</li>
</ul>
<p><strong>What it costs:</strong> the same Japan Post postage you would pay at the counter, with no markup, plus a ${h.fee} service fee per box. The fee covers the box, padding, packing and the customs label. With everything included, 1 kg of shopping to the US is ${h.total('US', 1000)} and 5 kg is ${h.total('US', 5000)}. To the UK, Canada or Australia, 5 kg is ${h.total('GB', 5000)}. To Singapore or Hong Kong, ${h.total('SG', 5000)}. To Taiwan or South Korea, ${h.total('TW', 5000)}. Drop-off is by appointment, ${h.site.hours}.</p>
<p><strong>When another option fits better:</strong> if price is the one thing that matters and the haul is heavy and sturdy, an extra checked bag costs less. If you have one small item and a spare half-day, the post office saves you the ${h.fee}. We do not collect from hotels. You bring it to us.</p>

<h2>The same shopping, three ways</h2>
<p>Take 5 kg of boxed figures going from Tokyo to Los Angeles. Once boxed and padded it weighs about ${h.packedKg(5000)}.</p>
<div class="tw stack"><table>
<thead><tr><th>Way home</th><th class="n">Cost</th><th>What you carry</th></tr></thead>
<tbody>
<tr><td class="k">Extra checked bag</td><td class="n">¥20,000</td><td>The boxes, from the shops to your front door. They ride in the hold.</td></tr>
<tr><td class="k">Post office yourself</td><td class="n">${h.ship('US', 5000)}</td><td>The boxes to a post office, after packing them and making the label. A carton and padding are extra.</td></tr>
<tr><td class="k">Omakase Ship</td><td class="n">${h.total('US', 5000)}</td><td>Your shopping bags to our drop-off point. Nothing after that. The price is the same postage plus ${h.fee}.</td></tr>
</tbody></table></div>
<p>At 5 kg the three prices are within about ¥2,000 of each other, so the real difference is the carrying. For a US address, add import duty to the two mailed options. A bag you carry is covered by your personal exemption, up to its limit.</p>
<p>Change the weight and the prices move apart. For 1 kg (two prize figures), posting it yourself costs ${h.ship('US', 1000)} and with us ${h.total('US', 1000)}, far below the price of an extra bag. For 15 kg, the bag at ¥20,000 costs much less than ${h.ship('US', 15000)} of EMS postage, and at that weight shipping is a choice to pay for a hands-free trip.</p>
<p>As a rule of thumb: up to about 5 kg, or anything fragile, ship it. The price is close to a bag's and you stop carrying it that day. For a heavier, sturdy haul a bag costs less, and shipping is worth it if you would rather spend the rest of your trip with your hands free.</p>
`,
    related: ['guides/ship-anime-figures-from-japan/', 'guides/mail-parcel-from-japan-post-office/', 'guides/ship-from-japan-to-usa-customs-duty/', 'guides/japan-tax-free-refund-shipping/'],
    sources: [
      { t: 'ANA: excess baggage charges on international flights, by currency and place of payment', u: 'https://www.ana.co.jp/en/jp/guide/boarding-procedures/baggage/international/baggage-over/' },
      { t: 'Japan Airlines: optional services and fees on flights to and from the U.S.', u: 'https://www.jal.co.jp/ar/en/fees/' },
      { t: 'Port of Seattle: international connections (claiming and rechecking bags at the first U.S. airport)', u: 'https://www.portseattle.org/page/international-connections' },
      { t: 'Japan Post: EMS rates (in Japanese)', u: 'https://www.post.japanpost.jp/send/oversea/charge/list-ems/all.html' },
      { t: 'Japan Post: handwritten labels no longer accepted for goods (Electronic Advance Data)', u: 'https://post.japanpost.jp/int/ead/index_en.html' }
    ]
  };
}
