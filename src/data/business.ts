export interface NavItem {
  label: string;
  to: string;
}

export interface BusinessRepresentative {
  name: string;
  role: string;
}

export const BUSINESS_INFO = {
  name: 'Manhattan Furnitures',
  tagline: 'Furniture Showroom & Customized Furniture Retailer in Ahmedabad',
  shortDescription:
    'A contemporary furniture showroom at Baleshwar Square, SG Highway, offering thoughtfully curated sofas, leather recliners, wooden sofa sets, dining tables, bedroom furniture, home furnishings, and bespoke customization.',
  address: {
    line1: '6, Ground Floor, Baleshwar Square,',
    line2: 'Iscon Cross Road, Opposite ISKCON Temple,',
    line3: 'Sarkhej–Gandhinagar Highway, Ahmedabad, Gujarat 380015, India',
    shortArea: 'Satellite, SG Highway, Ahmedabad',
    full: '6, Ground Floor, Baleshwar Square, Iscon Cross Road, Sarkhej–Gandhinagar Highway, Opposite ISKCON Temple, Ahmedabad, Gujarat 380015, India',
  },
  phoneDisplay: '+91 94281 01085',
  phoneHref: 'tel:+919428101085',
  whatsappNumber: '919428101085',
  whatsappBaseUrl: 'https://wa.me/919428101085',
  hours: {
    days: 'Monday – Sunday',
    time: '10:30 AM – 8:30 PM',
    summary: 'Open Daily · 10:30 AM – 8:30 PM',
  },
  googleRating: {
    score: '4.4',
    outOf: '5',
    reviewCount: 247,
    sourceLabel: 'Google Business Profile',
  },
  coordinates: {
    lat: 23.0288032,
    lng: 72.508882,
  },
  links: {
    googleMapsCid: 'https://maps.google.com/maps?cid=8511550637103252067',
    googleMapsPlace:
      'https://www.google.com/maps/place/Manhattan+Furnitures/@23.0288032,72.508882,801m/',
    googleMapsEmbed:
      'https://maps.google.com/maps?q=23.0288032,72.508882+(Manhattan+Furnitures)&z=16&output=embed',
    justdial:
      'https://www.justdial.com/Ahmedabad/Manhattan-Furnitures-Near-Sales-India-Beside-K-Sera-Sera-Miniplex-Opposite-Iskon-Temple-Satellite/079PXX79-XX79-000258277682-M7G0_BZDET',
    magicpin:
      'https://magicpin.in/Ahmedabad/Gulmohar-Park-Mall/Lifestyle/Manhattan-Furnitures/store/18a8bc8',
    indiamart:
      'https://www.indiamart.com/manhattan-furnitures-ahmedabad/aboutus.html',
  },
  representatives: [
    { name: 'N Aggarwal', role: 'Proprietor / CEO' },
    { name: 'Nikhil', role: 'Assistant Manager' },
  ] as BusinessRepresentative[],
  services: [
    'Customizable Sofas',
    'Leather Recliners',
    'Wooden Sofa Sets',
    'Dining Tables',
    'Beds & Bedroom Furniture',
    'Home Furnishings',
    'Furniture Customization',
    'Delivery & Onsite Services',
  ],
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Collections', to: '/collections' },
  { label: 'About Us', to: '/about' },
  { label: 'Customization', to: '/customization' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];
