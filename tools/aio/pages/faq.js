/* よくある質問。答えは LP（index.html）・料金ページ・予約フォームに書いてあることだけ。
   金額と日数は rates.js から。新しい決まり（キャンセル・補償など）を公開したら、ここに足す。 */
module.exports = {
  path: 'faq/',
  make: h => {
    const m = cm => (cm / 100) + ' m';
    const base = h.emsLimit(null), us = h.emsLimit('US');
    const st = h.stations.map(s => s[1].replace(' walk', '') + ' from ' + s[0]);
    const stText = st.slice(0, -1).join(', ') + ' and ' + st[st.length - 1];
    const countries = h.countries.slice(0, -1).join(', ') + ' and ' + h.countries[h.countries.length - 1];
    return {
      type: 'faq',
      title: 'Omakase Ship FAQ: Shipping Your Shopping Home from Akihabara',
      description: 'Where the drop-off point is, how booking works, what it costs, how long delivery takes, which countries we ship to and what cannot be shipped.',
      h1: 'Frequently asked questions',
      crumb: 'FAQ',
      blurb: 'Booking, drop-off, prices, delivery times and limits.',
      faq: [
        { q: 'What is Omakase Ship?',
          a: `A drop-off packing and shipping service for visitors, near Akihabara in Tokyo. You bring us your shopping. We pack it into one box, make the customs label in your name and post it home by Japan Post, so you travel the rest of your trip hands-free. We can also forward it to your next hotel in Japan.` },
        { q: 'Where is the drop-off point?',
          a: `Between Akihabara and Okachimachi, a few minutes' walk north of Electric Town: ${stText}. The drop-off point is a private residence, so we email the exact address once your booking is confirmed.` },
        { q: 'When can I drop off?',
          a: `By appointment, ${h.site.hours}. You pick a one-hour slot when you book.` },
        { q: 'How do I book?',
          a: `Fill in the short <a href="${h.formUrl}" data-book target="_blank" rel="noopener">booking form</a> with your destination, the rough size of your shopping, and the day and time you want to come. We email you the drop-off address and a link to prepay the ${h.fee} service fee. Your slot is confirmed once the fee is paid.` },
        { q: 'How much does it cost?',
          a: `A ${h.fee} service fee per parcel, whatever the box size, plus Japan Post postage at cost. The fee covers packing, the box, padding and the customs label. For example, 1 kg of shopping costs ${h.total('US', 1000)} in total to the United States and ${h.total('GB', 1000)} to the UK, Canada or Australia. 5 kg costs ${h.total('US', 5000)} and ${h.total('GB', 5000)}. Parcels to the US also carry import duty. Adding more to the same box later costs ${h.addOn} per extra drop-off. The <a href="${h.link('cost/')}">price calculator</a> gives the figure for your country and weight.` },
        /* 預け荷物との比較。「2万円」「5kg くらいまで」は比較ページ（pages/compare.js）と同じ前提。
           前提が今の料金と合わなくなると compare.js が作成を止めるので、そのときはここも直す。 */
        { q: 'Is it cheaper than paying my airline for an extra checked bag?',
          a: `To North America or Europe, up to about 5 kg of shopping costs about the same as an extra bag or less. To the United States it is ${h.total('US', 1000)} for 1 kg and ${h.total('US', 5000)} for 5 kg with us, against ¥20,000 for an extra bag checked in at a Japanese airport on ANA or JAL. A heavier haul costs less as a bag. The other difference is the carrying. A bag is yours to move to your hotel, to the airport and home from the airport. A shipped box leaves your hands at drop-off and is delivered to your address, so you travel the rest of your trip hands-free. Both are set out in <a href="${h.link('guides/get-shopping-home-from-japan/')}">five ways to get it home, compared</a>.` },
        { q: 'How is the postage worked out?',
          a: `We weigh your shopping at drop-off and tell you the exact postage, which you pay then. Postage follows the packed weight, about 1.3 times the weight of the contents. A box up to 2 kg packed and ${h.small.sum3} cm in length plus width plus height goes as a small packet. Anything bigger or heavier goes by EMS. We do not mark the postage up.` },
        { q: 'How long does delivery take?',
          a: `A small packet takes about ${h.days(1, 'airPacket')} to Taiwan, South Korea and China, ${h.days(2, 'airPacket')} to the rest of Asia, ${h.days(3, 'airPacket')} to Europe, Canada and Oceania, and ${h.days(4, 'airPacket')} to the United States. EMS takes about ${h.days(1, 'ems')}, ${h.days(2, 'ems')}, ${h.days(3, 'ems')} and ${h.days(4, 'ems')} to the same regions. Both are tracked.` },
        { q: 'Which countries do you ship to?',
          a: `${countries}, and other countries in Europe and Asia on request. We do not currently ship to Central or South America or Africa.` },
        { q: 'Can you hold my parcel and send it later?',
          a: `Yes. Holding is free for ${h.freeDays} days and ${h.perDay} per day after that. Tell us the date and we post it then, so it does not arrive before you are home.` },
        { q: 'Can you send my shopping to my next hotel in Japan?',
          a: `Yes, by Yu-Pack. It costs the ${h.fee} service fee plus postage, which depends on the size and the destination. One box can be up to ${h.domestic.maxSizeCm} cm in length plus width plus height and ${h.domestic.maxKg} kg. Delivery is usually the next day within Tokyo and one to two days elsewhere in Japan.` },
        { q: 'Can you collect from my hotel?',
          a: `No. You bring your shopping to our drop-off point at the time you booked.` },
        { q: 'Do I have to pay US import duty?',
          a: `Yes, if the parcel holds goods worth up to US$2,500. The duty has to be prepaid before the parcel is mailed. We do that for you through Zonos and tell you the exact amount at drop-off. For figures, games and controllers it is usually about ${h.duty.rate} of the item value, plus a processing fee of roughly ${h.duty.fee} per parcel. See <a href="${h.link('guides/ship-from-japan-to-usa-customs-duty/')}">shipping from Japan to the USA</a>.` },
        { q: 'Will I pay duty or tax in other countries?',
          a: `That depends on your country and the value of the contents. Many countries charge duty or VAT above a threshold, and your customs office or postal service collects it when the parcel arrives. We declare the contents and the price you paid as they are.` },
        { q: 'Do I still get the Japanese tax refund on items I ship?',
          a: `No. Japan refunds the tax for goods you carry out of the country yourself, and a mailed parcel is not with you at the airport. See <a href="${h.link('guides/japan-tax-free-refund-shipping/')}">how to split what you carry and what you ship</a>.` },
        { q: "What can't you ship?",
          a: `Loose lithium batteries, power banks, aerosols, perfume and other alcohol-based liquids, lighters, counterfeit goods, and anything sealed that we cannot inspect. Food depends on the destination country. A device with its battery fitted inside, such as a camera or a handheld console, can go to most countries. The <a href="${h.link('guides/what-you-cannot-ship-from-japan/')}">full list is here</a>.` },
        { q: 'How big or heavy can one box be?',
          a: `By EMS one box can weigh up to ${base.maxKg} kg, with the longest side up to ${m(base.len)} and length plus girth up to ${m(base.girth)} (${m(us.girth)} for the United States). A few countries have tighter limits. A bigger haul is split into two or more boxes. A single item that is over the limit cannot go.` },
        { q: 'Whose name goes on the customs form?',
          a: `Yours. The parcel is sent in your name as the sender, and we prepare the paperwork. We are not a customs broker and do not give tax advice.` },
        /* 補償：お客様の名義で送るので、郵送中の紛失・破損は日本郵便の補償の決まりによる（当社独自の補償はしない。2026-12-16 梶さんの方針）。
           書いてあるのは「郵送中」のことだけ。金額は日本郵便「EMS 損害賠償制度」（確認 2026-12-16）。変わったらここを直す。 */
        { q: 'What happens if my parcel is lost or damaged in the post?',
          a: `Your parcel travels as a Japan Post item in your own name, so compensation follows Japan Post's rules for the service used, and the claim is yours to make as the sender. We do not provide compensation of our own for loss or damage in the post. EMS covers actual loss up to ¥20,000 at no extra charge, and up to ¥2,000,000 if a higher value is declared when the parcel is posted, at ¥50 for each extra ¥20,000. Small packets are tracked, but they are not on Japan Post's list of items covered by its compensation scheme. If a parcel arrives damaged, report it straight away to the post office that delivered it, and keep the box and the packing.` },
        { q: 'Can I bring shopping from several stores?',
          a: `Yes. Bring it all together and we pack it into one box, or more than one if it is over the size or weight limit.` },
        /* 追加の持ち込み（2026-12-20 に決めた決まり）。料金は rates.js の addOn。 */
        { q: 'Can I add more shopping after my first drop-off?',
          a: `Yes. Bring it in any time before you fly and we add it to the same box. Each extra drop-off costs ${h.addOn}. We weigh the box again and you pay only the extra postage. If it no longer fits in one box, the second box costs the usual ${h.fee}. Holding is free for the first ${h.freeDays} days and ${h.perDay} per day after that, counted from your first drop-off. To book an extra drop-off, reply to your booking confirmation email with the day and time. For a parcel going overseas, list the new items and what you paid. We make the customs label after your last drop-off, so tell us at the first one if more is coming.` },
        /* 3点までの値段調べ（2026-12-24）。¥1,950 は handling、追加1点は rates.js の priceCheckExtra。
           free・bonus・gift・最安・必ず見つかる は使わない（「含まれる」で統一）。 */
        { q: 'Can you help me find a figure or game in Akihabara?',
          a: `Yes. Your ${h.fee} ticket includes a price check for up to 3 items. Send us photos or names at least 5 days before you go shopping, and we email you the shops, prices, condition and stock we find. You buy the items yourself. Extra items are ${h.priceCheckExtra} each.` },
        { q: 'Do I need to speak Japanese?',
          a: `No. Simple English or a translation app is fine.` },
        { q: 'Who runs Omakase Ship?',
          a: `${h.site.legal}, a Tokyo company licensed as a second-hand goods dealer. More on the <a href="${h.link('about/')}">about page</a>.` },
        { q: 'How do I ask a question?',
          a: `Email ${h.mail}. We usually reply within a day.` }
      ],
      related: ['guides/get-shopping-home-from-japan/', 'guides/ship-anime-figures-from-japan/', 'guides/ship-from-japan-to-usa-customs-duty/', 'about/'],
      sources: [
        { t: 'Japan Post: EMS compensation for loss or damage (in Japanese)', u: 'https://www.post.japanpost.jp/int/ems/service/damage.html' },
        { t: 'Japan Post: compensation scheme for international mail (in Japanese)', u: 'https://www.post.japanpost.jp/int/service/damage.html' }
      ]
    };
  }
};
