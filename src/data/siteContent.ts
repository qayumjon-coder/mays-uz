export type PageRoute =
  | '/'
  | '/about'
  | '/products'
  | '/manufacturing'
  | '/quality'
  | '/contact'
  | '/request-quote'
  | '/404'

export type Locale = 'en' | 'ru' | 'uz'

export type ProductCategoryKey = 'all' | 'tops' | 'bottoms' | 'sleepwear'

export interface ProductItem {
  id: string
  categoryKey: Exclude<ProductCategoryKey, 'all'>
  photoLabel: string
  image: string
  gallery: [string, string, string, string]
  fabric: string
  weight: string
  sizes: string
  colors: string
  moq: string
  leadTime: string
}

export interface ProcessStageDetail {
  number: string
  id: string
  photoLabel: string
  image: string
  checkpoints: [string, string, string]
  typicalTime: string
}

export type NavRoute = Exclude<PageRoute, '/' | '/request-quote' | '/404'>

export const NAV_PATHS: NavRoute[] = [
  '/about',
  '/products',
  '/manufacturing',
  '/quality',
  '/contact',
]

export const PRODUCT_CATALOG: ProductItem[] = [
  {
    id: 't-shirts',
    categoryKey: 'tops',
    photoLabel: 'T-shirts photo',
    image: '/images/product-t-shirts.jpg',
    gallery: [
      '/images/product-t-shirts.jpg',
      '/images/detail-stitching.jpg',
      '/images/detail-fabric-weave.jpg',
      '/images/process-quality.jpg',
    ],
    fabric: '100% Combed Cotton Jersey',
    weight: '180 – 240 GSM',
    sizes: 'XS – XXL',
    colors: 'Stock + Custom Pantone',
    moq: '300 pcs / color',
    leadTime: '7–10 days',
  },
  {
    id: 'polo-shirts',
    categoryKey: 'tops',
    photoLabel: 'Polo shirts photo',
    image: '/images/product-polo-shirts.jpg',
    gallery: [
      '/images/product-polo-shirts.jpg',
      '/images/detail-stitching.jpg',
      '/images/detail-fabric-weave.jpg',
      '/images/process-finishing.jpg',
    ],
    fabric: '100% Combed Cotton Piqué',
    weight: '200 – 240 GSM',
    sizes: 'S – XXL',
    colors: 'Stock + Custom Pantone',
    moq: '300 pcs / color',
    leadTime: '7–10 days',
  },
  {
    id: 'sweatshirts',
    categoryKey: 'tops',
    photoLabel: 'Sweatshirts photo',
    image: '/images/product-sweatshirts.jpg',
    gallery: [
      '/images/product-sweatshirts.jpg',
      '/images/detail-stitching.jpg',
      '/images/product-hoodies.jpg',
      '/images/process-finishing.jpg',
    ],
    fabric: '2-Thread French Terry',
    weight: '280 – 340 GSM',
    sizes: 'XS – XXL',
    colors: 'Stock + Custom Pantone',
    moq: '300 pcs / color',
    leadTime: '7–10 days',
  },
  {
    id: 'hoodies',
    categoryKey: 'tops',
    photoLabel: 'Hoodies photo',
    image: '/images/product-hoodies.jpg',
    gallery: [
      '/images/product-hoodies.jpg',
      '/images/detail-stitching.jpg',
      '/images/process-quality.jpg',
      '/images/process-export.jpg',
    ],
    fabric: '3-Thread Brushed Fleece',
    weight: '360 – 460 GSM',
    sizes: 'XS – XXL',
    colors: 'Stock + Custom Pantone',
    moq: '300 pcs / color',
    leadTime: '7–10 days',
  },
  {
    id: 'joggers',
    categoryKey: 'bottoms',
    photoLabel: 'Joggers photo',
    image: '/images/product-joggers.jpg',
    gallery: [
      '/images/product-joggers.jpg',
      '/images/detail-stitching.jpg',
      '/images/detail-fabric-weave.jpg',
      '/images/process-sewing.jpg',
    ],
    fabric: 'French Terry / Fleece',
    weight: '300 – 400 GSM',
    sizes: 'XS – XXL',
    colors: 'Stock + Custom Pantone',
    moq: '300 pcs / color',
    leadTime: '7–10 days',
  },
  {
    id: 'pyjamas',
    categoryKey: 'sleepwear',
    photoLabel: 'Pyjamas photo',
    image: '/images/product-pyjamas.jpg',
    gallery: [
      '/images/product-pyjamas.jpg',
      '/images/detail-stitching.jpg',
      '/images/detail-fabric-weave.jpg',
      '/images/process-export.jpg',
    ],
    fabric: '100% Ring-Spun Cotton',
    weight: '160 – 190 GSM',
    sizes: 'XS – XXL',
    colors: 'Stock + Custom Pantone',
    moq: '300 sets / color',
    leadTime: '7–10 days',
  },
]

export const PROCESS_DETAILS: ProcessStageDetail[] = [
  {
    number: '01',
    id: 'fabric',
    photoLabel: 'Fabric photo',
    image: '/images/process-fabric.jpg',
    checkpoints: ['4-point fabric inspection', 'GSM & width verification', 'Shrinkage pre-test'],
    typicalTime: '2–3 days',
  },
  {
    number: '02',
    id: 'cutting',
    photoLabel: 'Cutting photo',
    image: '/images/process-cutting.jpg',
    checkpoints: ['CAD marker layout', 'Relaxation before cutting', 'Bundle numbering'],
    typicalTime: '1–2 days',
  },
  {
    number: '03',
    id: 'sewing',
    photoLabel: 'Sewing photo',
    image: '/images/process-sewing.jpg',
    checkpoints: ['Inline seam checks', 'Stitch density calibration', 'Size spec matching'],
    typicalTime: '7–12 days',
  },
  {
    number: '04',
    id: 'finishing',
    photoLabel: 'Printing and finishing photo',
    image: '/images/process-finishing.jpg',
    checkpoints: ['Print & embroidery check', 'Steam pressing', 'Label & hangtag verification'],
    typicalTime: '2–4 days',
  },
  {
    number: '05',
    id: 'quality',
    photoLabel: 'Quality control photo',
    image: '/images/process-quality.jpg',
    checkpoints: ['Measurement audit', 'Visual defect screening', 'AQL 2.5 final sign-off'],
    typicalTime: '1–2 days',
  },
  {
    number: '06',
    id: 'export',
    photoLabel: 'Export photo',
    image: '/images/process-export.jpg',
    checkpoints: ['Polybag & carton packing', 'EUR.1 / ST-1 documentation', 'Export loading'],
    typicalTime: '1–2 days',
  },
]

export const PRODUCTS = [
  'T-shirts',
  'Polo shirts',
  'Sweatshirts',
  'Hoodies',
  'Joggers',
  'Pyjamas',
]

export const METRICS = [
  { value: '85,000+', label: 'Pieces per month' },
  { value: '12+', label: 'Export countries' },
  { value: '140+', label: 'Team members' },
  { value: '8+', label: 'Years in production' },
]

export const CERTIFICATIONS = [
  { name: 'OEKO-TEX® Standard 100', issuer: 'Tested cotton yarns & reactive dyes' },
  { name: 'ISO 9001:2015', issuer: 'Production quality management system' },
  { name: 'AQL 2.5 Audit', issuer: 'Inline & pre-shipment garment inspection' },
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

export interface SiteCopy {
  nav: Record<NavRoute, string>
  titles: Record<PageRoute, string>
  common: {
    requestQuote: string
    skipToContent: string
    companyHeading: string
    contactHeading: string
    footerTagline: string
    copyright: string
    switchToLight: string
    switchToDark: string
    menu: string
    closeMenu: string
  }
  hero: {
    eyebrow: string
    headline: string
    subtitle: string
    seeHowWeWork: string
    whatWeMake: string
    scrollToExplore: string
    exitFocus: string
    focusView: string
    focusHint: string
    imgAlt: string
    exploreManufacturing: string
    ch1Eyebrow: string
    ch1Title: string
    highlights: Array<{ step: string; title: string; text: string }>
    ch2Eyebrow: string
    ch2Title: string
    garments: Array<{ title: string; spec: string }>
    ch3Eyebrow: string
    ch3Title: string
    metrics: Array<{ value: string; label: string }>
  }
  home: {
    products: string[]
    viewAllProducts: string
    productCardCta: string
    servicesEyebrow: string
    servicesTitle: string
    services: Array<{ number: string; title: string; description: string }>
    processEyebrow: string
    processTitle: string
    processSubtitle: string
    processStageCta: string
    processSteps: Array<{ step: string; title: string; description: string }>
    metricsLabels: string[]
    ctaTitle: string
    ctaSubtitle: string
  }
  productsPage: {
    eyebrow: string
    title: string
    subtitle: string
    categories: Record<ProductCategoryKey, string>
    specLabels: {
      fabric: string
      weight: string
      sizes: string
      colors: string
      moq: string
      leadTime: string
    }
    productNames: Record<string, string>
    quoteButtonPrefix: string
  }
  productDetailPage: {
    mainPhotoSuffix: string
    descriptions: Record<string, string>
    customizationTitle: string
    customizationTags: string[]
    downloadTechSheet: string
    techSheetNotice: string
    replyNote: string
    sizeChartTitle: string
    sizeChartSubtitle: string
    sizeColumnLabel: string
    measurementColumns: Record<
      Exclude<ProductCategoryKey, 'all'>,
      Array<{ header: string; placeholder: string }>
    >
    makeItYoursTitle: string
    makeItYoursCards: Array<{ number: string; title: string; description: string }>
    otherProductsTitle: string
    ctaTitleTemplate: string
  }
  processPage: {
    eyebrow: string
    title: string
    subtitle: string
    stepOf: string
    whatWeCheck: string
    typicalTimeLabel: string
    previous: string
    nextStep: string
    requestQuote: string
    steps: Array<{ title: string; description: string }>
  }
  aboutPage: {
    eyebrow: string
    title: string
    subtitle: string
    photoAlt: string
    values: Array<{ title: string; description: string }>
  }
  qualityPage: {
    eyebrow: string
    title: string
    subtitle: string
    stages: Array<{ title: string; description: string }>
    certificationsTitle: string
  }
  contactPage: {
    eyebrow: string
    title: string
    subtitle: string
    formHeading: string
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    submit: string
    sentTitle: string
    sentText: string
    sendAnother: string
    directHeading: string
    addressLabel: string
    emailFieldLabel: string
    phoneLabel: string
    workingHoursTitle: string
    workingHoursLine1: string
    workingHoursLine2: string
    messageUsTitle: string
    whatsappLabel: string
    replyTime: string
    visitUsTitle: string
    visitAddress: string
    visitCity: string
    mapLabel: string
    quotePrefill: string
    errors: {
      nameRequired: string
      emailRequired: string
      emailInvalid: string
      messageRequired: string
    }
  }
  quoteRequestPage: {
    eyebrow: string
    title: string
    subtitle: string
    aboutYouTitle: string
    nameLabel: string
    companyLabel: string
    workEmailLabel: string
    workEmailPlaceholder: string
    phoneLabel: string
    countryLabel: string
    yourOrderTitle: string
    productLabel: string
    otherProductOption: string
    quantityLabel: string
    quantityPlaceholder: string
    serviceLabel: string
    serviceOptions: [string, string, string]
    fabricLabel: string
    deliveryDateLabel: string
    techPackTitle: string
    techPackHint: string
    techPackChooseFile: string
    techPackClearFile: string
    techPackSelectedPrefix: string
    notesLabel: string
    notesPlaceholder: string
    consentLabel: string
    submitLabel: string
    replyNote: string
    sentTitle: string
    sentText: string
    sendAnother: string
    nextStepsTitle: string
    nextSteps: Array<{ number: string; title: string; description: string }>
    preferToTalkTitle: string
    telegramPrefix: string
    phonePrefix: string
    emailPrefix: string
    errors: {
      nameRequired: string
      emailRequired: string
      emailInvalid: string
      consentRequired: string
    }
  }
  notFoundPage: {
    title: string
    subtitle: string
    backHome: string
  }
}

export const SITE_COPY: Record<Locale, SiteCopy> = {
  en: {
    nav: {
      '/about': 'About us',
      '/products': 'Products',
      '/manufacturing': 'Manufacturing',
      '/quality': 'Quality',
      '/contact': 'Contact',
    },
    titles: {
      '/': 'Mays Textile',
      '/about': 'About us — Mays Textile',
      '/products': 'Products — Mays Textile',
      '/manufacturing': 'Process — Mays Textile',
      '/quality': 'Quality — Mays Textile',
      '/contact': 'Contact — Mays Textile',
      '/request-quote': 'Request a quote — Mays Textile',
      '/404': '404 — Mays Textile',
    },
    common: {
      requestQuote: 'Request a quote',
      skipToContent: 'Skip to main content',
      companyHeading: 'Company',
      contactHeading: 'Contact',
      footerTagline: 'Apparel manufacturing partner in Tashkent, Uzbekistan.',
      copyright: '© 2026 Mays Textile. All rights reserved.',
      switchToLight: 'Light theme',
      switchToDark: 'Dark theme',
      menu: 'Menu',
      closeMenu: 'Close menu',
    },
    hero: {
      eyebrow: 'Apparel manufacturer in Tashkent, Uzbekistan',
      headline: 'Your trusted apparel manufacturing partner',
      subtitle:
        'Knitwear for international brands and retailers. From fabric to finished garment, with private label and OEM production.',
      seeHowWeWork: 'See how we work',
      whatWeMake: 'What we make',
      scrollToExplore: 'Scroll to explore ↓',
      exitFocus: 'Exit focus ↓',
      focusView: 'Focus view',
      focusHint: 'Scroll to explore · Esc to exit',
      imgAlt: 'Rows of industrial Brother sewing machines at Mays Textile workshop',
      exploreManufacturing: 'Explore manufacturing',
      ch1Eyebrow: '01 · Inside Mays Textile · Tashkent',
      ch1Title:
        'Every meter checked before cutting, every garment audited before export',
      highlights: [
        {
          step: '01',
          title: 'Fabric & Inspection',
          text: 'Long-staple cotton jersey, pique, French terry, and fleece verified on 4-point inspection frames.',
        },
        {
          step: '02',
          title: 'Precision Production',
          text: 'Automated CAD pattern cutting, modular sewing lines, and ROQ/MHM multi-color screen printing.',
        },
        {
          step: '03',
          title: 'Export Readiness',
          text: 'Inline quality audits, AQL final inspection, custom trims, and export logistics from Tashkent.',
        },
      ],
      ch2Eyebrow: '02 · Core Knitwear Lines',
      ch2Title: 'Six knitwear categories engineered for private label & OEM',
      garments: [
        { title: 'T-Shirts', spec: 'Combed jersey · Crew & V-neck' },
        { title: 'Polo Shirts', spec: 'Lacoste pique · Ribbed collars' },
        { title: 'Sweatshirts', spec: 'Loopback cotton & fleece' },
        { title: 'Hoodies', spec: 'Heavyweight French terry' },
        { title: 'Joggers', spec: 'Reinforced seams & drawstring' },
        { title: 'Pyjamas', spec: 'Soft ring-spun knitwear sets' },
      ],
      ch3Eyebrow: '03 · Scale & Export Readiness',
      ch3Title: 'Built for international brands and reliable seasonal reorders',
      metrics: [
        { value: '5,000+ m²', label: 'Integrated production floor' },
        { value: '300+', label: 'Skilled sewing & QC operators' },
        { value: '4-point', label: 'Raw fabric inspection standard' },
        { value: 'AQL', label: 'Final export lot audit' },
      ],
    },
    home: {
      products: PRODUCTS,
      viewAllProducts: 'All products',
      productCardCta: 'View details',
      servicesEyebrow: 'Services',
      servicesTitle: 'Three ways to work with us',
      services: [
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
      ],
      processEyebrow: 'Process',
      processTitle: 'From fabric to shipment',
      processSubtitle:
        'Every order follows six controlled stages inside our Tashkent facility, with inspection checkpoints before moving forward.',
      processStageCta: 'Open stage',
      processSteps: [
        {
          step: 'Step 1',
          title: 'Fabric',
          description:
            'Sourcing knitted jersey, pique, French terry, and fleece, verified on 4-point inspection frames before cutting.',
        },
        {
          step: 'Step 2',
          title: 'Cutting',
          description:
            'Automated CAD nesting and precision cutting matched to your graded patterns and shrinkage allowance.',
        },
        {
          step: 'Step 3',
          title: 'Sewing',
          description:
            'Modular industrial sewing lines configured for knitwear seams, ribbing, and consistent stitch tension.',
        },
        {
          step: 'Step 4',
          title: 'Printing and finishing',
          description:
            'Multi-color screen printing, embroidery, custom woven labels, steam pressing, and retail-ready folding.',
        },
        {
          step: 'Step 5',
          title: 'Quality control',
          description:
            'Inline sewing checks paired with final AQL lot audits for measurements, colorfastness, and workmanship.',
        },
        {
          step: 'Step 6',
          title: 'Export',
          description:
            'Barcode tagging, carton packing, export documentation, and coordinated freight from Tashkent.',
        },
      ],
      metricsLabels: [
        'Pieces per month',
        'Export countries',
        'Team members',
        'Years in production',
      ],
      ctaTitle: 'Let’s make your next collection.',
      ctaSubtitle: 'Send us your specifications and we will reply with a quote.',
    },
    productsPage: {
      eyebrow: 'Products',
      title: 'Knitwear built to your specification',
      subtitle:
        'Choose a category to see typical fabrics, sizes, and order terms.',
      categories: {
        all: 'All',
        tops: 'Tops',
        bottoms: 'Bottoms',
        sleepwear: 'Sleepwear',
      },
      specLabels: {
        fabric: 'Fabric',
        weight: 'Weight',
        sizes: 'Sizes',
        colors: 'Colors',
        moq: 'Minimum order',
        leadTime: 'Sample lead time',
      },
      productNames: {
        't-shirts': 'T-shirts',
        'polo-shirts': 'Polo shirts',
        sweatshirts: 'Sweatshirts',
        hoodies: 'Hoodies',
        joggers: 'Joggers',
        pyjamas: 'Pyjamas',
      },
      quoteButtonPrefix: 'Request a quote for',
    },
    productDetailPage: {
      mainPhotoSuffix: 'main photo',
      descriptions: {
        't-shirts':
          '[PRODUCT DESCRIPTION: one or two sentences about the t-shirt, its combed cotton jersey, and typical use.]',
        'polo-shirts':
          '[PRODUCT DESCRIPTION: one or two sentences about the polo shirt, its pique fabric, collar construction, and typical use.]',
        sweatshirts:
          '[PRODUCT DESCRIPTION: one or two sentences about the sweatshirt, its loopback or brushed fleece fabric, and typical use.]',
        hoodies:
          '[PRODUCT DESCRIPTION: one or two sentences about the hoodie, its fabric, and typical use.]',
        joggers:
          '[PRODUCT DESCRIPTION: one or two sentences about the joggers, their fabric, seams, and typical use.]',
        pyjamas:
          '[PRODUCT DESCRIPTION: one or two sentences about the pyjamas, their soft knit fabric, and typical use.]',
      },
      customizationTitle: 'Available customization',
      customizationTags: [
        'Private label',
        'Custom print',
        'Embroidery',
        'Custom labels',
      ],
      downloadTechSheet: 'Download tech sheet (PDF)',
      techSheetNotice:
        'Tech sheets are prepared per specification — request a quote and we will send the full PDF.',
      replyNote: 'We reply after reviewing your specifications. Within 1 business day',
      sizeChartTitle: 'Size chart',
      sizeChartSubtitle: 'Measurements in [CM / INCHES].',
      sizeColumnLabel: 'Size',
      measurementColumns: {
        tops: [
          { header: 'Chest', placeholder: '[CHEST]' },
          { header: 'Length', placeholder: '[LENGTH]' },
          { header: 'Sleeve', placeholder: '[SLEEVE]' },
        ],
        bottoms: [
          { header: 'Waist', placeholder: '[WAIST]' },
          { header: 'Hip', placeholder: '[HIP]' },
          { header: 'Inseam', placeholder: '[INSEAM]' },
        ],
        sleepwear: [
          { header: 'Chest', placeholder: '[CHEST]' },
          { header: 'Waist', placeholder: '[WAIST]' },
          { header: 'Length', placeholder: '[LENGTH]' },
        ],
      },
      makeItYoursTitle: 'Make it yours',
      makeItYoursCards: [
        {
          number: '01',
          title: 'Private label',
          description:
            'Your brand labels, hang tags, and packaging.',
        },
        {
          number: '02',
          title: 'Printing and embroidery',
          description:
            'Screen print, embroidery, and other decoration.',
        },
        {
          number: '03',
          title: 'Made to your specification',
          description:
            'Produced to your patterns and technical pack.',
        },
      ],
      otherProductsTitle: 'Other products',
      ctaTitleTemplate: 'Ready to order {product}?',
    },
    processPage: {
      eyebrow: 'Process',
      title: 'From fabric to shipment, step by step',
      subtitle: 'Scroll to move through each stage of production.',
      stepOf: 'Step {current} of {total}',
      whatWeCheck: 'What we check',
      typicalTimeLabel: 'Typical time:',
      previous: 'Previous',
      nextStep: 'Next step',
      requestQuote: 'Request a quote',
      steps: [
        {
          title: 'Fabric',
          description:
            'Sourcing and inspection of knitted fabrics before they reach the cutting table.',
        },
        {
          title: 'Cutting',
          description:
            'Pattern cutting to your technical specifications.',
        },
        {
          title: 'Sewing',
          description:
            'Garments are assembled on sewing lines according to your technical pack.',
        },
        {
          title: 'Printing and finishing',
          description:
            'Prints, embroidery, labels, pressing, and folding.',
        },
        {
          title: 'Quality control',
          description:
            'Inline and final inspection against your specifications.',
        },
        {
          title: 'Export',
          description:
            'Packing, documents, and shipment to your warehouse.',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'About us',
      title: 'Making apparel for brands that value reliability',
      subtitle:
        'Mays Textile is a knitwear manufacturer based in Tashkent, Uzbekistan, working with international brands and retailers.',
      photoAlt: 'Textile finishing and steam machinery on the factory floor',
      values: [
        {
          title: 'Clear communication',
          description:
            'One point of contact from first sample to final shipment.',
        },
        {
          title: 'Consistent quality',
          description:
            'Every order is checked at each stage before it leaves the factory.',
        },
        {
          title: 'Flexible production',
          description:
            'Private label and OEM runs in volumes that fit your collection.',
        },
      ],
    },
    qualityPage: {
      eyebrow: 'Quality and certifications',
      title: 'Quality is checked at every stage',
      subtitle:
        'We inspect fabric, cutting, sewing, and finished garments against your specifications.',
      stages: [
        {
          title: 'Fabric inspection',
          description:
            'Incoming fabric is checked for defects and consistency.',
        },
        {
          title: 'Inline checks',
          description:
            'Inspectors review garments during sewing, not only at the end.',
        },
        {
          title: 'Final inspection',
          description:
            'Finished orders are audited before packing and shipment.',
        },
      ],
      certificationsTitle: 'Certifications',
    },
    contactPage: {
      eyebrow: 'Contact us',
      title: 'Tell us about your next collection',
      subtitle:
        'Send your specifications and quantities, and we will reply with a quote.',
      formHeading: 'Send a message',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'name@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Products, quantities, timeline',
      submit: 'Send request',
      sentTitle: 'Inquiry prepared',
      sentText:
        'Thank you for reaching out. Your specifications are ready — please connect this form to your backend or email directly at',
      sendAnother: 'Send another message',
      directHeading: 'Direct contact',
      addressLabel: 'Address',
      emailFieldLabel: 'Email',
      phoneLabel: 'Phone',
      workingHoursTitle: 'Working hours',
      workingHoursLine1: 'Mon – Sat, 09:00 – 18:00',
      workingHoursLine2: 'Tashkent (UTC+5)',
      messageUsTitle: 'Message us',
      whatsappLabel: 'WhatsApp',
      replyTime: 'Within 1 business day',
      visitUsTitle: 'Visit us',
      visitAddress: '[ADDRESS]',
      visitCity: 'Tashkent, Uzbekistan',
      mapLabel: 'Map',
      quotePrefill: 'Quote request for: {product}',
      errors: {
        nameRequired: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please enter your products, quantities, or timeline.',
      },
    },
    quoteRequestPage: {
      eyebrow: 'Request a quote',
      title: 'Tell us what you want to make',
      subtitle:
        'Fill in what you know. You can send the rest later.',
      aboutYouTitle: 'About you',
      nameLabel: 'Name',
      companyLabel: 'Company',
      workEmailLabel: 'Work email',
      workEmailPlaceholder: 'name@company.com',
      phoneLabel: 'Phone (optional)',
      countryLabel: 'Country',
      yourOrderTitle: 'Your order',
      productLabel: 'Product',
      otherProductOption: 'Other',
      quantityLabel: 'Estimated quantity',
      quantityPlaceholder: 'e.g. 500',
      serviceLabel: 'Service',
      serviceOptions: [
        'Private label',
        'Made to my specification',
        'Not sure yet',
      ],
      fabricLabel: 'Fabric (optional)',
      deliveryDateLabel: 'Target delivery date',
      techPackTitle: 'Upload your tech pack (optional)',
      techPackHint: 'PDF, AI, or PNG, up to 25 MB',
      techPackChooseFile: 'Choose file',
      techPackClearFile: 'Remove',
      techPackSelectedPrefix: 'Selected:',
      notesLabel: 'Anything else we should know',
      notesPlaceholder: 'Fabric, colors, deadlines, target market',
      consentLabel: 'I agree to be contacted about this request.',
      submitLabel: 'Send request',
      replyNote: 'We reply after reviewing your specifications. Within 1 business day',
      sentTitle: 'Quote request prepared',
      sentText:
        'Thank you. Your quote request is ready — please connect this form to your backend or send directly to',
      sendAnother: 'Prepare another request',
      nextStepsTitle: 'What happens next',
      nextSteps: [
        {
          number: '01',
          title: 'We review your request',
          description:
            'We check your specifications and may ask follow-up questions.',
        },
        {
          number: '02',
          title: 'You receive a quote',
          description: 'Within 1 business day',
        },
        {
          number: '03',
          title: 'Sample and production',
          description: '',
        },
      ],
      preferToTalkTitle: 'Prefer to talk?',
      telegramPrefix: 'Telegram:',
      phonePrefix: 'Phone:',
      emailPrefix: 'Email:',
      errors: {
        nameRequired: 'Please enter your name.',
        emailRequired: 'Please enter your work email address.',
        emailInvalid: 'Please enter a valid email address.',
        consentRequired: 'Please agree to be contacted about this request.',
      },
    },
    notFoundPage: {
      title: 'This page doesn’t exist',
      subtitle: 'The link may be broken, or the page may have moved.',
      backHome: 'Back to home',
    },
  },
  ru: {
    nav: {
      '/about': 'О нас',
      '/products': 'Продукция',
      '/manufacturing': 'Производство',
      '/quality': 'Качество',
      '/contact': 'Контакты',
    },
    titles: {
      '/': 'Mays Textile',
      '/about': 'О нас — Mays Textile',
      '/products': 'Продукция — Mays Textile',
      '/manufacturing': 'Процесс — Mays Textile',
      '/quality': 'Качество — Mays Textile',
      '/contact': 'Контакты — Mays Textile',
      '/request-quote': 'Запросить расчёт — Mays Textile',
      '/404': '404 — Mays Textile',
    },
    common: {
      requestQuote: 'Запросить расчёт',
      skipToContent: 'Перейти к основному содержанию',
      companyHeading: 'Компания',
      contactHeading: 'Контакты',
      footerTagline: 'Производитель трикотажной одежды в Ташкенте, Узбекистан.',
      copyright: '© 2026 Mays Textile. Все права защищены.',
      switchToLight: 'Светлая тема',
      switchToDark: 'Тёмная тема',
      menu: 'Меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      eyebrow: 'Производитель одежды в Ташкенте, Узбекистан',
      headline: 'Ваш надёжный партнёр по пошиву одежды',
      subtitle:
        'Трикотаж для международных брендов и ритейлеров. От полотна до готового изделия, по модели private label и OEM.',
      seeHowWeWork: 'Как мы работаем',
      whatWeMake: 'Что мы производим',
      scrollToExplore: 'Листайте вниз ↓',
      exitFocus: 'Выйти из обзора ↓',
      focusView: 'Режим обзора',
      focusHint: 'Листайте дальше · Esc для выхода',
      imgAlt: 'Ряды промышленных швейных машин Brother в цеху Mays Textile',
      exploreManufacturing: 'О производстве',
      ch1Eyebrow: '01 · Внутри Mays Textile · Ташкент',
      ch1Title:
        'Проверяем каждый метр ткани до раскроя и каждое изделие перед экспортом',
      highlights: [
        {
          step: '01',
          title: 'Ткань и инспекция',
          text: 'Хлопковый кулир, пике, футер и флис проверяются по 4-балльной системе контроля.',
        },
        {
          step: '02',
          title: 'Точное производство',
          text: 'Автоматический CAD-раскрой, модульные швейные линии и многоцветная печать ROQ/MHM.',
        },
        {
          step: '03',
          title: 'Готовность к экспорту',
          text: 'Межоперационный и финальный AQL-контроль, брендовая фурнитура и экспортная логистика из Ташкента.',
        },
      ],
      ch2Eyebrow: '02 · Основные линейки трикотажа',
      ch2Title: 'Шесть категорий изделий для private label и OEM-заказов',
      garments: [
        { title: 'Футболки', spec: 'Гребенная кулирная гладь · Круглый и V-вырез' },
        { title: 'Поло', spec: 'Пике лакост · Вязаный воротник' },
        { title: 'Свитшоты', spec: 'Двухнитка и трёхнитка футер' },
        { title: 'Худи', spec: 'Плотный футер с начёсом и петля' },
        { title: 'Джоггеры', spec: 'Усиленные швы и шнурок' },
        { title: 'Пижамы', spec: 'Мягкий трикотаж кольцевого прядения' },
      ],
      ch3Eyebrow: '03 · Масштаб и стандарты экспорта',
      ch3Title:
        'Создано для международных брендов и стабильных повторных тиражей',
      metrics: [
        { value: '5,000+ m²', label: 'Единая производственная площадь' },
        { value: '300+', label: 'Швей и контролёров ОТК' },
        { value: '4-point', label: 'Стандарт проверки полотна' },
        { value: 'AQL', label: 'Финальный аудит партии' },
      ],
    },
    home: {
      products: [
        'Футболки',
        'Поло',
        'Свитшоты',
        'Худи',
        'Джоггеры',
        'Пижамы',
      ],
      viewAllProducts: 'Вся продукция',
      productCardCta: 'Подробнее',
      servicesEyebrow: 'Услуги',
      servicesTitle: 'Три формата сотрудничества',
      services: [
        {
          number: '01',
          title: 'Пошив партий',
          description:
            'Полный цикл производства трикотажа в ваших объёмах и точно в срок.',
        },
        {
          number: '02',
          title: 'Private label',
          description:
            'Ваш бренд, бирки и упаковка на изделиях, которые мы производим для вас.',
        },
        {
          number: '03',
          title: 'OEM-производство',
          description:
            'Производим строго по вашим лекалам, дизайну и техническому заданию.',
        },
      ],
      processEyebrow: 'Процесс',
      processTitle: 'От полотна до отгрузки',
      processSubtitle:
        'Каждый заказ проходит шесть контролируемых этапов на нашей фабрике в Ташкенте с проверкой перед переходом на следующий шаг.',
      processStageCta: 'Открыть этап',
      processSteps: [
        {
          step: 'Шаг 1',
          title: 'Полотно',
          description:
            'Закупка кулирки, пике и футера с обязательной проверкой на 4-балльных браковочных столах до раскроя.',
        },
        {
          step: 'Шаг 2',
          title: 'Раскрой',
          description:
            'Автоматизированная CAD-раскладка и точный раскрой по вашей размерной сетке и нормам усадки.',
        },
        {
          step: 'Шаг 3',
          title: 'Пошив',
          description:
            'Модульные швейные линии, настроенные под трикотажные швы, обработку горловины и стабильную строчку.',
        },
        {
          step: 'Шаг 4',
          title: 'Печать и отделка',
          description:
            'Многоцветная шелкография, вышивка, вшивные бирки, влажно-тепловая обработка и упаковка.',
        },
        {
          step: 'Шаг 5',
          title: 'Контроль качества',
          description:
            'Межоперационная проверка и финальный AQL-аудит партии по замерам, цвету и качеству швов.',
        },
        {
          step: 'Шаг 6',
          title: 'Экспорт',
          description:
            'Маркировка штрих-кодами, упаковка в короба, экспортные документы и отправка из Ташкента.',
        },
      ],
      metricsLabels: [
        'Изделий в месяц',
        'Стран экспорта',
        'Сотрудников в команде',
        'Лет в производстве',
      ],
      ctaTitle: 'Создадим вашу следующую коллекцию.',
      ctaSubtitle:
        'Отправьте техническое задание, и мы подготовим расчёт стоимости.',
    },
    productsPage: {
      eyebrow: 'Продукция',
      title: 'Трикотаж по вашим спецификациям',
      subtitle:
        'Выберите категорию, чтобы увидеть ткани, размерные сетки и условия заказа.',
      categories: {
        all: 'Все',
        tops: 'Верх',
        bottoms: 'Низ',
        sleepwear: 'Для сна',
      },
      specLabels: {
        fabric: 'Ткань',
        weight: 'Плотность',
        sizes: 'Размеры',
        colors: 'Цвета',
        moq: 'Минимальный заказ',
        leadTime: 'Срок образца',
      },
      productNames: {
        't-shirts': 'Футболки',
        'polo-shirts': 'Поло',
        sweatshirts: 'Свитшоты',
        hoodies: 'Худи',
        joggers: 'Джоггеры',
        pyjamas: 'Пижамы',
      },
      quoteButtonPrefix: 'Запросить расчёт:',
    },
    productDetailPage: {
      mainPhotoSuffix: 'основное фото',
      descriptions: {
        't-shirts':
          '[PRODUCT DESCRIPTION: одно-два предложения о футболке, полотне и типичном применении.]',
        'polo-shirts':
          '[PRODUCT DESCRIPTION: одно-два предложения о поло, ткани пике и типичном применении.]',
        sweatshirts:
          '[PRODUCT DESCRIPTION: одно-два предложения о свитшоте, футере и типичном применении.]',
        hoodies:
          '[PRODUCT DESCRIPTION: одно-два предложения о худи, ткани и типичном применении.]',
        joggers:
          '[PRODUCT DESCRIPTION: одно-два предложения о джоггерах, ткани и типичном применении.]',
        pyjamas:
          '[PRODUCT DESCRIPTION: одно-два предложения о пижамах, мягком трикотаже и типичном применении.]',
      },
      customizationTitle: 'Доступная кастомизация',
      customizationTags: [
        'Private label',
        'Печать на изделиях',
        'Вышивка',
        'Индивидуальные бирки',
      ],
      downloadTechSheet: 'Скачать техлист (PDF)',
      techSheetNotice:
        'Технические листы формируются под спецификацию — отправьте запрос, и мы вышлем полный PDF.',
      replyNote:
        'Мы ответим после изучения ваших спецификаций. Within 1 business day',
      sizeChartTitle: 'Размерная сетка',
      sizeChartSubtitle: 'Измерения в [CM / INCHES].',
      sizeColumnLabel: 'Размер',
      measurementColumns: {
        tops: [
          { header: 'Грудь', placeholder: '[CHEST]' },
          { header: 'Длина', placeholder: '[LENGTH]' },
          { header: 'Рукав', placeholder: '[SLEEVE]' },
        ],
        bottoms: [
          { header: 'Талия', placeholder: '[WAIST]' },
          { header: 'Бёдра', placeholder: '[HIP]' },
          { header: 'Внутр. шов', placeholder: '[INSEAM]' },
        ],
        sleepwear: [
          { header: 'Грудь', placeholder: '[CHEST]' },
          { header: 'Талия', placeholder: '[WAIST]' },
          { header: 'Длина', placeholder: '[LENGTH]' },
        ],
      },
      makeItYoursTitle: 'Адаптация под ваш бренд',
      makeItYoursCards: [
        {
          number: '01',
          title: 'Private label',
          description:
            'Бирки вашего бренда, навесные ярлыки и упаковка.',
        },
        {
          number: '02',
          title: 'Печать и вышивка',
          description:
            'Шелкография, вышивка и другие виды декора.',
        },
        {
          number: '03',
          title: 'По вашему техзаданию',
          description:
            'Пошив по вашим лекалам и tech pack.',
        },
      ],
      otherProductsTitle: 'Другая продукция',
      ctaTitleTemplate: 'Готовы заказать: {product}?',
    },
    processPage: {
      eyebrow: 'Процесс',
      title: 'От полотна до отгрузки, шаг за шагом',
      subtitle: 'Листайте вниз, чтобы пройти все этапы производства.',
      stepOf: 'Шаг {current} из {total}',
      whatWeCheck: 'Что мы проверяем',
      typicalTimeLabel: 'Срок этапа:',
      previous: 'Назад',
      nextStep: 'Следующий шаг',
      requestQuote: 'Запросить расчёт',
      steps: [
        {
          title: 'Полотно',
          description:
            'Закупка и проверка трикотажных полотен перед раскройным столом.',
        },
        {
          title: 'Раскрой',
          description:
            'Раскрой по вашим техническим спецификациям.',
        },
        {
          title: 'Пошив',
          description:
            'Изделия собираются на швейных линиях согласно вашему tech pack.',
        },
        {
          title: 'Печать и отделка',
          description:
            'Принты, вышивка, бирки, влажно-тепловая обработка и упаковка.',
        },
        {
          title: 'Контроль качества',
          description:
            'Межоперационная и финальная инспекция по вашим стандартам.',
        },
        {
          title: 'Экспорт',
          description:
            'Упаковка, документы и доставка до вашего склада.',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'О нас',
      title: 'Шьём одежду для брендов, ценящих надёжность',
      subtitle:
        'Mays Textile — производитель трикотажной одежды из Ташкента, работающий с международными брендами и ритейлерами.',
      photoAlt: 'Отделочное и паровое оборудование на фабрике',
      values: [
        {
          title: 'Понятная коммуникация',
          description:
            'Единый контакт от согласования первого образца до отгрузки партии.',
        },
        {
          title: 'Стабильное качество',
          description:
            'Каждая партия проходит проверку на всех этапах до выхода с фабрики.',
        },
        {
          title: 'Гибкое производство',
          description:
            'Тиражи private label и OEM в объёмах под задачи вашей коллекции.',
        },
      ],
    },
    qualityPage: {
      eyebrow: 'Качество и сертификаты',
      title: 'Качество проверяется на каждом этапе',
      subtitle:
        'Контролируем полотно, раскрой, пошив и готовые изделия по вашим стандартам.',
      stages: [
        {
          title: 'Проверка полотна',
          description:
            'Входной контроль ткани на дефекты и соответствие плотности.',
        },
        {
          title: 'Межоперационный контроль',
          description:
            'Контролёры проверяют изделия в процессе пошива, а не только на финише.',
        },
        {
          title: 'Финальная инспекция',
          description:
            'Готовая партия проходит аудит перед упаковкой и отгрузкой.',
        },
      ],
      certificationsTitle: 'Сертификаты',
    },
    contactPage: {
      eyebrow: 'Контакты',
      title: 'Расскажите о вашей новой коллекции',
      subtitle:
        'Отправьте параметры и тираж, и мы подготовим коммерческое предложение.',
      formHeading: 'Отправить сообщение',
      nameLabel: 'Имя',
      namePlaceholder: 'Ваше имя',
      emailLabel: 'Email',
      emailPlaceholder: 'name@company.com',
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Изделия, тиражи и сроки',
      submit: 'Отправить запрос',
      sentTitle: 'Заявка подготовлена',
      sentText:
        'Спасибо за обращение. Данные готовы к отправке — подключите форму к серверу или напишите напрямую на',
      sendAnother: 'Отправить ещё одно сообщение',
      directHeading: 'Прямые контакты',
      addressLabel: 'Адрес',
      emailFieldLabel: 'Email',
      phoneLabel: 'Телефон',
      workingHoursTitle: 'Режим работы',
      workingHoursLine1: 'Mon – Sat, 09:00 – 18:00',
      workingHoursLine2: 'Tashkent (UTC+5)',
      messageUsTitle: 'Напишите нам',
      whatsappLabel: 'WhatsApp',
      replyTime: 'Within 1 business day',
      visitUsTitle: 'Посетите нас',
      visitAddress: '[ADDRESS]',
      visitCity: 'Ташкент, Узбекистан',
      mapLabel: 'Карта',
      quotePrefill: 'Запрос расчёта на: {product}',
      errors: {
        nameRequired: 'Пожалуйста, введите ваше имя.',
        emailRequired: 'Пожалуйста, укажите email.',
        emailInvalid: 'Пожалуйста, введите корректный email.',
        messageRequired: 'Укажите изделия, количество или сроки.',
      },
    },
    quoteRequestPage: {
      eyebrow: 'Запросить расчёт',
      title: 'Расскажите, что вы хотите пошить',
      subtitle:
        'Заполните то, что уже известно. Остальные детали можно прислать позже.',
      aboutYouTitle: 'О вас',
      nameLabel: 'Имя',
      companyLabel: 'Компания',
      workEmailLabel: 'Рабочий email',
      workEmailPlaceholder: 'name@company.com',
      phoneLabel: 'Телефон (необязательно)',
      countryLabel: 'Страна',
      yourOrderTitle: 'Ваш заказ',
      productLabel: 'Продукт',
      otherProductOption: 'Другое',
      quantityLabel: 'Ориентировочный тираж',
      quantityPlaceholder: 'например, 500',
      serviceLabel: 'Формат работы',
      serviceOptions: [
        'Private label',
        'По моему техзаданию',
        'Пока не определились',
      ],
      fabricLabel: 'Ткань (необязательно)',
      deliveryDateLabel: 'Желаемая дата отгрузки',
      techPackTitle: 'Загрузите tech pack (необязательно)',
      techPackHint: 'PDF, AI или PNG, до 25 MB',
      techPackChooseFile: 'Выбрать файл',
      techPackClearFile: 'Удалить',
      techPackSelectedPrefix: 'Выбран файл:',
      notesLabel: 'Дополнительные детали',
      notesPlaceholder: 'Ткань, цвета, сроки, целевой рынок',
      consentLabel: 'Я согласен на связь со мной по данному запросу.',
      submitLabel: 'Отправить запрос',
      replyNote:
        'Мы ответим после изучения ваших спецификаций. Within 1 business day',
      sentTitle: 'Запрос расчёта подготовлен',
      sentText:
        'Спасибо. Заявка готова — подключите форму к серверу или отправьте напрямую на',
      sendAnother: 'Создать новый запрос',
      nextStepsTitle: 'Что происходит дальше',
      nextSteps: [
        {
          number: '01',
          title: 'Мы изучаем ваш запрос',
          description:
            'Проверяем спецификации и при необходимости задаём уточняющие вопросы.',
        },
        {
          number: '02',
          title: 'Вы получаете расчёт',
          description: 'Within 1 business day',
        },
        {
          number: '03',
          title: 'Образец и производство',
          description: '',
        },
      ],
      preferToTalkTitle: 'Удобнее обсудить лично?',
      telegramPrefix: 'Telegram:',
      phonePrefix: 'Телефон:',
      emailPrefix: 'Email:',
      errors: {
        nameRequired: 'Пожалуйста, введите ваше имя.',
        emailRequired: 'Пожалуйста, укажите рабочий email.',
        emailInvalid: 'Пожалуйста, введите корректный email.',
        consentRequired: 'Подтвердите согласие на обратную связь.',
      },
    },
    notFoundPage: {
      title: 'Страница не найдена',
      subtitle: 'Возможно, ссылка устарела или страница была перемещена.',
      backHome: 'На главную',
    },
  },
  uz: {
    nav: {
      '/about': 'Biz haqimizda',
      '/products': 'Mahsulotlar',
      '/manufacturing': 'Ishlab chiqarish',
      '/quality': 'Sifat',
      '/contact': 'Aloqa',
    },
    titles: {
      '/': 'Mays Textile',
      '/about': 'Biz haqimizda — Mays Textile',
      '/products': 'Mahsulotlar — Mays Textile',
      '/manufacturing': 'Jarayon — Mays Textile',
      '/quality': 'Sifat — Mays Textile',
      '/contact': 'Aloqa — Mays Textile',
      '/request-quote': 'Narx so‘rash — Mays Textile',
      '/404': '404 — Mays Textile',
    },
    common: {
      requestQuote: 'Narx so‘rash',
      skipToContent: 'Asosiy mazmunga o‘tish',
      companyHeading: 'Kompaniya',
      contactHeading: 'Aloqa',
      footerTagline: 'Toshkentdagi trikotaj kiyimlar ishlab chiqarish hamkori.',
      copyright: '© 2026 Mays Textile. Barcha huquqlar himoyalangan.',
      switchToLight: 'Yorug‘ rejim',
      switchToDark: 'Tungi rejim',
      menu: 'Menyu',
      closeMenu: 'Menyuni yopish',
    },
    hero: {
      eyebrow: 'Toshkent, O‘zbekistondagi tikuvchilik fabrikasi',
      headline: 'Ishonchli kiyim-kechak ishlab chiqarish hamkoringiz',
      subtitle:
        'Xalqaro brendlar va riteylerlar uchun trikotaj. Matodan tayyor mahsulotgacha, private label va OEM tartibida.',
      seeHowWeWork: 'Qanday ishlaymiz',
      whatWeMake: 'Nimalar tikamiz',
      scrollToExplore: 'Pastga aylantiring ↓',
      exitFocus: 'Ko‘rishdan chiqish ↓',
      focusView: 'Fokus ko‘rinish',
      focusHint: 'Davom eting · Chiqish uchun Esc',
      imgAlt: 'Mays Textile sexidagi Brother sanoat tikuv mashinalari qatori',
      exploreManufacturing: 'Ishlab chiqarish haqida',
      ch1Eyebrow: '01 · Mays Textile ichida · Toshkent',
      ch1Title:
        'Bichishdan oldin har bir metr mato, eksportdan oldin har bir kiyim tekshiriladi',
      highlights: [
        {
          step: '01',
          title: 'Mato va nazorat',
          text: 'Paxtali kulir, pike, futer va flis 4-balli tekshiruv dastgohlarida nazorat qilinadi.',
        },
        {
          step: '02',
          title: 'Aniq ishlab chiqarish',
          text: 'Avtomatlashtirilgan CAD bichish, modulli tikuv liniyalari va ROQ/MHM ko‘p rangli bosma.',
        },
        {
          step: '03',
          title: 'Eksportga tayyorlik',
          text: 'Oraliq sifat auditi, AQL yakuniy nazorat, maxsus furnitura va Toshkentdan eksport logistikasi.',
        },
      ],
      ch2Eyebrow: '02 · Asosiy trikotaj yo‘nalishlari',
      ch2Title: 'Private label va OEM uchun 6 ta asosiy mahsulot toifasi',
      garments: [
        { title: 'Futbolkalar', spec: 'Taralgan kulir · Dumaloq va V-yoqa' },
        { title: 'Polo ko‘ylaklar', spec: 'Lakost pike · To‘qilgan yoqa' },
        { title: 'Svitshotlar', spec: 'Ikki ipli va uch ipli futer' },
        { title: 'Xudilar', spec: 'Qalin futer va flis' },
        { title: 'Joggerlar', spec: 'Mustahkam chok va bog‘ich' },
        { title: 'Pijamalar', spec: 'Yumshoq ring-spun trikotaj to‘plamlar' },
      ],
      ch3Eyebrow: '03 · Quvvat va eksport standarti',
      ch3Title:
        'Xalqaro brendlar va barqaror mavsumiy buyurtmalar uchun qurilgan',
      metrics: [
        { value: '5,000+ m²', label: 'Yaxlit ishlab chiqarish maydoni' },
        { value: '300+', label: 'Malakali tikuv va OTK xodimlari' },
        { value: '4-point', label: 'Xom mato tekshiruvi standarti' },
        { value: 'AQL', label: 'Yakuniy eksport partiya auditi' },
      ],
    },
    home: {
      products: [
        'Futbolkalar',
        'Polo ko‘ylaklar',
        'Svitshotlar',
        'Xudilar',
        'Joggerlar',
        'Pijamalar',
      ],
      viewAllProducts: 'Barcha mahsulotlar',
      productCardCta: 'Batafsil',
      servicesEyebrow: 'Xizmatlar',
      servicesTitle: 'Hamkorlikning uchta usuli',
      services: [
        {
          number: '01',
          title: 'Kiyim ishlab chiqarish',
          description:
            'Sizning hajm va muddatlaringizda to‘liq siklli trikotaj ishlab chiqarish.',
        },
        {
          number: '02',
          title: 'Private label',
          description:
            'Biz tikib beradigan mahsulotlarda sizning brendingiz, yorliq va qadoqlash.',
        },
        {
          number: '03',
          title: 'OEM ishlab chiqarish',
          description:
            'Sizning dizayn, andoza va texnik topshiriqlaringiz asosida tayyorlaymiz.',
        },
      ],
      processEyebrow: 'Jarayon',
      processTitle: 'Matodan jo‘natishgacha',
      processSubtitle:
        'Har bir buyurtma Toshkentdagi fabrikamizda keyingi bosqichga o‘tishdan oldin sifat nazorati bilan oltita bosqichdan o‘tadi.',
      processStageCta: 'Bosqichni ochish',
      processSteps: [
        {
          step: '1-bosqich',
          title: 'Mato',
          description:
            'Kulir, pike, futer va flis matolarini tanlash hamda bichishdan oldin 4-balli dastgohlarda tekshirish.',
        },
        {
          step: '2-bosqich',
          title: 'Bichish',
          description:
            'O‘lcham jadvalingiz va kirishish me’yorlariga mos ravishda avtomatlashtirilgan CAD-bichish.',
        },
        {
          step: '3-bosqich',
          title: 'Tikish',
          description:
            'Trikotaj choklari, yoqa ishlovi va barqaror tikuv sifati uchun moslangan modulli liniyalar.',
        },
        {
          step: '4-bosqich',
          title: 'Bosma va pardozlash',
          description:
            'Ko‘p rangli trafaret bosma, kashta, brend yorliqlari, bug‘li dazmollash va qadoqlash.',
        },
        {
          step: '5-bosqich',
          title: 'Sifat nazorati',
          description:
            'Oraliq tekshiruvlar hamda o‘lcham, rang va choklar bo‘yicha yakuniy AQL partiya auditi.',
        },
        {
          step: '6-bosqich',
          title: 'Eksport',
          description:
            'Shtrix-kodlash, qutilarga joylash, eksport hujjatlari va Toshkentdan yuklab jo‘natish.',
        },
      ],
      metricsLabels: [
        'Oylik dona mahsulot',
        'Eksport davlatlari',
        'Jamoa a’zolari',
        'Ishlab chiqarish yillari',
      ],
      ctaTitle: 'Keling, keyingi kolleksiyangizni yaratamiz.',
      ctaSubtitle:
        'Texnik talablaringizni yuboring, biz narx taklifi bilan javob beramiz.',
    },
    productsPage: {
      eyebrow: 'Mahsulotlar',
      title: 'Texnik talablaringiz asosida tikiladigan trikotaj',
      subtitle:
        'Mato turlari, o‘lchamlar va buyurtma shartlarini ko‘rish uchun toifani tanlang.',
      categories: {
        all: 'Barchasi',
        tops: 'Yuqori kiyim',
        bottoms: 'Shimlar',
        sleepwear: 'Uy kiyimi',
      },
      specLabels: {
        fabric: 'Mato',
        weight: 'Zichlik',
        sizes: 'O‘lchamlar',
        colors: 'Ranglar',
        moq: 'Minimal buyurtma',
        leadTime: 'Namuna muddati',
      },
      productNames: {
        't-shirts': 'Futbolkalar',
        'polo-shirts': 'Polo ko‘ylaklar',
        sweatshirts: 'Svitshotlar',
        hoodies: 'Xudilar',
        joggers: 'Joggerlar',
        pyjamas: 'Pijamalar',
      },
      quoteButtonPrefix: 'Narx so‘rash:',
    },
    productDetailPage: {
      mainPhotoSuffix: 'asosiy rasm',
      descriptions: {
        't-shirts':
          '[PRODUCT DESCRIPTION: futbolka, uning matosi va odatiy qo‘llanilishi haqida bir-ikki gap.]',
        'polo-shirts':
          '[PRODUCT DESCRIPTION: polo ko‘ylak, pike matosi va odatiy qo‘llanilishi haqida bir-ikki gap.]',
        sweatshirts:
          '[PRODUCT DESCRIPTION: svitshot, futer matosi va odatiy qo‘llanilishi haqida bir-ikki gap.]',
        hoodies:
          '[PRODUCT DESCRIPTION: xudi, uning matosi va odatiy qo‘llanilishi haqida bir-ikki gap.]',
        joggers:
          '[PRODUCT DESCRIPTION: joggerlar, ularning matosi va odatiy qo‘llanilishi haqida bir-ikki gap.]',
        pyjamas:
          '[PRODUCT DESCRIPTION: pijama to‘plami, yumshoq matosi va odatiy qo‘llanilishi haqida bir-ikki gap.]',
      },
      customizationTitle: 'Mavjud moslashtirish',
      customizationTags: [
        'Private label',
        'Maxsus print',
        'Kashta',
        'Maxsus yorliqlar',
      ],
      downloadTechSheet: 'Texnik varaqni yuklash (PDF)',
      techSheetNotice:
        'Texnik varaqlar buyurtma talabingizga ko‘ra tayyorlanadi — narx so‘rovi yuborsangiz, to‘liq PDF yuboramiz.',
      replyNote:
        'Texnik talablaringizni ko‘rib chiqqach javob beramiz. Within 1 business day',
      sizeChartTitle: 'O‘lchamlar jadvali',
      sizeChartSubtitle: 'O‘lchovlar [CM / INCHES].',
      sizeColumnLabel: 'O‘lcham',
      measurementColumns: {
        tops: [
          { header: 'Ko‘krak', placeholder: '[CHEST]' },
          { header: 'Uzunlik', placeholder: '[LENGTH]' },
          { header: 'Yeng', placeholder: '[SLEEVE]' },
        ],
        bottoms: [
          { header: 'Bel', placeholder: '[WAIST]' },
          { header: 'Bo‘ksa', placeholder: '[HIP]' },
          { header: 'Ichki chok', placeholder: '[INSEAM]' },
        ],
        sleepwear: [
          { header: 'Ko‘krak', placeholder: '[CHEST]' },
          { header: 'Bel', placeholder: '[WAIST]' },
          { header: 'Uzunlik', placeholder: '[LENGTH]' },
        ],
      },
      makeItYoursTitle: 'Brendingizga moslang',
      makeItYoursCards: [
        {
          number: '01',
          title: 'Private label',
          description:
            'Brendingiz yorliqlari, birkalar va qadoqlash.',
        },
        {
          number: '02',
          title: 'Print va kashta',
          description:
            'Trafaret bosma, kashta va boshqa bezaklar.',
        },
        {
          number: '03',
          title: 'Texnik topshiriq bo‘yicha',
          description:
            'Sizning andoza va tech pack asosida ishlab chiqariladi.',
        },
      ],
      otherProductsTitle: 'Boshqa mahsulotlar',
      ctaTitleTemplate: '{product} buyurtma berishga tayyormisiz?',
    },
    processPage: {
      eyebrow: 'Jarayon',
      title: 'Matodan jo‘natishgacha, bosqichma-bosqich',
      subtitle: 'Ishlab chiqarishning har bir bosqichini ko‘rish uchun pastga aylantiring.',
      stepOf: '{total} bosqichdan {current}-bosqich',
      whatWeCheck: 'Nimani tekshiramiz',
      typicalTimeLabel: 'Odatiy muddat:',
      previous: 'Oldingi',
      nextStep: 'Keyingi bosqich',
      requestQuote: 'Narx so‘rash',
      steps: [
        {
          title: 'Mato',
          description:
            'Bichish stoliga yetib borishidan oldin trikotaj matolarni tanlash va tekshirish.',
        },
        {
          title: 'Bichish',
          description:
            'Texnik talablaringiz bo‘yicha aniq bichish.',
        },
        {
          title: 'Tikish',
          description:
            'Kiyimlar texnik paketingiz asosida tikuv liniyalarida yig‘iladi.',
        },
        {
          title: 'Bosma va pardozlash',
          description:
            'Printlar, kashta, yorliqlar, dazmollash va taxlash.',
        },
        {
          title: 'Sifat nazorati',
          description:
            'Talablaringiz asosida oraliq va yakuniy inspeksiya.',
        },
        {
          title: 'Eksport',
          description:
            'Qadoqlash, hujjatlar va omboringizgacha yetkazib berish.',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'Biz haqimizda',
      title: 'Ishonchlilikni qadrlaydigan brendlar uchun tikuvchilik',
      subtitle:
        'Mays Textile — Toshkentda joylashgan, xalqaro brendlar va chakana tarmoqlar bilan ishlaydigan trikotaj ishlab chiqaruvchisi.',
      photoAlt: 'Fabrikadagi bug‘li pardozlash va uskunalar sexi',
      values: [
        {
          title: 'Aniq muloqot',
          description:
            'Ilk namunadan yakuniy jo‘natishgacha bitta mas’ul aloqa nuqtasi.',
        },
        {
          title: 'Barqaror sifat',
          description:
            'Har bir buyurtma fabrikadan chiqishidan oldin har bosqichda tekshiriladi.',
        },
        {
          title: 'Moslashuvchan ishlab chiqarish',
          description:
            'Kolleksiyangiz hajmiga mos private label va OEM partiyalari.',
        },
      ],
    },
    qualityPage: {
      eyebrow: 'Sifat va sertifikatlar',
      title: 'Sifat har bir bosqichda tekshiriladi',
      subtitle:
        'Mato, bichish, tikish va tayyor mahsulotlarni talablaringiz bo‘yicha nazorat qilamiz.',
      stages: [
        {
          title: 'Mato tekshiruvi',
          description:
            'Kiruvchi mato nuqsonlar va bir xillik bo‘yicha tekshiriladi.',
        },
        {
          title: 'Oraliq nazorat',
          description:
            'Nazoratchilar kiyimlarni nafaqat yakunda, balki tikish jarayonida ham ko‘rib boradi.',
        },
        {
          title: 'Yakuniy inspeksiya',
          description:
            'Tayyor buyurtmalar qadoqlash va jo‘natishdan oldin audit qilinadi.',
        },
      ],
      certificationsTitle: 'Sertifikatlar',
    },
    contactPage: {
      eyebrow: 'Aloqa',
      title: 'Keyingi kolleksiyangiz haqida yozing',
      subtitle:
        'Texnik topshiriq va hajmni yuboring, biz narx taklifi bilan javob beramiz.',
      formHeading: 'Xabar yuborish',
      nameLabel: 'Ism',
      namePlaceholder: 'Ismingiz',
      emailLabel: 'Email',
      emailPlaceholder: 'name@company.com',
      messageLabel: 'Xabar',
      messagePlaceholder: 'Mahsulotlar, hajmlar va muddat',
      submit: 'So‘rov yuborish',
      sentTitle: 'So‘rov tayyorlandi',
      sentText:
        'Murojaatingiz uchun rahmat. Ma’lumotlar tayyor — formani serverga ulang yoki to‘g‘ridan-to‘g‘ri yozing:',
      sendAnother: 'Yana xabar yuborish',
      directHeading: 'To‘g‘ridan-to‘g‘ri aloqa',
      addressLabel: 'Manzil',
      emailFieldLabel: 'Email',
      phoneLabel: 'Telefon',
      workingHoursTitle: 'Ish vaqti',
      workingHoursLine1: 'Mon – Sat, 09:00 – 18:00',
      workingHoursLine2: 'Tashkent (UTC+5)',
      messageUsTitle: 'Bizga yozing',
      whatsappLabel: 'WhatsApp',
      replyTime: 'Within 1 business day',
      visitUsTitle: 'Tashrif buyuring',
      visitAddress: '[ADDRESS]',
      visitCity: 'Toshkent, O‘zbekiston',
      mapLabel: 'Xarita',
      quotePrefill: 'Narx so‘rovi: {product}',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        emailRequired: 'Iltimos, email manzilingizni kiriting.',
        emailInvalid: 'Iltimos, to‘g‘ri email manzilini kiriting.',
        messageRequired: 'Mahsulotlar, soni yoki muddatni kiriting.',
      },
    },
    quoteRequestPage: {
      eyebrow: 'Narx so‘rash',
      title: 'Nima ishlab chiqarishni xohlaysiz',
      subtitle:
        'Hozircha ma’lum bo‘lgan ma’lumotlarni kiriting. Qolganini keyin yuborishingiz mumkin.',
      aboutYouTitle: 'Siz haqingizda',
      nameLabel: 'Ism',
      companyLabel: 'Kompaniya',
      workEmailLabel: 'Ishchi email',
      workEmailPlaceholder: 'name@company.com',
      phoneLabel: 'Telefon (ixtiyoriy)',
      countryLabel: 'Davlat',
      yourOrderTitle: 'Buyurtmangiz',
      productLabel: 'Mahsulot',
      otherProductOption: 'Boshqa',
      quantityLabel: 'Taxminiy hajm',
      quantityPlaceholder: 'masalan, 500',
      serviceLabel: 'Xizmat turi',
      serviceOptions: [
        'Private label',
        'Texnik topshirig‘im asosida',
        'Hali aniq emas',
      ],
      fabricLabel: 'Mato (ixtiyoriy)',
      deliveryDateLabel: 'Kutilayotgan yetkazish sanasi',
      techPackTitle: 'Tech pack yuklang (ixtiyoriy)',
      techPackHint: 'PDF, AI yoki PNG, 25 MB gacha',
      techPackChooseFile: 'Fayl tanlash',
      techPackClearFile: 'O‘chirish',
      techPackSelectedPrefix: 'Tanlangan:',
      notesLabel: 'Qo‘shimcha ma’lumotlar',
      notesPlaceholder: 'Mato, ranglar, muddatlar, maqsadli bozor',
      consentLabel: 'Ushbu so‘rov bo‘yicha men bilan bog‘lanishlariga roziman.',
      submitLabel: 'So‘rov yuborish',
      replyNote:
        'Texnik talablaringizni ko‘rib chiqqach javob beramiz. Within 1 business day',
      sentTitle: 'Narx so‘rovi tayyorlandi',
      sentText:
        'Rahmat. So‘rov ma’lumotlari tayyor — formani serverga ulang yoki to‘g‘ridan-to‘g‘ri yuboring:',
      sendAnother: 'Yangi so‘rov tayyorlash',
      nextStepsTitle: 'Keyingi bosqichlar',
      nextSteps: [
        {
          number: '01',
          title: 'So‘rovingizni ko‘rib chiqamiz',
          description:
            'Texnik talablaringizni tekshiramiz va kerak bo‘lsa aniqlashtiruvchi savollar beramiz.',
        },
        {
          number: '02',
          title: 'Narx taklifini olasiz',
          description: 'Within 1 business day',
        },
        {
          number: '03',
          title: 'Namuna va ishlab chiqarish',
          description: '',
        },
      ],
      preferToTalkTitle: 'Jonli gaplashishni ma’qul ko‘rasizmi?',
      telegramPrefix: 'Telegram:',
      phonePrefix: 'Telefon:',
      emailPrefix: 'Email:',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        emailRequired: 'Iltimos, ishchi email manzilingizni kiriting.',
        emailInvalid: 'Iltimos, to‘g‘ri email manzilini kiriting.',
        consentRequired: 'So‘rov bo‘yicha bog‘lanishga rozilik bildiring.',
      },
    },
    notFoundPage: {
      title: 'Bu sahifa mavjud emas',
      subtitle: 'Havola eskirgan yoki sahifa boshqa manzilga ko‘chirilgan bo‘lishi mumkin.',
      backHome: 'Bosh sahifaga',
    },
  },
}
