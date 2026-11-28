const u = (id, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`

export const EDITORIAL = [
  {
    title: 'The Evolution of Supercars',
    category: 'Heritage',
    image: u('1503376780353-7e6692767b70'),
    text: 'From the Lamborghini Miura to the 1,000 hp hybrids of today, the supercar has never stood still. Each generation has traded a little rawness for a little more speed — and gained a new kind of drama in return.',
  },
  {
    title: 'The Art of Rolls-Royce Craftsmanship',
    category: 'Craft',
    image: u('1618843479313-40f8afb4b4d8'),
    text: 'Sixty hours of hand-polishing. A starlit headliner stitched fibre by fibre. At Goodwood, a Rolls-Royce is not assembled — it is composed, by people who sign their work.',
  },
  {
    title: 'German Performance Engineering',
    category: 'Engineering',
    image: u('1555215695-3004980ad54e'),
    text: 'Affalterbach, Weissach, Munich: three towns that turned the autobahn into a laboratory. The result is a discipline of speed — engines built by one pair of hands, chassis tuned on the Nordschleife.',
  },
  {
    title: 'The Future of Electric Hypercars',
    category: 'Future',
    image: u('1552519507-da3b142c6e3d'),
    text: '1,914 hp. Zero to 100 in under two seconds. The electric hypercar has already rewritten the record books — and the next chapter is quieter, faster and stranger than anyone predicted.',
  },
  {
    title: 'The Greatest Automotive Designs',
    category: 'Design',
    image: u('1544636331-e26879cd4d9b'),
    text: 'A great car is recognised at a hundred metres, in the dark, from the rear. These are the shapes that became icons — the silhouettes every designer since has measured themselves against.',
  },
]
