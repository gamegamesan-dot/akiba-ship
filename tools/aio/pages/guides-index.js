/* ガイドの一覧。記事の並びは build.js が pages/index.js の順で自動で入れる。 */
module.exports = {
  path: 'guides/',
  make: h => ({
    type: 'index',
    title: 'Guides: Getting Your Shopping Home from Japan',
    description: 'Plain-English guides for visitors: how to ship figures and other shopping home from Japan, what it costs, the US prepaid-duty rule, what the post refuses and how the tax refund is affected.',
    h1: 'Guides: getting your shopping home from Japan',
    crumb: 'Guides',
    blurb: 'All our guides in one place.',
    body: `
<p>We pack and post parcels overseas from Akihabara every day. These guides cover what a visitor needs to know to get shopping home, with current prices and rules. Where doing it yourself is the better choice, we say so.</p>
`
  })
};
