export interface BottleSKU {
  id: '250ml' | '500ml' | '1000ml';
  volume: string;
  label: string;
  headline: string;
  summary: string;
  occasions: string[];
  heightScale: number;
}

export const BRAND = {
  name: 'AQUAVIRA',
  fullTitle: 'SBS AQUAVIRA',
  manufacturer: 'SHREE BALAJI BEVERAGE INDUSTRIES',
  productType: 'Packaged Drinking Water',
  tagline: 'Pure Refreshment. Elevated.',
  location: 'Dhanbad, Jharkhand, India',
  phoneDisplay: '+91-87571 03933',
  whatsappDigits: '918757103933',
  email: 'shreebalajibeverage3933@gmail.com',
  address: 'GOVINDPUR BLOCK, DHANBAD, JHARKHAND, PIN - 829109',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Govindpur+Block+Dhanbad+Jharkhand',
  fssaiRegNo: '11126016000130',
  // Direct email endpoint delivering form enquiries to shreebalajibeverage3933@gmail.com
  formEndpoint: 'https://formsubmit.co/ajax/shreebalajibeverage3933@gmail.com',
  instagramHandle: '@aquavira.official',
  socialLinks: {
    instagram: '#contact',
    facebook: '#contact',
    linkedin: '#contact',
  },
} as const;

export const BOTTLE_SKUS: BottleSKU[] = [
  {
    id: '250ml',
    volume: '250 ml',
    label: 'Compact Format',
    headline: 'Designed for Events & Hospitality',
    summary:
      'A sleek, single-serve silhouette proportioned for conferences, celebrations, travel counters, and curated guest experiences.',
    occasions: ['Events & Weddings', 'Corporate Meetings', 'Hospitality', 'Transit'],
    heightScale: 0.74,
  },
  {
    id: '500ml',
    volume: '500 ml',
    label: 'Everyday Format',
    headline: 'Balanced Hydration on the Move',
    summary:
      'Ergonomically contoured for effortless daily carry across retail counters, cafés, workspaces, and active routines.',
    occasions: ['Retail & Grocery', 'Cafés & QSR', 'Offices', 'Daily Carry'],
    heightScale: 0.86,
  },
  {
    id: '1000ml',
    volume: '1000 ml',
    label: 'Signature Format',
    headline: 'The Flagship Table & Home Bottle',
    summary:
      'Our signature full-litre presentation crafted to elevate dining tables, hotels, homes, and wholesale distribution.',
    occasions: ['Homes & Dining', 'Hotels & Restaurants', 'Institutional Bulk', 'Distribution'],
    heightScale: 1,
  },
];

export const ENQUIRY_TYPES = [
  'Become a Distributor',
  'Retailer Enquiry',
  'Bulk Order Enquiry',
  'Hospitality / Restaurant Supply',
  'Event / Corporate Order',
  'General Contact',
] as const;

export const TARGET_PARTNERS = [
  'Retail Shops',
  'Grocery Stores',
  'Restaurants',
  'Hotels',
  'Corporate Offices',
  'Event Organizers',
  'Distributors',
  'Institutional Bulk Buyers',
];

export function buildWhatsAppEnquiryUrl(message: string): string {
  const digits = BRAND.whatsappDigits.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
