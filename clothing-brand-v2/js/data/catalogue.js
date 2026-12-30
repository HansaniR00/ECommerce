/* ==========================================================================
   KÉVOR (V2 Editorial) — Exclusive Attached-Item Catalogue
   Uses ONLY the 9 original, unsplit, uncropped KÉVOR photographs.
   ========================================================================== */

const K = {
  stripedBlazer: 'assets/images/kevor/striped-dress-blazer.jpg',
  stripedCourtyard: 'assets/images/kevor/striped-dress-courtyard.jpg',
  stripedStreet: 'assets/images/kevor/striped-dress-street.jpg',
  stripedDusk: 'assets/images/kevor/striped-dress-dusk.jpg',
  bloomTrio: 'assets/images/kevor/bloom-collection-trio.jpg',
  bloomSageDetail: 'assets/images/kevor/bloom-sage-detail.jpg',
  bloomRoseFull: 'assets/images/kevor/bloom-rose-full.jpg',
  bloomRoseDetail: 'assets/images/kevor/bloom-rose-detail.jpg',
  crimsonCoord: 'assets/images/kevor/crimson-ruffle-coord.jpg'
};

function makeStock(colours, sizes) {
  const out = [];
  colours.forEach((c, ci) => {
    sizes.forEach((sz, si) => {
      out.push({
        colour: c.name,
        size: sz,
        stock: ((ci * 3 + si * 2 + 5) % 10) + 3
      });
    });
  });
  return out;
}

const RAW = [
  {
    id: 'kv2-01',
    slug: 'striped-basque-waist-midi-dress',
    name: 'Striped Basque-Waist Midi Dress',
    silhouette: 'Basque Waist',
    category: 'Dresses',
    collection: 'Signature Edit',
    price: 11800,
    originalPrice: null,
    discount: 0,
    colours: [
      { name: 'Coastal Stripe', hex: '#8899AB', image: K.stripedCourtyard },
      { name: 'Dusk Edit', hex: '#5D6E82', image: K.stripedDusk }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    primaryImage: K.stripedCourtyard,
    secondaryImage: K.stripedStreet,
    gallery: [K.stripedCourtyard, K.stripedStreet, K.stripedBlazer, K.stripedDusk],
    isNew: true,
    isBest: true,
    material: '100% Yarn-Dyed Breathable Cotton-Linen',
    care: 'Cold gentle hand wash; steam vertically.',
    specs: {
      Silhouette: 'Sculpted V-basque drop waist',
      Neckline: 'Minimal boat neckline',
      Length: 'Below-knee flared midi',
      Craft: 'Small-batch Colombo atelier'
    },
    description: 'KÉVOR’s signature sleeveless striped midi dress tailored with an elongating V-shaped basque bodice and softly gathered full skirt—effortless from sunlit courtyards to city evenings.'
  },
  {
    id: 'kv2-02',
    slug: 'bloom-linen-coord-set-dusty-rose',
    name: 'Bloom Linen Co-Ord Set — Dusty Rose',
    silhouette: 'Drop Waist',
    category: 'Co-Ord Sets',
    collection: 'Bloom Collection',
    price: 13500,
    originalPrice: null,
    discount: 0,
    colours: [
      { name: 'Dusty Rose', hex: '#CFA3B5', image: K.bloomRoseFull },
      { name: 'Eucalyptus Sage', hex: '#A9C1B6', image: K.bloomSageDetail },
      { name: 'All Bloom Shades', hex: '#DCD5CE', image: K.bloomTrio }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    primaryImage: K.bloomRoseFull,
    secondaryImage: K.bloomRoseDetail,
    gallery: [K.bloomRoseFull, K.bloomRoseDetail, K.bloomTrio],
    isNew: true,
    isBest: true,
    material: '100% Pre-Washed Soft Linen-Cotton Blend',
    care: 'Cold gentle wash; line dry in shade.',
    specs: {
      Pieces: 'Tie-shoulder crop top + gathered maxi skirt',
      Waist: 'Contoured drop-waist yoke',
      Collection: 'Bloom — Bloom in every shade'
    },
    description: 'From the KÉVOR Bloom Collection: a romantic dusty-rose linen two-piece co-ord pairing a tie-ribbon cropped bodice with an ankle-sweeping gathered drop-waist maxi skirt.'
  },
  {
    id: 'kv2-03',
    slug: 'bloom-linen-coord-set-eucalyptus-sage',
    name: 'Bloom Linen Co-Ord Set — Eucalyptus Sage',
    silhouette: 'Drop Waist',
    category: 'Co-Ord Sets',
    collection: 'Bloom Collection',
    price: 13500,
    originalPrice: null,
    discount: 0,
    colours: [
      { name: 'Eucalyptus Sage', hex: '#A9C1B6', image: K.bloomSageDetail },
      { name: 'Dusty Rose', hex: '#CFA3B5', image: K.bloomRoseFull },
      { name: 'All Bloom Shades', hex: '#DCD5CE', image: K.bloomTrio }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    primaryImage: K.bloomSageDetail,
    secondaryImage: K.bloomTrio,
    gallery: [K.bloomSageDetail, K.bloomTrio, K.bloomRoseFull],
    isNew: true,
    isBest: true,
    material: '100% Pre-Washed Soft Linen-Cotton Blend',
    care: 'Cold gentle wash; line dry in shade.',
    specs: {
      Pieces: 'Square-neck cropped top + V-yoke maxi skirt',
      Detail: 'Signature pointed V-hip gather',
      Collection: 'Bloom Collection'
    },
    description: 'Serene eucalyptus-sage edition of the Bloom two-piece set showcasing KÉVOR’s sculpted V-yoke gathered maxi skirt and breezy cropped linen top.'
  },
  {
    id: 'kv2-04',
    slug: 'crimson-ruffle-halter-coord-set',
    name: 'Crimson Ruffle Halter Co-Ord Set',
    silhouette: 'Evening Fluid',
    category: 'Co-Ord Sets',
    collection: 'Evening Edit',
    price: 14800,
    originalPrice: null,
    discount: 0,
    colours: [
      { name: 'Crimson Red', hex: '#C62828', image: K.crimsonCoord }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    primaryImage: K.crimsonCoord,
    secondaryImage: K.crimsonCoord,
    gallery: [K.crimsonCoord],
    isNew: true,
    isBest: true,
    material: '100% Fine Fluid Cotton Voile',
    care: 'Cold hand wash separately; steam lightly.',
    specs: {
      Pieces: 'Tiered ruffle halter crop top + frill-waist gathered skirt',
      Neckline: 'Gathered high halter with slim ties',
      Occasion: 'Evening & Resort Celebrations'
    },
    description: 'A luminous statement evening co-ord in rich crimson red featuring a softly gathered ruffle-collar halter top with layered peplum hem and matching ruffled tie-waist skirt.'
  },
  {
    id: 'kv2-05',
    slug: 'striped-midi-dress-blazer-styling-edit',
    name: 'Striped Midi Dress — Atelier Styled Edit',
    silhouette: 'Basque Waist',
    category: 'Dresses',
    collection: 'Signature Edit',
    price: 18900,
    originalPrice: 21500,
    discount: 12,
    colours: [
      { name: 'Stripe & Ivory', hex: '#E8E3DA', image: K.stripedBlazer },
      { name: 'Coastal Stripe', hex: '#8899AB', image: K.stripedStreet }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    primaryImage: K.stripedBlazer,
    secondaryImage: K.stripedDusk,
    gallery: [K.stripedBlazer, K.stripedDusk, K.stripedStreet, K.stripedCourtyard],
    isNew: true,
    isBest: true,
    material: 'Cotton-Linen Dress with Softly Tailored Ivory Layering',
    care: 'Dry clean blazer; cold gentle wash dress.',
    specs: {
      Set: 'Striped Basque Midi Dress + Ivory Shoulder-Drape Blazer',
      Fit: 'Structured yet breathable',
      Occasion: 'City to Evening'
    },
    description: 'Our complete city-to-evening ensemble pairing the Striped Basque-Waist Midi Dress with a fluid warm ivory tailored blazer for instant architectural polish.'
  },
  {
    id: 'kv2-06',
    slug: 'bloom-tie-shoulder-linen-crop-top',
    name: 'Bloom Tie-Shoulder Linen Crop Top',
    silhouette: 'Drop Waist',
    category: 'Tops',
    collection: 'Bloom Collection',
    price: 6400,
    originalPrice: null,
    discount: 0,
    colours: [
      { name: 'Dusty Rose', hex: '#CFA3B5', image: K.bloomRoseDetail },
      { name: 'Eucalyptus Sage', hex: '#A9C1B6', image: K.bloomSageDetail }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    primaryImage: K.bloomRoseDetail,
    secondaryImage: K.bloomRoseFull,
    gallery: [K.bloomRoseDetail, K.bloomRoseFull, K.bloomTrio],
    isNew: true,
    isBest: false,
    material: '100% Pre-Washed Breathable Linen-Cotton',
    care: 'Cold hand wash; dry flat in shade.',
    specs: {
      Straps: 'Adjustable self-tie ribbon bows',
      Neckline: 'Clean straight square cut',
      Collection: 'Bloom Collection'
    },
    description: 'Minimal square-neck cropped linen top finished with delicate tie-shoulder ribbons—offered individually in Dusty Rose and Eucalyptus Sage.'
  }
];

export const V2_PRODUCTS = RAW.map((p) => ({
  ...p,
  variants: makeStock(p.colours, p.sizes)
}));

// Interactive Shop-the-Look Hotspots pinned directly onto the uncropped Bloom Dusty Rose full look
export const V2_LOOK_HOTSPOTS = [
  { num: 1, x: 48, y: 29, productId: 'kv2-06', label: 'Tie-Shoulder Top' },
  { num: 2, x: 52, y: 58, productId: 'kv2-02', label: 'Full Bloom Co-Ord Set' }
];

export const V2_JOURNAL = [
  {
    slug: 'bloom-in-every-shade',
    category: 'Campaign Story',
    date: '22 November 2026',
    readTime: '4 min read',
    title: 'Bloom in Every Shade: Inside the KÉVOR Bloom Collection',
    excerpt: 'Celebrating breathable linen, sculpted V-yoke gathers, and serene shades—Pearl, Dusty Rose, and Eucalyptus Sage—photographed amidst lush tropical foliage.',
    image: K.bloomTrio,
    author: 'KÉVOR Studio',
    paragraphs: [
      'The Bloom Collection was conceived around a simple belief: effortless resort clothing should flatter every silhouette while staying cool and luminous in tropical warmth.',
      'By pairing softly structured tie-shoulder cropped tops with our signature sculpted V-yoke gathered maxi skirts, each Bloom co-ord transitions gracefully from sunlit garden gatherings to coastal evenings.',
      'Every piece is cut in measured small runs so each botanical shade retains crisp stitching and natural movement.'
    ]
  },
  {
    slug: 'art-of-the-basque-waist',
    category: 'Design Notes',
    date: '08 November 2026',
    readTime: '4 min read',
    title: 'The Art of the Basque Waist: From Courtyard Morning to Dusk',
    excerpt: 'How an elongated V-shaped waist seam and vertical coastal stripes create instant architectural poise across every hour of the day.',
    image: K.stripedStreet,
    author: 'KÉVOR Design Desk',
    paragraphs: [
      'A subtle V-shaped basque seam gently lengthens the torso while allowing the lower skirt to flare with effortless rhythm. Paired with crisp vertical stripes, the silhouette reads timeless from every angle.',
      'Wear the Striped Basque-Waist Midi Dress solo with minimal white sandals by day, or layer it beneath a warm ivory tailored blazer as golden hour settles.'
    ]
  },
  {
    slug: 'evening-in-crimson',
    category: 'Evening Edit',
    date: '29 October 2026',
    readTime: '3 min read',
    title: 'Evening in Crimson: Fluid Ruffles & Sculpted Minimalism',
    excerpt: 'Exploring rich crimson cotton voile, delicate gathered halter necklines, and statement simplicity for after-dark resort occasions.',
    image: K.crimsonCoord,
    author: 'KÉVOR Editorial Desk',
    paragraphs: [
      'When evening calls for colour without clutter, deep crimson red paired with airy gathered tiers offers effortless impact.',
      'Styled simply with sculptural gold jewellery, the Crimson Ruffle Halter Co-Ord Set moves with cool fluidity through warm nights.'
    ]
  }
];
