/* フィギュアを海外へ送る：重さの目安・梱包・大きさの上限・料金・税関の書き方
   重さの目安は、当社が毎日発送している箱の実測の幅（cost/ の ref() と同じ感覚）。 */
module.exports = {
  path: 'guides/ship-anime-figures-from-japan/',
  make: h => {
    const m = cm => (cm / 100) + ' m';
    const base = h.emsLimit(null), us = h.emsLimit('US'), au = h.emsLimit('AU');
    return {
      type: 'article',
      title: 'How to Ship Anime Figures Home from Japan: Packing, Cost, Customs',
      description: 'What a boxed figure weighs, how to pack it so the box arrives undamaged, what Japan Post charges by weight, and what to write on the customs form. From a team that mails figures overseas from Akihabara every day.',
      h1: 'How to ship anime figures home from Japan',
      crumb: 'Shipping anime figures',
      blurb: 'Weights, packing, size limits, prices and the customs form.',
      answer: `A boxed prize figure weighs roughly 300 to 600 g and a 1/7 scale figure 1 to 2 kg. One or two figures usually go as a small packet (up to 2 kg packed), and a bigger haul goes by EMS. Keep each figure in its retail box, wrap the box, and put it in a carton a little larger than the contents. With us, one prize figure to the US costs about ${h.total('US', 500)} with packing included, and 5 kg of figures about ${h.total('US', 5000)}, plus US import duty.`,
      body: `
<h2>Carry it or ship it?</h2>
<p>Ship the things that are big for their price. Carry the things that are small for their price.</p>
<ul>
<li><strong>Carry:</strong> small or expensive pieces, limited items you could not replace, and anything you bought tax-free and want the refund on. Japan refunds the tax for goods you take out yourself, and nothing for goods you mail (<a href="${h.link('guides/japan-tax-free-refund-shipping/')}">details</a>).</li>
<li><strong>Ship:</strong> large window boxes, sets of several figures, model kits, plush. They take up a suitcase long before they weigh much.</li>
</ul>

<h2>What a boxed figure weighs</h2>
<div class="tw"><table>
<thead><tr><th>Type</th><th class="n">In its retail box</th></tr></thead>
<tbody>
<tr><td class="k">Prize figure (crane-game type)</td><td class="n">300–600 g</td></tr>
<tr><td class="k">Nendoroid or small action figure</td><td class="n">300–500 g</td></tr>
<tr><td class="k">1/7 or 1/8 scale figure</td><td class="n">1–2 kg</td></tr>
<tr><td class="k">1/4 scale figure</td><td class="n">3–5 kg or more</td></tr>
<tr><td class="k">Plastic model kit, HG to MG size</td><td class="n">300 g–1 kg</td></tr>
</tbody></table></div>
<p class="cap">Typical weights from the boxes we pack. The outer carton and padding add to this: postage is charged on the packed weight, which is about 1.3 times the contents, or at least 200 g more.</p>

<h2>How to pack a figure so the box survives</h2>
<ol>
<li><strong>Leave the figure in its blister and retail box.</strong> Taking it out to save space is how small parts snap. For most collectors the box is part of the item.</li>
<li><strong>Wrap the retail box in bubble wrap.</strong> Two layers on the window side.</li>
<li><strong>Use an outer carton 3 to 5 cm larger on every side</strong> and fill the gap. Shake the carton. If anything moves, add more padding.</li>
<li><strong>Several figures in one carton:</strong> heaviest at the bottom, windows facing inward, a sheet of cardboard between boxes.</li>
<li><strong>Tape every seam</strong> of the outer carton.</li>
<li><strong>Never put tape or labels on the retail box itself.</strong></li>
</ol>
<p>Post offices sell cartons at the counter. Bubble wrap and tape are easiest to find at a 100-yen shop.</p>

<h2>Size and weight limits at Japan Post</h2>
<ul>
<li><strong>Small packet (International Air Packet):</strong> up to 2 kg packed, and up to ${h.small.sum3} cm when you add length, width and height, with no side over ${h.small.longest} cm. Tracked. About ${h.days(4, 'airPacket')} to the US.</li>
<li><strong>EMS:</strong> up to ${base.maxKg} kg per box, longest side up to ${m(base.len)}, length plus girth up to ${m(base.girth)} (${m(us.girth)} for the United States). A few countries are tighter. Australia, for example, limits the longest side to ${m(au.len)} and the weight to ${au.maxKg} kg. About ${h.days(4, 'ems')} to the US or Europe.</li>
</ul>
<p>A haul that is over the limit for one box is split into two or more boxes. A single item that does not fit those limits, such as a life-size standee, cannot go by post.</p>

<h2>What it costs</h2>
<p>Our total price for the weight of your shopping, including packing, the box and the customs label:</p>
<div class="tw wide"><table>
<thead><tr><th>Your shopping</th><th class="n">USA</th><th class="n">UK, Canada, Australia, Europe</th><th class="n">Hong Kong, Singapore</th><th class="n">Taiwan, South Korea</th></tr></thead>
<tbody>
<tr><td class="k">500 g (one prize figure)</td><td class="n">${h.total('US', 500)}</td><td class="n">${h.total('GB', 500)}</td><td class="n">${h.total('SG', 500)}</td><td class="n">${h.total('TW', 500)}</td></tr>
<tr><td class="k">1 kg (two or three)</td><td class="n">${h.total('US', 1000)}</td><td class="n">${h.total('GB', 1000)}</td><td class="n">${h.total('SG', 1000)}</td><td class="n">${h.total('TW', 1000)}</td></tr>
<tr><td class="k">2 kg (one scale figure)</td><td class="n">${h.total('US', 2000)}</td><td class="n">${h.total('GB', 2000)}</td><td class="n">${h.total('SG', 2000)}</td><td class="n">${h.total('TW', 2000)}</td></tr>
<tr><td class="k">5 kg (a full haul)</td><td class="n">${h.total('US', 5000)}</td><td class="n">${h.total('GB', 5000)}</td><td class="n">${h.total('SG', 5000)}</td><td class="n">${h.total('TW', 5000)}</td></tr>
</tbody></table></div>
<p class="cap">Japan Post postage at cost plus our ${h.fee} service fee. Mailing it yourself costs ${h.fee} less, plus your own box and padding. The price steps up at 2 kg of shopping because the packed box is then too heavy for a small packet and goes by EMS. For other weights and countries use the <a href="${h.link('cost/')}">price calculator</a>.</p>

<h2>The customs form: what to write</h2>
<ul>
<li><strong>Describe each item plainly in English.</strong> "Plastic figure (toy)", the quantity, and what you paid. A vague word like "goods" or "souvenir" is not enough.</li>
<li><strong>Declare what you actually paid,</strong> including for second-hand figures. Under-declared parcels are the ones customs holds.</li>
<li><strong>European Union:</strong> the form also asks for an HS code. Figures and toys are 9503.00.</li>
<li><strong>United States:</strong> import duty has to be prepaid before the parcel is mailed. For figures we usually see about ${h.duty.rate} of the item value, plus a processing fee of roughly ${h.duty.fee} per parcel. See <a href="${h.link('guides/ship-from-japan-to-usa-customs-duty/')}">shipping to the USA</a>.</li>
<li><strong>Everywhere else:</strong> your own customs office may charge duty or VAT when the parcel arrives. That depends on your country and the value.</li>
</ul>

<h2>What gets a figure parcel refused</h2>
<ul>
<li><strong>Spare batteries.</strong> Button cells packed next to a light-up base cannot be mailed. A battery already fitted inside the base is fine.</li>
<li><strong>Solvent paint, plastic cement, thinner and spray cans.</strong> They are flammable and cannot go by air mail. The model kit itself is fine.</li>
<li><strong>Anything over the size limits above.</strong></li>
</ul>
<p>The full list is in <a href="${h.link('guides/what-you-cannot-ship-from-japan/')}">what you can't mail home from Japan</a>.</p>

<h2>You do not have to ship on the day you shop</h2>
<p>If you use us, you can drop off early in your trip and travel the rest of it without the boxes. We hold them free for ${h.freeDays} days, then for ${h.perDay} a day, and post them on the date you pick, so they do not reach your door before you do.</p>
`,
      related: ['guides/get-shopping-home-from-japan/', 'guides/what-you-cannot-ship-from-japan/', 'guides/ship-from-japan-to-usa-customs-duty/', 'guides/japan-tax-free-refund-shipping/'],
      sources: [
        { t: 'Japan Post: EMS rates (in Japanese)', u: 'https://www.post.japanpost.jp/send/oversea/charge/list-ems/all.html' },
        { t: 'Japan Post: EMS size and weight limits by country (in Japanese)', u: 'https://www.post.japanpost.jp/service/send/oversea/list/delivery/ems/size/' },
        { t: 'Japan Post: conditions for sending lithium batteries by international mail (PDF)', u: 'https://www.post.japanpost.jp/int/use/restriction/restriction02_en.pdf' },
        { t: 'Japan Post: Electronic Advance Data and customs labels', u: 'https://post.japanpost.jp/int/ead/index_en.html' }
      ]
    };
  }
};
