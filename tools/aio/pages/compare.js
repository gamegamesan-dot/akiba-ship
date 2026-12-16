/* 比較記事：買いすぎた荷物を持ち帰る5つの方法（預け荷物の追加・郵便局・クーリエ・発送代行）
   航空会社の料金は JAL・ANA の公式ページ（確認 2026-12-16）。変わったらここを直す。 */
module.exports = {
  path: 'guides/get-shopping-home-from-japan/',
  make: h => ({
    type: 'article',
    title: 'Bought Too Much in Japan? 5 Ways to Get It Home, Compared (2026)',
    description: 'Extra checked bag, post office, courier or a drop-off shipping service: what each costs from Tokyo in 2026, what you have to do yourself, and when each one makes sense.',
    h1: 'Bought too much in Japan? Five ways to get it home, compared',
    crumb: 'Five ways to get it home',
    blurb: 'Extra bag, post office, courier or drop-off service, with real prices.',
    answer: `If your shopping is heavy and sturdy, paying your airline for an extra checked bag is usually the cheapest way home. If it is boxed, fragile or awkward to carry (figures, model kits, retro games), or you still have days of travel ahead, mailing it makes more sense. Posting it yourself costs the least. A drop-off service like ours costs ${h.fee} more per box and takes the packing and the customs forms off your hands.`,
    body: `
<h2>The five options at a glance</h2>
<div class="tw stack"><table>
<thead><tr><th>Option</th><th>Typical cost</th><th>What you do yourself</th><th>Works best for</th></tr></thead>
<tbody>
<tr><td class="k">1. Fit it in your bags</td><td>Free, or the price of a cheap suitcase</td><td>Repack and carry everything</td><td>Small things, expensive things, anything you want a tax refund on</td></tr>
<tr><td class="k">2. Extra checked bag</td><td>About ¥20,000 (US$200) per bag on JAL or ANA between Japan and North America. Less on routes within Asia</td><td>Carry it to the airport and check it in</td><td>10 kg or more of sturdy items</td></tr>
<tr><td class="k">3. Post office, do it yourself</td><td>Postage only. A 2 kg box to the US: ${h.ap(4, 2000)} as a small packet, ${h.ems(4, 2000)} by EMS</td><td>Find a box, pack it, make the customs label online, queue at the counter</td><td>One or two small items, if you have a spare half-day</td></tr>
<tr><td class="k">4. Courier counter</td><td>Usually more than EMS for a small box at walk-in rates</td><td>Pack it, get a quote, drop it off</td><td>Urgent or high-value parcels</td></tr>
<tr><td class="k">5. Drop-off shipping service</td><td>Postage at cost plus ${h.fee} per box with us. 1 kg of shopping to the US: ${h.total('US', 1000)} in total</td><td>Book a time and hand over your bags</td><td>Boxed figures and kits, shopping from several stores, anyone still traveling</td></tr>
</tbody></table></div>
<p class="cap">Checked ${h.site.updatedText}. Airline fees are set per airline and route, so look at your own ticket. Postage is Japan Post's published rate.</p>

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
<p>On JAL and ANA an extra checked bag between Japan and North America costs about ¥20,000 or US$200. Routes within Asia cost less. Low-cost carriers price by weight, so check the baggage page for your booking, and buy the extra bag online before you get to the airport if your airline offers that.</p>
<p><strong>When it wins:</strong> heavy things. Mailing 15 kg of shopping to the US by EMS costs ${h.ship('US', 15000)} in postage. The same 15 kg as an extra bag is about ¥20,000.</p>
<p><strong>When it loses:</strong> fragile retail boxes in a soft bag, a trip that continues after Tokyo, or a station with stairs between you and the airport train. You carry everything yourself the whole way.</p>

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

<h2>5. Hand it to a drop-off shipping service</h2>
<p>This is what we do at Omakase Ship. You book a time, bring your shopping to our drop-off point near Akihabara, and leave it with us. We pack everything into one box, make the customs label in your name, and post it by Japan Post on the date you choose.</p>
<ul>
<li><strong>Cost:</strong> the same Japan Post postage you would pay at the counter, with no markup, plus a ${h.fee} service fee per box. The fee covers the box, padding, packing and the customs label.</li>
<li><strong>Examples, everything included:</strong> 1 kg of shopping to the US is ${h.total('US', 1000)}, 5 kg is ${h.total('US', 5000)}. To the UK, Canada or Australia, 5 kg is ${h.total('GB', 5000)}. To Singapore or Hong Kong, ${h.total('SG', 5000)}. To Taiwan or South Korea, ${h.total('TW', 5000)}.</li>
<li><strong>Holding:</strong> free for ${h.freeDays} days, then ${h.perDay} per day, so you can drop off early in your trip and have it arrive after you are home.</li>
<li><strong>Hours:</strong> by appointment, ${h.site.hours}.</li>
</ul>
<p><strong>When it is not the right choice:</strong> a heavy, sturdy haul (an extra bag is cheaper), one small item when you have time to spare (do it yourself and save the ${h.fee}), or anything that has to leave today without a booking. We also do not collect from hotels. You bring it to us.</p>

<h2>The same shopping, three ways</h2>
<p>Take 5 kg of boxed figures going from Tokyo to Los Angeles. Once boxed and padded it weighs about ${h.packedKg(5000)}.</p>
<div class="tw stack"><table>
<thead><tr><th>Way home</th><th class="n">Cost</th><th>What it involves</th></tr></thead>
<tbody>
<tr><td class="k">Extra checked bag</td><td class="n">about ¥20,000</td><td>You carry it. Boxes ride in the hold.</td></tr>
<tr><td class="k">Post office yourself</td><td class="n">${h.ship('US', 5000)}</td><td>Plus a box and padding, the online label, US duty prepaid in an app.</td></tr>
<tr><td class="k">Omakase Ship</td><td class="n">${h.total('US', 5000)}</td><td>Same postage plus ${h.fee}. US duty is prepaid through us.</td></tr>
</tbody></table></div>
<p>Change the weight and the answer changes. For 1 kg (two prize figures), there is no bag to compare with: posting it yourself costs ${h.ship('US', 1000)} and with us ${h.total('US', 1000)}. For 15 kg, the bag at about ¥20,000 beats ${h.ship('US', 15000)} of EMS postage by a wide margin.</p>
<p>As a rule of thumb: up to about 5 kg, or anything fragile, ship it. Over 10 kg of sturdy things, check a bag.</p>
`,
    related: ['guides/ship-anime-figures-from-japan/', 'guides/mail-parcel-from-japan-post-office/', 'guides/ship-from-japan-to-usa-customs-duty/', 'guides/japan-tax-free-refund-shipping/'],
    sources: [
      { t: 'Japan Airlines: optional services and fees on flights to and from the U.S.', u: 'https://www.jal.co.jp/ar/en/fees/' },
      { t: 'ANA: excess baggage charges (international flights)', u: 'https://www.ana.co.jp/en/jp/guide/boarding-procedures/baggage/international/baggage-over/' },
      { t: 'Japan Post: EMS rates (in Japanese)', u: 'https://www.post.japanpost.jp/send/oversea/charge/list-ems/all.html' },
      { t: 'Japan Post: handwritten labels no longer accepted for goods (Electronic Advance Data)', u: 'https://post.japanpost.jp/int/ead/index_en.html' }
    ]
  })
};
