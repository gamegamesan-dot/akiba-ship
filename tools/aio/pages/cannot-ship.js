/* 郵便で送れない物（電池・ゲーム機・香水・塗料など）
   出典：日本郵便「国際郵便で送れないもの」「リチウム電池の送付条件」（確認 2026-12-16）。
   サウジアラビアの件は 2026-12 の当社の発送（電池を外して発送）。 */
module.exports = {
  path: 'guides/what-you-cannot-ship-from-japan/',
  make: h => {
    const base = h.emsLimit(null);
    return {
      type: 'article',
      title: "What You Can't Mail Home from Japan: Batteries, Consoles, Perfume",
      description: "Japan Post's rules in plain English: lithium batteries go inside a device or not at all, no power banks, aerosols, perfume or lighters, and some countries accept no batteries by post. Check before you buy.",
      h1: "What you can't mail home from Japan",
      crumb: "What you can't mail",
      blurb: 'Batteries, consoles, perfume, paint and the other things the post refuses.',
      answer: `Nothing flammable, nothing pressurized, and no lithium batteries on their own. A phone, camera or handheld console with its battery fitted inside can go by post to most countries, with at most two batteries in one parcel. Power banks and spare batteries cannot be mailed at all. Take them on the plane in your hand luggage.`,
      body: `
<h2>Quick table</h2>
<div class="tw stack"><table>
<thead><tr><th>Item</th><th>By post?</th><th>Notes</th></tr></thead>
<tbody>
<tr><td class="k">Phone, camera, handheld console, wireless controller with the battery inside</td><td><span class="yes">Yes</span>, to most countries</td><td>Up to 2 batteries (or 4 cells) per parcel. A few countries accept none</td></tr>
<tr><td class="k">Power bank, spare camera battery, any loose lithium battery</td><td><span class="nope">No</span></td><td>Hand luggage on your flight</td></tr>
<tr><td class="k">A battery packed beside its device instead of fitted in it</td><td><span class="nope">No</span></td><td>Fit it in the device, or carry it</td></tr>
<tr><td class="k">Watch, game cartridge or small toy with a button cell fitted</td><td><span class="yes">Yes</span></td><td>Fitted button cells are not treated as dangerous goods</td></tr>
<tr><td class="k">Aerosols and spray cans (spray paint, canned air, hair spray)</td><td><span class="nope">No</span></td><td>Pressurized</td></tr>
<tr><td class="k">Perfume, nail polish, other alcohol-based liquids</td><td><span class="nope">No</span></td><td>Flammable</td></tr>
<tr><td class="k">Solvent-based model paint, plastic cement, thinner</td><td><span class="nope">No</span></td><td>Flammable. The model kit itself is fine</td></tr>
<tr><td class="k">Lighters, matches, gas canisters, fireworks</td><td><span class="nope">No</span></td><td></td></tr>
<tr><td class="k">Sake and other alcoholic drinks</td><td><span class="dep">Conditions apply</span></td><td>Japan Post sets conditions and many countries restrict imports. Ask us before you buy</td></tr>
<tr><td class="k">Food</td><td><span class="dep">Depends on the country</span></td><td>Meat products, fresh fruit and seeds are refused by many countries</td></tr>
<tr><td class="k">Airsoft guns, replica swords, knives</td><td><span class="dep">Check first</span></td><td>Legal to buy in Japan, but many countries restrict importing them</td></tr>
<tr><td class="k">Counterfeit goods</td><td><span class="nope">No</span></td><td></td></tr>
<tr><td class="k">One item bigger than the EMS limits</td><td><span class="nope">No</span></td><td>Longest side ${base.len / 100} m, ${base.maxKg} kg per box</td></tr>
<tr><td class="k">Anything sealed that we cannot inspect</td><td><span class="nope">Not with us</span></td><td>We have to know what we are declaring</td></tr>
</tbody></table></div>
<p class="cap">These are postal and customs rules, not ours. If you are unsure about something, ask before you buy it.</p>

<h2>Lithium batteries: the rule in full</h2>
<p>Batteries cause more confusion than anything else on this list. Japan Post accepts lithium batteries by international mail when all of these are true:</p>
<ul>
<li>The battery is <strong>installed in the device</strong> it powers. Not loose, and not packed alongside.</li>
<li>One parcel holds <strong>at most 2 batteries, or 4 single cells</strong>.</li>
<li>A lithium-ion battery is <strong>100 Wh or less</strong> (20 Wh or less for a single cell). For scale, a phone battery is around 15 Wh, a Nintendo Switch about 16 Wh, and a laptop 40 to 100 Wh.</li>
<li>The battery is undamaged, and the device is packed so the battery cannot be crushed or short-circuit.</li>
<li>The <strong>destination country accepts</strong> lithium batteries by post.</li>
</ul>
<p>Button cells fitted inside a watch, a cartridge or a small toy are a separate, easier case: Japan Post does not class them as dangerous goods.</p>

<h2>Some countries take no batteries at all</h2>
<p>The last condition is the one people miss. In December 2026 we had a handheld console going to Saudi Arabia. Japan Post does not carry lithium batteries to that country, so the battery had to come out before the console could be mailed.</p>
<p>Japan Post publishes the list of countries that accept batteries. If you plan to mail a console, a camera or anything else with a battery, tell us the destination and the model before you buy and we will check it.</p>

<h2>If the post will not take it</h2>
<ul>
<li><strong>Batteries and power banks:</strong> carry them in your hand luggage. Airlines do not allow spare lithium batteries in checked bags. Check your airline's current rules on power banks.</li>
<li><strong>Perfume and sake:</strong> these can usually travel in your checked suitcase, within your airline's limits.</li>
<li><strong>Paint, cement and spray cans:</strong> buy them at home. They are not allowed on the plane either.</li>
</ul>
`,
      related: ['guides/ship-anime-figures-from-japan/', 'guides/mail-parcel-from-japan-post-office/', 'guides/get-shopping-home-from-japan/', 'faq/'],
      sources: [
        { t: 'Japan Post: nonmailable articles in international mail', u: 'https://post.japanpost.jp/int/use/restriction/index_en.html' },
        { t: 'Japan Post: conditions for sending lithium batteries by international mail (PDF)', u: 'https://www.post.japanpost.jp/int/use/restriction/restriction02_en.pdf' },
        { t: 'Japan Post: articles prohibited under the Universal Postal Convention, with the countries that accept lithium batteries', u: 'https://post.japanpost.jp/int/use/restriction/upc_en.html' }
      ]
    };
  }
};
