/* 旅行者が自分で郵便局から送る方法（正直な手順。自分で送れる人にはそう書く）
   出典：日本郵便（手書きラベルの廃止・国際郵便マイページ・米国あて）。確認 2026-12-16。 */
module.exports = {
  path: 'guides/mail-parcel-from-japan-post-office/',
  make: h => ({
    type: 'article',
    title: 'How to Mail a Parcel from a Japanese Post Office as a Tourist (2026)',
    description: 'Handwritten customs labels are no longer accepted in Japan. How visitors make the label online, what to bring to the counter, what it costs by weight, and the extra step for parcels to the USA.',
    h1: 'How to mail a parcel home from a Japanese post office as a tourist',
    crumb: 'Mailing it yourself',
    blurb: 'The online label, the counter routine, postage by weight and the US extra step.',
    answer: `A visitor can mail a parcel home from any Japanese post office that handles international mail. The catch is the label. Since March 2024 you cannot handwrite it for goods. You enter the contents on Japan Post's International Mail My Page site, which has an English version, and then print the label at the post office or on your own printer. A parcel of goods to the United States needs one more step: the import duty is prepaid in a separate app before you go.`,
    body: `
<h2>Step by step</h2>
<ol>
<li><strong>Get a box and pack it.</strong> Post offices sell cartons at the counter. Bubble wrap and tape are easiest to find at a 100-yen shop. Check the <a href="${h.link('guides/what-you-cannot-ship-from-japan/')}">list of things the post refuses</a> before you seal it.</li>
<li><strong>Pick the service.</strong> For most travelers it is one of two:
  <ul>
  <li><strong>Small packet (International Air Packet):</strong> up to 2 kg, and up to ${h.small.sum3} cm when you add length, width and height. Tracked. About ${h.days(4, 'airPacket')} to the US.</li>
  <li><strong>EMS:</strong> up to 30 kg to most countries. Faster, about ${h.days(4, 'ems')} to the US or Europe.</li>
  </ul></li>
<li><strong>Make the label on International Mail My Page.</strong> Register with an email address, then enter the sender, the recipient and every item in the box: what it is in English, how many, and what it is worth. The sender's address has to be in Japan, so most visitors use their hotel. Parcels to EU countries also need an HS code for each item.</li>
<li><strong>Print the label.</strong> With the smartphone version you get a 2D code and print the label at a Yu-Pri Touch terminal inside the post office. Where there is no terminal, show the number to the clerk. With the PC version you print on A4 paper yourself.</li>
<li><strong>Go to the counter.</strong> Hand over the box and the label, sign, and pay the postage. Keep the receipt. It has your tracking number.</li>
</ol>

<div class="warn">
<p><strong>Mailing to the United States?</strong> Goods worth up to US$2,500 need an advance customs declaration and prepaid duty. You do both in the Zonos or SafePackage app, and the label comes from that app, not from My Page. Print it before you go: counter staff cannot help with the app. The whole process is in <a href="${h.link('guides/ship-from-japan-to-usa-customs-duty/')}">shipping from Japan to the USA</a>.</p>
</div>

<h2>What the postage costs</h2>
<p>By the weight of the packed box on the counter scale:</p>
<div class="tw wide"><table>
<thead><tr><th>Packed parcel</th><th class="n">USA</th><th class="n">UK, Canada, Australia, Europe</th><th class="n">Hong Kong, Singapore, Southeast Asia</th><th class="n">Taiwan, South Korea, China</th></tr></thead>
<tbody>
<tr><td class="k">500 g, small packet</td><td class="n">${h.ap(4, 500)}</td><td class="n">${h.ap(3, 500)}</td><td class="n">${h.ap(2, 500)}</td><td class="n">${h.ap(1, 500)}</td></tr>
<tr><td class="k">1 kg, small packet</td><td class="n">${h.ap(4, 1000)}</td><td class="n">${h.ap(3, 1000)}</td><td class="n">${h.ap(2, 1000)}</td><td class="n">${h.ap(1, 1000)}</td></tr>
<tr><td class="k">2 kg, small packet</td><td class="n">${h.ap(4, 2000)}</td><td class="n">${h.ap(3, 2000)}</td><td class="n">${h.ap(2, 2000)}</td><td class="n">${h.ap(1, 2000)}</td></tr>
<tr><td class="k">3 kg, EMS</td><td class="n">${h.ems(4, 3000)}</td><td class="n">${h.ems(3, 3000)}</td><td class="n">${h.ems(2, 3000)}</td><td class="n">${h.ems(1, 3000)}</td></tr>
<tr><td class="k">5 kg, EMS</td><td class="n">${h.ems(4, 5000)}</td><td class="n">${h.ems(3, 5000)}</td><td class="n">${h.ems(2, 5000)}</td><td class="n">${h.ems(1, 5000)}</td></tr>
<tr><td class="k">10 kg, EMS</td><td class="n">${h.ems(4, 10000)}</td><td class="n">${h.ems(3, 10000)}</td><td class="n">${h.ems(2, 10000)}</td><td class="n">${h.ems(1, 10000)}</td></tr>
</tbody></table></div>
<p class="cap">Japan Post rates, checked ${h.site.updatedText}. Japan Post charges in weight steps, so weigh the box after packing. The <a href="${h.link('cost/')}">price calculator</a> covers other weights and countries. Its totals include our ${h.fee} service fee.</p>

<h2>Before you go: counter hours</h2>
<p>Most branch post offices handle international mail on weekdays until 17:00 and are closed at weekends. Large central offices keep longer hours. Allow more time than you expect the first time. Making the account and the label is the slow part, not the counter.</p>

<h2>Why parcels get turned away</h2>
<ul>
<li>A handwritten label on a parcel of goods.</li>
<li>A description that is too vague, such as "goods" or "souvenirs", or no value for an item.</li>
<li>A loose battery, a power bank, an aerosol or perfume in the box.</li>
<li>A parcel of goods for the United States without the prepaid-duty label.</li>
<li>A box over the size limit for the service or the country.</li>
</ul>

<h2>Do it yourself, or hand it over?</h2>
<p><strong>Do it yourself</strong> if you have one or two small things, a spare half-day and a post office nearby. You save our ${h.fee} fee and the steps above are all there is to it.</p>
<p><strong>Hand it to us</strong> if you have shopping from several stores, fragile retail boxes, a US address, or you would rather spend the half-day in Akihabara. You bring the bags to our drop-off point, we pack everything into one box, make the label in your name and post it. Postage is charged at cost.</p>
`,
    related: ['guides/get-shopping-home-from-japan/', 'guides/ship-from-japan-to-usa-customs-duty/', 'guides/what-you-cannot-ship-from-japan/', 'guides/ship-anime-figures-from-japan/'],
    sources: [
      { t: 'Japan Post: Electronic Advance Data. Handwritten labels are not accepted for goods from March 1, 2024', u: 'https://post.japanpost.jp/int/ead/index_en.html' },
      { t: 'Japan Post: What is the International Mail My Page Service?', u: 'https://www.post.japanpost.jp/intmypage/whatsmypage_en.html' },
      { t: 'Japan Post: how to send international mail', u: 'https://www.post.japanpost.jp/service/send/oversea/use/howto/index_en.html' },
      { t: 'Japan Post: Expansion of acceptance points for mail items destined for the United States (October 23, 2026)', u: 'https://www.post.japanpost.jp/service/send/oversea/information/2026/1023_01_en.html' },
      { t: 'Japan Post: EMS rates (in Japanese)', u: 'https://www.post.japanpost.jp/send/oversea/charge/list-ems/all.html' }
    ]
  })
};
