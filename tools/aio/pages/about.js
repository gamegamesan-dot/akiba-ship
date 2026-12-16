/* 運営者について。書いてあることは、提携店ページ（partner/）と LP のフッターで公開済みの内容だけ。
   一般向けなので eBay・Play Japan の名前は出さない（2026-12-03 の決定）。 */
module.exports = {
  path: 'about/',
  make: h => ({
    type: 'about',
    title: 'About Omakase Ship: Who Packs and Ships Your Parcel',
    description: 'Omakase Ship is run by Ocean Trading Co., Ltd., a licensed second-hand goods dealer that has been based in Akihabara, Tokyo for 13 years. Who we are, what we do and what we do not do.',
    h1: 'About Omakase Ship',
    crumb: 'About',
    blurb: 'The company behind the service, its licence and how parcels are handled.',
    body: `
<p>Omakase Ship is run by ${h.site.legal}, a Tokyo company licensed as a second-hand goods dealer. We have been based in Akihabara for 13 years, selling figures, games and other goods in Japan and overseas. Packing parcels for other countries and preparing the customs paperwork is something we do every day.</p>
<p>"Omakase" (お任せ) is what you say in Japan when you leave the choice to the chef. Here it means you leave the packing and the paperwork to us.</p>
<p>The idea is simple. Hand over what you bought, and spend the rest of your trip with your hands free. Your shopping is packed, posted and delivered to your address.</p>

<h2>Company details</h2>
<div class="tw"><table class="facts">
<tbody>
<tr><td class="k">Service</td><td>Omakase Ship</td></tr>
<tr><td class="k">Operator</td><td>${h.site.legal} (有限会社オーシャン貿易)</td></tr>
<tr><td class="k">Licence</td><td>Second-hand goods dealer, Tokyo Metropolitan Public Safety Commission, No. ${h.site.licence}</td></tr>
<tr><td class="k">Registered office</td><td>Toshima-ku, Tokyo</td></tr>
<tr><td class="k">Drop-off point</td><td>Between Akihabara and Okachimachi, Tokyo. It is a private residence, so the exact address is emailed once a booking is confirmed</td></tr>
<tr><td class="k">Drop-off hours</td><td>By appointment, ${h.site.hours}</td></tr>
<tr><td class="k">Contact</td><td>${h.mail}</td></tr>
<tr><td class="k">X</td><td><a href="${h.site.x}" rel="noopener">@Omakase_ship</a></td></tr>
</tbody></table></div>

<h2>What we do</h2>
<ul>
<li>Pack your shopping into one sturdy box, with the box and padding included in the ${h.fee} service fee.</li>
<li>Make the customs label, in your name as the sender.</li>
<li>Post it by Japan Post, as a small packet or by EMS, and give you the tracking number.</li>
<li>Prepay the import duty for parcels to the United States.</li>
<li>Hold your box until the date you choose. The first ${h.freeDays} days are free.</li>
<li>Forward shopping to your next hotel in Japan.</li>
</ul>

<h2>What we do not do</h2>
<ul>
<li>We are not a customs broker, and we do not give tax advice.</li>
<li>We do not mark up postage. You pay what Japan Post charges.</li>
<li>We do not collect from hotels. Drop-off is at our address, by appointment.</li>
<li>We do not provide compensation of our own for loss or damage in the post. The parcel is sent in your name, so Japan Post's compensation rules apply. The <a href="${h.link('faq/')}">FAQ</a> explains what they cover.</li>
<li>We do not ship anything the post refuses, such as loose batteries, aerosols or perfume. The list is in <a href="${h.link('guides/what-you-cannot-ship-from-japan/')}">what you can't mail home from Japan</a>.</li>
</ul>

<h2>How your parcel is handled</h2>
<ol>
<li>You book a drop-off time and prepay the service fee.</li>
<li>You bring your shopping at the booked time. We weigh it and tell you the exact postage.</li>
<li>We check and pack everything, and make the customs label.</li>
<li>We post it on the date you chose and send you the tracking number.</li>
</ol>
<p>More detail is in the <a href="${h.link('faq/')}">FAQ</a>.</p>
`,
    related: ['faq/', 'guides/get-shopping-home-from-japan/', 'guides/ship-anime-figures-from-japan/']
  })
};
