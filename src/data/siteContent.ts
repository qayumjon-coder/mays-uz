export type PageRoute =
  | '/'
  | '/about'
  | '/manufacturing'
  | '/quality'
  | '/contact'

export interface NavItem {
  label: string
  path: PageRoute
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About us', path: '/about' },
  { label: 'Manufacturing', path: '/manufacturing' },
  { label: 'Quality', path: '/quality' },
  { label: 'Contact', path: '/contact' },
]

export const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Mays Textile',
  '/about': 'About us — Mays Textile',
  '/manufacturing': 'Manufacturing — Mays Textile',
  '/quality': 'Quality — Mays Textile',
  '/contact': 'Contact — Mays Textile',
}

export const PRODUCTS = [
  'T-shirts',
  'Polo shirts',
  'Sweatshirts',
  'Hoodies',
  'Joggers',
  'Pyjamas',
]

export const SERVICES = [
  {
    number: '01',
    title: 'Garment manufacturing',
    description:
      'Full-cycle production of knitwear in your volumes and your timelines.',
  },
  {
    number: '02',
    title: 'Private label',
    description:
      'Your brand, labels, and packaging on garments we produce for you.',
  },
  {
    number: '03',
    title: 'OEM production',
    description:
      'We produce to your designs, patterns, and technical specifications.',
  },
]

export const PROCESS_STEPS = [
  { step: 'Step 1', title: 'Fabric' },
  { step: 'Step 2', title: 'Cutting' },
  { step: 'Step 3', title: 'Sewing' },
  { step: 'Step 4', title: 'Printing and finishing' },
  { step: 'Step 5', title: 'Quality control' },
  { step: 'Step 6', title: 'Export' },
]

export const METRICS = [
  { value: '[00]', label: 'Pieces per month' },
  { value: '[00]', label: 'Export countries' },
  { value: '[00]', label: 'Team members' },
  { value: '[00]', label: 'Years in production' },
]

export const ABOUT_VALUES = [
  {
    title: 'Clear communication',
    description: 'One point of contact from first sample to final shipment.',
  },
  {
    title: 'Consistent quality',
    description: 'Every order is checked at each stage before it leaves the factory.',
  },
  {
    title: 'Flexible production',
    description: 'Private label and OEM runs in volumes that fit your collection.',
  },
]

export const MANUFACTURING_STAGES = [
  {
    title: '1. Fabric',
    description: 'Sourcing and inspection of knitted fabrics.',
  },
  {
    title: '2. Cutting',
    description: 'Precise pattern cutting to your technical specifications.',
  },
  {
    title: '3. Sewing',
    description:
      'Assembly lines for T-shirts, polos, sweatshirts, hoodies, joggers, and pyjamas.',
  },
  {
    title: '4. Printing and finishing',
    description: 'Prints, embroidery, labels, pressing, and folding.',
  },
  {
    title: '5. Quality control',
    description: 'Inline and final inspection before packing.',
  },
  {
    title: '6. Export',
    description: 'Packing, documentation, and shipment to your warehouse.',
  },
]

export const QUALITY_STAGES = [
  {
    title: 'Fabric inspection',
    description: 'Incoming fabric is checked for defects and consistency.',
  },
  {
    title: 'Inline checks',
    description:
      'Inspectors review garments during sewing, not only at the end.',
  },
  {
    title: 'Final inspection',
    description: 'Finished orders are audited before packing and shipment.',
  },
]

export const CERTIFICATIONS = [
  { name: '[CERTIFICATE NAME]', issuer: '[Issuer and year]' },
  { name: '[CERTIFICATE NAME]', issuer: '[Issuer and year]' },
  { name: '[CERTIFICATE NAME]', issuer: '[Issuer and year]' },
]

export const CONTACT_INFO = {
  address: '[ADDRESS], Tashkent, Uzbekistan',
  email: '[EMAIL]',
  phone: '[PHONE]',
}

export const SOCIAL_LINKS = [
  { label: 'Telegram', href: '#telegram' },
  { label: 'Instagram', href: '#instagram' },
  { label: 'LinkedIn', href: '#linkedin' },
]
