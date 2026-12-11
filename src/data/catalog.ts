export type CategorySlug =
  | 'all'
  | 'sofa-sets'
  | 'leather-recliners'
  | 'wooden-sofa-sets'
  | 'dining-tables'
  | 'beds'
  | 'bedroom-furniture'
  | 'home-furnishings';

export interface CategoryInfo {
  slug: Exclude<CategorySlug, 'all'>;
  name: string;
  shortLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  featuredOnHome?: boolean;
  homeTitle?: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: { src: string; alt: string }[];
  customizable: boolean;
  customizationSummary: string;
  availabilityNote: string;
  featuredOnHome?: boolean;
  isSampleListing: boolean;
  verifiedDetailsNote: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Living Rooms' | 'Sofas' | 'Recliners' | 'Dining Spaces' | 'Bedrooms' | 'Furnishings';
  caption: string;
  src: string;
  alt: string;
  aspect: 'wide' | 'standard' | 'tall';
}

export const SHOWROOM_IMAGES = {
  heroLiving: '/src/assets/images/hero_luxury_living_room_1796974084191.jpg',
  leatherRecliner: '/src/assets/images/collection_leather_recliner_1796974085246.jpg',
  woodenSofa: '/src/assets/images/collection_wooden_sofa_1796974086654.jpg',
  diningTable: '/src/assets/images/collection_dining_table_1796974089105.jpg',
  bedroomSuite: '/src/assets/images/collection_bedroom_suite_1796974089986.jpg',
  homeFurnishings: '/src/assets/images/collection_home_furnishings_1796974089133.jpg',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'sofa-sets',
    name: 'Sofa Sets',
    shortLabel: 'Sofa Sets',
    homeTitle: 'Sofa Collections',
    description:
      'Contemporary sectionals, lounge seating, and customizable sofa configurations tailored to your living room proportions.',
    image: SHOWROOM_IMAGES.heroLiving,
    imageAlt: 'Contemporary warm ivory modular sectional sofa in a sunlit luxury living room',
    featuredOnHome: true,
  },
  {
    slug: 'leather-recliners',
    name: 'Leather Recliners',
    shortLabel: 'Leather Recliners',
    homeTitle: 'Leather Recliners',
    description:
      'Plush leather reclining sofas and individual lounge recliners designed for everyday relaxation and home theatre comfort.',
    image: SHOWROOM_IMAGES.leatherRecliner,
    imageAlt: 'Full-grain cognac and espresso leather reclining sofa and matching recliner chair',
    featuredOnHome: true,
  },
  {
    slug: 'dining-tables',
    name: 'Dining Tables',
    shortLabel: 'Dining Tables',
    homeTitle: 'Dining Tables',
    description:
      'Spacious contemporary dining tables and coordinated dining chairs crafted for family meals and formal gatherings.',
    image: SHOWROOM_IMAGES.diningTable,
    imageAlt: 'Contemporary solid walnut and stone-top dining table with warm taupe upholstered chairs',
    featuredOnHome: true,
  },
  {
    slug: 'bedroom-furniture',
    name: 'Bedroom Furniture',
    shortLabel: 'Bedroom Furniture',
    homeTitle: 'Bedroom Furniture',
    description:
      'Calm, cohesive bedroom collections pairing beds, bedside consoles, and storage pieces in warm neutral finishes.',
    image: SHOWROOM_IMAGES.bedroomSuite,
    imageAlt: 'Minimalist master bedroom featuring an upholstered warm taupe bed and walnut bedside tables',
    featuredOnHome: true,
  },
  {
    slug: 'wooden-sofa-sets',
    name: 'Wooden Sofa Sets',
    shortLabel: 'Wooden Sofa Sets',
    homeTitle: 'Wooden Furniture',
    description:
      'Architectural solid-wood sofa frames and accent seating balancing enduring joinery with tailored upholstery.',
    image: SHOWROOM_IMAGES.woodenSofa,
    imageAlt: 'Handcrafted wooden three-seater sofa set with cream linen cushions and matching wood armchair',
    featuredOnHome: true,
  },
  {
    slug: 'home-furnishings',
    name: 'Home Furnishings',
    shortLabel: 'Home Furnishings',
    homeTitle: 'Home Furnishings',
    description:
      'Curated soft furnishings, upholstery textiles, cushions, rugs, and finishing touches to complete every room.',
    image: SHOWROOM_IMAGES.homeFurnishings,
    imageAlt: 'Curated showroom vignette with woven cushions, wool throw, and upholstery fabric and leather swatches',
    featuredOnHome: true,
  },
  {
    slug: 'beds',
    name: 'Beds',
    shortLabel: 'Beds',
    description:
      'Upholstered and wooden beds in calm silhouettes, available to explore for customized sizing and finish preferences.',
    image: SHOWROOM_IMAGES.bedroomSuite,
    imageAlt: 'Channel-tufted upholstered king bed dressed in crisp ivory linen bedding',
    featuredOnHome: false,
  },
];

export const HOME_FEATURED_COLLECTIONS = CATEGORIES.filter((c) => c.featuredOnHome);

/**
 * NOTE FOR SHOWROOM OWNER:
 * All product entries below are clearly marked as demonstration catalogue samples
 * (`isSampleListing: true`) until live showroom inventory, confirmed materials,
 * and exact dimensions are provided. No prices, discounts, or warranties are invented.
 */
export const CATALOG_PRODUCTS: ProductItem[] = [
  {
    id: 'mf-sofa-01',
    slug: 'iscon-modular-lounge-sectional',
    name: 'Baleshwar Modular Lounge Sectional',
    category: 'sofa-sets',
    categoryLabel: 'Sofa Sets',
    shortDescription:
      'Expansive modular sectional silhouette designed for open-plan living rooms and family entertaining.',
    description:
      'A refined modular sectional showcase concept featuring generous deep seating and clean architectural lines. Speak with the Manhattan Furnitures showroom team to explore current upholstery fabrics, seating layouts, and custom configuration options suited to your living room.',
    image: SHOWROOM_IMAGES.heroLiving,
    gallery: [
      {
        src: SHOWROOM_IMAGES.heroLiving,
        alt: 'Baleshwar Modular Lounge Sectional in a sunlit contemporary living room',
      },
      {
        src: SHOWROOM_IMAGES.homeFurnishings,
        alt: 'Upholstery fabric and leather customization swatch selection',
      },
    ],
    customizable: true,
    customizationSummary:
      'Enquire at the showroom for seating configuration, upholstery fabric or leather options, and space-specific sizing.',
    availabilityNote: 'Sample Showcase Design · Enquire for current showroom display & custom orders',
    featuredOnHome: true,
    isSampleListing: true,
    verifiedDetailsNote:
      'Exact dimensions, frame materials, and finish options are confirmed directly by our showroom team upon enquiry.',
  },
  {
    id: 'mf-recliner-01',
    slug: 'sienna-leather-recliner-suite',
    name: 'Sienna Leather Recliner Suite',
    category: 'leather-recliners',
    categoryLabel: 'Leather Recliners',
    shortDescription:
      'Plush leather reclining sofa paired with a single-seater lounge recliner for elevated living room comfort.',
    description:
      'Designed for relaxed evenings and dedicated family lounges, this leather recliner concept highlights contoured back support and generous cushioning. Contact our Ahmedabad showroom to experience current recliner mechanisms and upholstery shades in person.',
    image: SHOWROOM_IMAGES.leatherRecliner,
    gallery: [
      {
        src: SHOWROOM_IMAGES.leatherRecliner,
        alt: 'Sienna Leather Recliner Suite in warm cognac and espresso tones',
      },
      {
        src: SHOWROOM_IMAGES.homeFurnishings,
        alt: 'Leather shade swatches available for showroom consultation',
      },
    ],
    customizable: true,
    customizationSummary:
      'Discuss seating count, recliner layout, and available upholstery colour choices with our team.',
    availabilityNote: 'Sample Showcase Design · Visit showroom to test comfort & mechanism options',
    featuredOnHome: true,
    isSampleListing: true,
    verifiedDetailsNote:
      'Mechanism options, leather grade, and dimensions are provided on request based on current showroom models.',
  },
  {
    id: 'mf-wooden-01',
    slug: 'atelier-wooden-three-seater-sofa-set',
    name: 'Atelier Wooden Sofa Set',
    category: 'wooden-sofa-sets',
    categoryLabel: 'Wooden Sofa Sets',
    shortDescription:
      'Sculpted warm-toned wooden sofa frame with tailored neutral cushions and coordinating accent armchair.',
    description:
      'Combining exposed wood architecture with plush removable seating cushions, this wooden sofa set concept brings timeless warmth to formal and everyday living rooms. Visit Manhattan Furnitures on SG Highway to inspect wood polish tones and cushion fabrics.',
    image: SHOWROOM_IMAGES.woodenSofa,
    gallery: [
      {
        src: SHOWROOM_IMAGES.woodenSofa,
        alt: 'Atelier Wooden Sofa Set with matching accent armchair',
      },
      {
        src: SHOWROOM_IMAGES.homeFurnishings,
        alt: 'Neutral fabric swatches for wooden sofa cushion upholstery',
      },
    ],
    customizable: true,
    customizationSummary:
      'Available to discuss wood finish preferences, cushion upholstery fabric, and 3+1+1 or 3+2 seating sets.',
    availabilityNote: 'Sample Showcase Design · Confirm current wooden sofa sets on showroom floor',
    featuredOnHome: true,
    isSampleListing: true,
    verifiedDetailsNote:
      'Timber species, polish finishes, and exact seating dimensions are confirmed during showroom consultation.',
  },
  {
    id: 'mf-dining-01',
    slug: 'verona-contemporary-dining-table-set',
    name: 'Verona Contemporary Dining Set',
    category: 'dining-tables',
    categoryLabel: 'Dining Tables',
    shortDescription:
      'Architectural rectangular dining table paired with curved upholstered dining chairs for spacious dining areas.',
    description:
      'An understated dining ensemble balancing sculptural base geometry with soft upholstered seating. Connect with our team on WhatsApp or visit the showroom to explore 4-seater, 6-seater, and 8-seater dining table formats.',
    image: SHOWROOM_IMAGES.diningTable,
    gallery: [
      {
        src: SHOWROOM_IMAGES.diningTable,
        alt: 'Verona Contemporary Dining Set in a sunlit minimalist dining room',
      },
      {
        src: SHOWROOM_IMAGES.homeFurnishings,
        alt: 'Chair upholstery swatches and table styling accents',
      },
    ],
    customizable: true,
    customizationSummary:
      'Enquire about seating capacity, tabletop surface options, and coordinated dining chair fabrics.',
    availabilityNote: 'Sample Showcase Design · Request current dining catalogue via WhatsApp',
    featuredOnHome: true,
    isSampleListing: true,
    verifiedDetailsNote:
      'Tabletop surfaces, base finishes, and dimensions are confirmed by our showroom advisors upon request.',
  },
  {
    id: 'mf-bedroom-01',
    slug: 'haven-upholstered-bedroom-suite',
    name: 'Haven Upholstered Bedroom Suite',
    category: 'bedroom-furniture',
    categoryLabel: 'Bedroom Furniture',
    shortDescription:
      'Serene upholstered headboard bed coordinated with clean-lined wooden bedside tables for a calm retreat.',
    description:
      'Created for restful modern bedrooms, this showcase concept pairs soft vertical upholstery detailing with warm wood bedside storage. Visit our Satellite showroom to review bed sizes, headboard fabrics, and matching bedroom pieces.',
    image: SHOWROOM_IMAGES.bedroomSuite,
    gallery: [
      {
        src: SHOWROOM_IMAGES.bedroomSuite,
        alt: 'Haven Upholstered Bedroom Suite with warm taupe headboard and walnut nightstands',
      },
      {
        src: SHOWROOM_IMAGES.homeFurnishings,
        alt: 'Bedding textiles and headboard upholstery samples',
      },
    ],
    customizable: true,
    customizationSummary:
      'Discuss mattress size compatibility, headboard upholstery shade, and coordinated bedside tables.',
    availabilityNote: 'Sample Showcase Design · Enquire for showroom bedroom displays',
    featuredOnHome: true,
    isSampleListing: true,
    verifiedDetailsNote:
      'Storage configurations, exact outer dimensions, and fabric options are shared upon showroom enquiry.',
  },
  {
    id: 'mf-furnishings-01',
    slug: 'curated-soft-furnishings-textiles',
    name: 'Curated Home Furnishings & Textiles',
    category: 'home-furnishings',
    categoryLabel: 'Home Furnishings',
    shortDescription:
      'Coordinated cushions, throws, upholstery fabrics, and tactile home accents styled to complement your furniture.',
    description:
      'Elevate your living room and bedroom spaces with thoughtfully coordinated soft furnishings and texture palettes. Our team can guide you on pairing fabrics and accents with your sofa, dining, or bedroom selections.',
    image: SHOWROOM_IMAGES.homeFurnishings,
    gallery: [
      {
        src: SHOWROOM_IMAGES.homeFurnishings,
        alt: 'Curated home furnishings, woven cushions, throws, and upholstery swatches',
      },
      {
        src: SHOWROOM_IMAGES.heroLiving,
        alt: 'Styled living room showcasing coordinated soft furnishings',
      },
    ],
    customizable: true,
    customizationSummary:
      'Coordinate cushion covers, throws, and accent fabrics alongside your furniture order.',
    availabilityNote: 'Sample Showcase Design · Explore in-store furnishing options',
    featuredOnHome: true,
    isSampleListing: true,
    verifiedDetailsNote:
      'Available textile ranges and furnishing collections are presented at our Ahmedabad showroom.',
  },
  {
    id: 'mf-sofa-02',
    slug: 'courtyard-l-shape-fabric-sofa',
    name: 'Courtyard L-Shape Fabric Sofa',
    category: 'sofa-sets',
    categoryLabel: 'Sofa Sets',
    shortDescription:
      'Relaxed corner chaise sofa crafted for generous family seating and warm contemporary interiors.',
    description:
      'An inviting L-shaped sofa layout that anchors open living spaces while preserving clean sightlines. Reach out to our team to discuss left- or right-aligned chaise orientation and fabric swatches.',
    image: SHOWROOM_IMAGES.heroLiving,
    gallery: [
      {
        src: SHOWROOM_IMAGES.heroLiving,
        alt: 'Courtyard L-Shape Fabric Sofa in warm oatmeal linen',
      },
    ],
    customizable: true,
    customizationSummary:
      'Discuss chaise side orientation, seating depth, and upholstery colour preferences.',
    availabilityNote: 'Sample Showcase Design · Custom orientation enquiries welcome',
    isSampleListing: true,
    verifiedDetailsNote:
      'Exact lengths, cushion firmness options, and upholstery availability are confirmed on enquiry.',
  },
  {
    id: 'mf-recliner-02',
    slug: 'lounge-single-leather-recliner',
    name: 'Signature Single-Seater Leather Recliner',
    category: 'leather-recliners',
    categoryLabel: 'Leather Recliners',
    shortDescription:
      'Dedicated individual leather recliner chair built for reading corners, studies, and living room lounges.',
    description:
      'A standalone leather lounge recliner concept offering full leg extension and plush headrest cushioning. Enquire via WhatsApp or visit Baleshwar Square to view currently stocked recliner chairs.',
    image: SHOWROOM_IMAGES.leatherRecliner,
    gallery: [
      {
        src: SHOWROOM_IMAGES.leatherRecliner,
        alt: 'Signature Single-Seater Leather Recliner beside travertine side table',
      },
    ],
    customizable: true,
    customizationSummary:
      'Enquire about colour tones and available reclining configurations.',
    availabilityNote: 'Sample Showcase Design · Experience seating comfort at our showroom',
    isSampleListing: true,
    verifiedDetailsNote:
      'Reclining mechanism type and dimensions are provided directly by our showroom team.',
  },
  {
    id: 'mf-wooden-02',
    slug: 'heritage-wooden-accent-armchair',
    name: 'Heritage Solid-Frame Accent Chair',
    category: 'wooden-sofa-sets',
    categoryLabel: 'Wooden Sofa Sets',
    shortDescription:
      'Clean-lined wooden lounge chair with wide armrests and tailored seat cushions for living corners.',
    description:
      'Designed as either a standalone statement seat or an addition to a wooden sofa set, this accent chair emphasizes balanced proportions and tactile comfort.',
    image: SHOWROOM_IMAGES.woodenSofa,
    gallery: [
      {
        src: SHOWROOM_IMAGES.woodenSofa,
        alt: 'Heritage Solid-Frame Accent Chair with cream upholstery',
      },
    ],
    customizable: true,
    customizationSummary:
      'Enquire regarding wood polish tone and cushion fabric coordination.',
    availabilityNote: 'Sample Showcase Design · Enquire for showroom availability',
    isSampleListing: true,
    verifiedDetailsNote:
      'Wood material and finish options are verified directly with our showroom staff.',
  },
  {
    id: 'mf-dining-02',
    slug: 'atelier-six-seater-dining-ensemble',
    name: 'Atelier Six-Seater Dining Ensemble',
    category: 'dining-tables',
    categoryLabel: 'Dining Tables',
    shortDescription:
      'Refined family dining table set with wrap-around cushioned dining chairs in muted neutral tones.',
    description:
      'Balanced for contemporary urban apartments and bungalows across Ahmedabad, this dining ensemble pairs warm structural lines with comfortable extended-stay dining chairs.',
    image: SHOWROOM_IMAGES.diningTable,
    gallery: [
      {
        src: SHOWROOM_IMAGES.diningTable,
        alt: 'Atelier Six-Seater Dining Ensemble in a warm contemporary dining room',
      },
    ],
    customizable: true,
    customizationSummary:
      'Share your dining room measurements to discuss suitable table sizing and chair sets.',
    availabilityNote: 'Sample Showcase Design · Request current dining designs on WhatsApp',
    isSampleListing: true,
    verifiedDetailsNote:
      'Table length, surface material, and chair options are confirmed upon consultation.',
  },
  {
    id: 'mf-bed-01',
    slug: 'serenity-channel-tufted-bed',
    name: 'Serenity Channel-Tufted Bed',
    category: 'beds',
    categoryLabel: 'Beds',
    shortDescription:
      'Softly structured channel-tufted upholstered bed designed as a calm centerpiece for the master bedroom.',
    description:
      'Featuring gentle vertical paneling across the headboard and an understated base profile, this bed concept complements both light stone and warm wood bedroom interiors.',
    image: SHOWROOM_IMAGES.bedroomSuite,
    gallery: [
      {
        src: SHOWROOM_IMAGES.bedroomSuite,
        alt: 'Serenity Channel-Tufted Bed in warm taupe upholstery',
      },
    ],
    customizable: true,
    customizationSummary:
      'Enquire for queen or king bed formats, storage preferences, and upholstery shades.',
    availabilityNote: 'Sample Showcase Design · Confirm available bed models at showroom',
    isSampleListing: true,
    verifiedDetailsNote:
      'Bed frame construction, mattress sizing, and under-bed storage options are confirmed by our team.',
  },
  {
    id: 'mf-bedroom-02',
    slug: 'warm-wood-bedside-console-pair',
    name: 'Warm-Wood Bedside & Storage Pair',
    category: 'bedroom-furniture',
    categoryLabel: 'Bedroom Furniture',
    shortDescription:
      'Minimalist wooden bedside tables designed to pair seamlessly with upholstered or wooden beds.',
    description:
      'Thoughtfully proportioned bedside storage pieces with clean drawer fronts and open lower shelving for everyday essentials, books, and warm bedside lighting.',
    image: SHOWROOM_IMAGES.bedroomSuite,
    gallery: [
      {
        src: SHOWROOM_IMAGES.bedroomSuite,
        alt: 'Warm-Wood Bedside Tables styled alongside an upholstered bed',
      },
    ],
    customizable: true,
    customizationSummary:
      'Discuss coordinated bedroom finishes and storage layouts during your showroom visit.',
    availabilityNote: 'Sample Showcase Design · Enquire for coordinated bedroom sets',
    isSampleListing: true,
    verifiedDetailsNote:
      'Exact dimensions and finish availability are confirmed directly with the showroom team.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Sunlit Contemporary Living Room',
    category: 'Living Rooms',
    caption: 'Illustrative living room inspiration featuring modular seating and warm architectural tones.',
    src: SHOWROOM_IMAGES.heroLiving,
    alt: 'Spacious contemporary living room with warm ivory modular sectional sofa and walnut coffee table',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Leather Recliner Lounge',
    category: 'Recliners',
    caption: 'Illustrative recliner lounge styling combining plush leather seating with warm limestone finishes.',
    src: SHOWROOM_IMAGES.leatherRecliner,
    alt: 'Cognac and espresso leather reclining sofa and single recliner in an architectural room',
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Handcrafted Wooden Sofa Living Area',
    category: 'Sofas',
    caption: 'Illustrative wooden sofa set paired with tailored neutral upholstery and warm wood joinery.',
    src: SHOWROOM_IMAGES.woodenSofa,
    alt: 'Wooden sofa set and accent armchair in a sunlit residential living space',
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Architectural Dining Space',
    category: 'Dining Spaces',
    caption: 'Illustrative dining space featuring a sculptural contemporary table and upholstered chairs.',
    src: SHOWROOM_IMAGES.diningTable,
    alt: 'Contemporary walnut and marble dining table surrounded by warm taupe chairs',
    aspect: 'wide',
  },
  {
    id: 'gal-5',
    title: 'Calm Master Bedroom Retreat',
    category: 'Bedrooms',
    caption: 'Illustrative master bedroom pairing channel-tufted upholstery with coordinated wood bedside tables.',
    src: SHOWROOM_IMAGES.bedroomSuite,
    alt: 'Master bedroom with warm taupe upholstered bed, ivory linens, and wooden bedside tables',
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Upholstery & Home Furnishings Palette',
    category: 'Furnishings',
    caption: 'Illustrative customization palette highlighting tactile fabrics, leather swatches, cushions, and throws.',
    src: SHOWROOM_IMAGES.homeFurnishings,
    alt: 'Showroom console displaying upholstery fabric swatches, leather samples, and textured cushions',
    aspect: 'standard',
  },
];
