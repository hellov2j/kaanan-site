// Copy transcribed from the reference recording (placeholder until rebranded).
const R = '/assets/rec/';

export const about = {
  heroImg: `${R}about-hero.webp`,
  label: 'Our story',
  title: 'Builders who started as gardeners',
  aside: 'We began by restoring old courtyard houses. Kaanan is what we learned about shade, material and time, built new.',
  qualityTitle: 'Small by design, careful by habit',
  qualityBody: 'One enclave at a time, with the same team from first sketch to handover.',
  stats: [
    { from: 1, to: 4, suffix: ' Acres', label: 'of planted grove', foot: 'over half the site left open and green' },
    { from: 8, to: 22, suffix: '', label: 'Courtyard villas', foot: 'each on its own walled plot' },
    { from: 5, to: 18, suffix: 'k Sqft', label: 'Clubhouse and amenities', foot: 'pool, reading room, gym and yoga lawn' },
  ],
  quote: 'A good house should feel like it was always there: shaped by the trees it stands beside, the sun it turns from, and the people who will grow old in it. We design for the hundredth afternoon, not the first photograph.',
  quoteBy: 'The Kaanan design principle',
  commitLabel: 'Our commitments',
  commitTitle: 'Three promises we make to every family before they sign anything.',
  commitments: [
    { title: 'Open books', body: 'One price, one schedule, shared in writing, with progress photos every fortnight.', img: `${R}commit-2.webp` },
    { title: 'Hand-finished details', body: 'Joinery, stone and plaster finished on site by the same craftspeople, room by room.', img: `${R}commit-1.webp` },
    { title: 'Designed around you', body: 'Layouts adjusted to how your family actually lives, before construction begins.', img: `${R}commit-3.webp` },
  ],
};

export const villas = [
  {
    slug: 'west', name: 'Sunset House', project: 'Sunset House', facing: 'West facing · Kaanan Grove',
    card: `${R}card-1.webp`, hero: `${R}card-1.webp`,
    sizes: [{ size: 653, built: '9,450', plan: `${R}north-plans-915.webp` }],
    gallery: ['/assets/img/resort.jpg', `${R}north-g1.webp`, `${R}east-g2.webp`, `${R}north-g3.webp`, `${R}east-g4.webp`],
  },
  {
    slug: 'east', name: 'Sunrise House', project: 'Sunrise House', facing: 'East facing · Kaanan Grove',
    card: `${R}card-2.webp`, hero: `${R}east-hero.webp`,
    sizes: [{ size: 500, built: '7,950', plan: `${R}east-plans.webp` }],
    gallery: [`${R}east-g1.webp`, `${R}east-g2.webp`, `${R}east-g3.webp`, `${R}east-g4.webp`, `${R}north-g4.webp`],
  },
  {
    slug: 'north', name: 'Northlight House', project: 'Northlight House', facing: 'North facing · Kaanan Grove',
    card: `${R}card-3.webp`, hero: `${R}north-hero.webp`,
    sizes: [
      { size: 563, built: '8,105', plan: `${R}north-plans-563.webp` },
      { size: 670, built: '9,300', plan: `${R}north-plans-563.webp` },
      { size: 915, built: '10,200', plan: `${R}north-plans-915.webp` },
    ],
    gallery: [`${R}north-g1.webp`, `${R}north-g2.webp`, `${R}east-g3.webp`, `${R}north-g4.webp`, `${R}north-g3.webp`],
  },
];

export const projects = {
  label: 'Residences',
  title: 'Kaanan Grove, west Hyderabad',
  aside: 'Twenty-two courtyard villas set inside a four-acre planted grove. Three house types, each oriented to make the most of its light.',
  heroImg: `${R}contact-top.webp`,
  whyLabel: 'How we build',
  whyTitle: 'Light, shade and material, in that order',
  whyBody: 'We study where the sun falls before drawing a single room, then choose materials that improve with age: handmade brick, honed stone, oiled teak.',
  descTitle: 'The enclave',
  descBody: 'Kaanan Grove is planned as a walkable enclave: cars stay at the edge, shaded lanes lead to every gate, and shared spaces sit at the centre of the grove. Each villa has its own courtyard, roof terrace and planted boundary for privacy.',
  backdrop: `${R}projects-backdrop.webp`,
  amenities: ['Clubhouse', 'Badminton Court', 'Half Court', 'Play Garden'],
};

export const upcoming = {
  label: 'Next',
  title: 'A second grove is taking root.',
  body: 'Our next enclave follows the same rules: trees first, fewer homes, honest materials. Register early to see plans before they are public.',
  img: `${R}arriving.webp`,
};

export const contact = {
  heroImg: `${R}contact-top.webp`,
  label: 'Visit',
  title: 'Come and see the grove',
  aside: 'Tell us a little about your family and when suits you. An architect, not a salesperson, will call back within a day.',
  darkImg: `${R}contact-dark.webp`,
  card: 'Book a site walk',
  city: 'Hyderabad',
  country: 'Kaanan Living',
};
