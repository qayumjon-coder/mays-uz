export type PageRoute =
  | '/'
  | '/about'
  | '/products'
  | '/manufacturing'
  | '/quality'
  | '/contact'

export type Locale = 'en' | 'ru' | 'uz'

export type ProductCategoryKey = 'all' | 'tops' | 'bottoms' | 'sleepwear'

export interface ProductItem {
  id: string
  categoryKey: Exclude<ProductCategoryKey, 'all'>
  photoLabel: string
  fabric: string
  sizes: string
  colors: string
  moq: string
  leadTime: string
}

export interface ProcessStageDetail {
  number: string
  id: string
  photoLabel: string
  checkpoints: [string, string, string]
  typicalTime: string
}

export const NAV_PATHS: Array<Exclude<PageRoute, '/'>> = [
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
    fabric: '[FABRIC]',
    sizes: '[SIZE RANGE]',
    colors: '[COLORS]',
    moq: '[MOQ]',
    leadTime: '[DAYS]',
  },
  {
    id: 'polo-shirts',
    categoryKey: 'tops',
    photoLabel: 'Polo shirts photo',
    fabric: '[FABRIC]',
    sizes: '[SIZE RANGE]',
    colors: '[COLORS]',
    moq: '[MOQ]',
    leadTime: '[DAYS]',
  },
  {
    id: 'sweatshirts',
    categoryKey: 'tops',
    photoLabel: 'Sweatshirts photo',
    fabric: '[FABRIC]',
    sizes: '[SIZE RANGE]',
    colors: '[COLORS]',
    moq: '[MOQ]',
    leadTime: '[DAYS]',
  },
  {
    id: 'hoodies',
    categoryKey: 'tops',
    photoLabel: 'Hoodies photo',
    fabric: '[FABRIC]',
    sizes: '[SIZE RANGE]',
    colors: '[COLORS]',
    moq: '[MOQ]',
    leadTime: '[DAYS]',
  },
  {
    id: 'joggers',
    categoryKey: 'bottoms',
    photoLabel: 'Joggers photo',
    fabric: '[FABRIC]',
    sizes: '[SIZE RANGE]',
    colors: '[COLORS]',
    moq: '[MOQ]',
    leadTime: '[DAYS]',
  },
  {
    id: 'pyjamas',
    categoryKey: 'sleepwear',
    photoLabel: 'Pyjamas photo',
    fabric: '[FABRIC]',
    sizes: '[SIZE RANGE]',
    colors: '[COLORS]',
    moq: '[MOQ]',
    leadTime: '[DAYS]',
  },
]

export const PROCESS_DETAILS: ProcessStageDetail[] = [
  {
    number: '01',
    id: 'fabric',
    photoLabel: 'Fabric inspection photo',
    checkpoints: ['[CHECKPOINT 1]', '[CHECKPOINT 2]', '[CHECKPOINT 3]'],
    typicalTime: '[DAYS]',
  },
  {
    number: '02',
    id: 'cutting',
    photoLabel: 'Cutting room photo',
    checkpoints: ['[CHECKPOINT 1]', '[CHECKPOINT 2]', '[CHECKPOINT 3]'],
    typicalTime: '[DAYS]',
  },
  {
    number: '03',
    id: 'sewing',
    photoLabel: 'Sewing line photo',
    checkpoints: ['[CHECKPOINT 1]', '[CHECKPOINT 2]', '[CHECKPOINT 3]'],
    typicalTime: '[DAYS]',
  },
  {
    number: '04',
    id: 'finishing',
    photoLabel: 'Printing and finishing photo',
    checkpoints: ['[CHECKPOINT 1]', '[CHECKPOINT 2]', '[CHECKPOINT 3]'],
    typicalTime: '[DAYS]',
  },
  {
    number: '05',
    id: 'quality',
    photoLabel: 'Quality control photo',
    checkpoints: ['[CHECKPOINT 1]', '[CHECKPOINT 2]', '[CHECKPOINT 3]'],
    typicalTime: '[DAYS]',
  },
  {
    number: '06',
    id: 'export',
    photoLabel: 'Export packing photo',
    checkpoints: ['[CHECKPOINT 1]', '[CHECKPOINT 2]', '[CHECKPOINT 3]'],
    typicalTime: '[DAYS]',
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
  { value: '[00]', label: 'Pieces per month' },
  { value: '[00]', label: 'Export countries' },
  { value: '[00]', label: 'Team members' },
  { value: '[00]', label: 'Years in production' },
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

export interface SiteCopy {
  nav: Record<Exclude<PageRoute, '/'>, string>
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
    servicesEyebrow: string
    servicesTitle: string
    services: Array<{ number: string; title: string; description: string }>
    processEyebrow: string
    processTitle: string
    processSteps: Array<{ step: string; title: string }>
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
      sizes: string
      colors: string
      moq: string
      leadTime: string
    }
    productNames: Record<string, string>
    quoteButtonPrefix: string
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
    quotePrefill: string
    errors: {
      nameRequired: string
      emailRequired: string
      emailInvalid: string
      messageRequired: string
    }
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
      processSteps: [
        { step: 'Step 1', title: 'Fabric' },
        { step: 'Step 2', title: 'Cutting' },
        { step: 'Step 3', title: 'Sewing' },
        { step: 'Step 4', title: 'Printing and finishing' },
        { step: 'Step 5', title: 'Quality control' },
        { step: 'Step 6', title: 'Export' },
      ],
      metricsLabels: [
        'Pieces per month',
        'Export countries',
        'Team members',
        'Years in production',
      ],
      ctaTitle: 'Ready to start your next collection?',
      ctaSubtitle: 'Send us your specifications and we will reply with a quote.',
    },
    productsPage: {
      eyebrow: 'Products',
      title: 'Knitwear built to your specification',
      subtitle:
        'Choose a category to see typical fabrics, sizes, and order terms. [YOUR PRODUCT DETAILS]',
      categories: {
        all: 'All',
        tops: 'Tops',
        bottoms: 'Bottoms',
        sleepwear: 'Sleepwear',
      },
      specLabels: {
        fabric: 'Fabric',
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
    processPage: {
      eyebrow: 'Process',
      title: 'From fabric to shipment, step by step',
      subtitle: 'Select a step to see what happens and what we check.',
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
            'Knitted fabrics are sourced, tested, and inspected before cutting. [YOUR DETAILS: suppliers, GSM range, inspection]',
        },
        {
          title: 'Cutting',
          description:
            'Patterns are graded and cut precisely to match your technical measurements. [YOUR DETAILS: CAD, spreading, cutting tables]',
        },
        {
          title: 'Sewing',
          description:
            'Garments are assembled on sewing lines according to your technical pack. [YOUR DETAILS: lines, machines, capacity]',
        },
        {
          title: 'Printing and finishing',
          description:
            'Prints, embroidery, custom labels, steam pressing, and garment finishing are applied. [YOUR DETAILS: printing types, trims]',
        },
        {
          title: 'Quality control',
          description:
            'Inline checks and final AQL audits verify stitching, sizing, and presentation. [YOUR DETAILS: AQL standard, test methods]',
        },
        {
          title: 'Export',
          description:
            'Approved orders are packed with export labels and customs documentation for dispatch. [YOUR DETAILS: packing, Incoterms, routes]',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'About us',
      title: 'Making apparel for brands that value reliability',
      subtitle:
        'Mays Textile is a knitwear manufacturer based in Tashkent, Uzbekistan, working with international brands and retailers. [YOUR COMPANY STORY: founding year, team, mission]',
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
        'We inspect fabric, cutting, sewing, and finished garments against your specifications. [YOUR QC PROCESS: AQL level, testing methods]',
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
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Products, quantities, and timeline',
      submit: 'Send inquiry',
      sentTitle: 'Inquiry prepared',
      sentText:
        'Thank you for reaching out. Your specifications are ready — please connect this form to your backend or email directly at',
      sendAnother: 'Send another message',
      directHeading: 'Direct contact',
      quotePrefill: 'Quote request for: {product}',
      errors: {
        nameRequired: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        messageRequired: 'Please enter your products, quantities, or timeline.',
      },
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
      processSteps: [
        { step: 'Шаг 1', title: 'Полотно' },
        { step: 'Шаг 2', title: 'Раскрой' },
        { step: 'Шаг 3', title: 'Пошив' },
        { step: 'Шаг 4', title: 'Печать и отделка' },
        { step: 'Шаг 5', title: 'Контроль качества' },
        { step: 'Шаг 6', title: 'Экспорт' },
      ],
      metricsLabels: [
        'Изделий в месяц',
        'Стран экспорта',
        'Сотрудников в команде',
        'Лет в производстве',
      ],
      ctaTitle: 'Готовы запустить следующую коллекцию?',
      ctaSubtitle:
        'Отправьте техническое задание, и мы подготовим расчёт стоимости.',
    },
    productsPage: {
      eyebrow: 'Продукция',
      title: 'Трикотаж по вашим спецификациям',
      subtitle:
        'Выберите категорию, чтобы увидеть ткани, размерные сетки и условия заказа. [YOUR PRODUCT DETAILS]',
      categories: {
        all: 'Все',
        tops: 'Верх',
        bottoms: 'Низ',
        sleepwear: 'Для сна',
      },
      specLabels: {
        fabric: 'Ткань',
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
    processPage: {
      eyebrow: 'Процесс',
      title: 'От полотна до отгрузки, шаг за шагом',
      subtitle: 'Выберите этап, чтобы узнать детали работы и точки контроля.',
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
            'Трикотажные полотна подбираются, тестируются и проверяются до раскроя. [YOUR DETAILS: suppliers, GSM range, inspection]',
        },
        {
          title: 'Раскрой',
          description:
            'Лекала градируются и точно раскраиваются по вашим табелям мер. [YOUR DETAILS: CAD, spreading, cutting tables]',
        },
        {
          title: 'Пошив',
          description:
            'Изделия собираются на поточных швейных линиях согласно вашему tech pack. [YOUR DETAILS: lines, machines, capacity]',
        },
        {
          title: 'Печать и отделка',
          description:
            'Наносятся принты, вышивка, фирменные бирки, проводится ВТО и финишная отделка. [YOUR DETAILS: printing types, trims]',
        },
        {
          title: 'Контроль качества',
          description:
            'Межоперационные проверки и финальный AQL-аудит контролируют строчки, посадку и вид. [YOUR DETAILS: AQL standard, test methods]',
        },
        {
          title: 'Экспорт',
          description:
            'Готовые партии маркируются, упаковываются и оформляются для международной отправки. [YOUR DETAILS: packing, Incoterms, routes]',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'О нас',
      title: 'Шьём одежду для брендов, ценящих надёжность',
      subtitle:
        'Mays Textile — производитель трикотажной одежды из Ташкента, работающий с международными брендами и ритейлерами. [YOUR COMPANY STORY: founding year, team, mission]',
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
        'Контролируем полотно, раскрой, пошив и готовые изделия по вашим стандартам. [YOUR QC PROCESS: AQL level, testing methods]',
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
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Сообщение',
      messagePlaceholder: 'Изделия, тиражи и сроки',
      submit: 'Отправить заявку',
      sentTitle: 'Заявка подготовлена',
      sentText:
        'Спасибо за обращение. Данные готовы к отправке — подключите форму к серверу или напишите напрямую на',
      sendAnother: 'Отправить ещё одно сообщение',
      directHeading: 'Прямые контакты',
      quotePrefill: 'Запрос расчёта на: {product}',
      errors: {
        nameRequired: 'Пожалуйста, введите ваше имя.',
        emailRequired: 'Пожалуйста, укажите email.',
        emailInvalid: 'Пожалуйста, введите корректный email.',
        messageRequired: 'Укажите изделия, количество или сроки.',
      },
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
      processSteps: [
        { step: '1-bosqich', title: 'Mato' },
        { step: '2-bosqich', title: 'Bichish' },
        { step: '3-bosqich', title: 'Tikish' },
        { step: '4-bosqich', title: 'Bosma va pardozlash' },
        { step: '5-bosqich', title: 'Sifat nazorati' },
        { step: '6-bosqich', title: 'Eksport' },
      ],
      metricsLabels: [
        'Oylik dona mahsulot',
        'Eksport davlatlari',
        'Jamoa a’zolari',
        'Ishlab chiqarish yillari',
      ],
      ctaTitle: 'Keyingi kolleksiyangizni boshlashga tayyormisiz?',
      ctaSubtitle:
        'Texnik talablaringizni yuboring, biz narx taklifi bilan javob beramiz.',
    },
    productsPage: {
      eyebrow: 'Mahsulotlar',
      title: 'Texnik talablaringiz asosida tikiladigan trikotaj',
      subtitle:
        'Mato turlari, o‘lchamlar va buyurtma shartlarini ko‘rish uchun toifani tanlang. [YOUR PRODUCT DETAILS]',
      categories: {
        all: 'Barchasi',
        tops: 'Yuqori kiyim',
        bottoms: 'Shimlar',
        sleepwear: 'Uy kiyimi',
      },
      specLabels: {
        fabric: 'Mato',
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
    processPage: {
      eyebrow: 'Jarayon',
      title: 'Matodan jo‘natishgacha, bosqichma-bosqich',
      subtitle:
        'Nima bajarilishi va nimani tekshirishimizni ko‘rish uchun bosqichni tanlang.',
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
            'Trikotaj matolar bichishdan oldin tanlanadi, sinovdan o‘tkaziladi va tekshiriladi. [YOUR DETAILS: suppliers, GSM range, inspection]',
        },
        {
          title: 'Bichish',
          description:
            'Andozalar sizning o‘lcham jadvallaringizga mos aniq darajalanadi va bichiladi. [YOUR DETAILS: CAD, spreading, cutting tables]',
        },
        {
          title: 'Tikish',
          description:
            'Kiyimlar texnik paketingiz asosida tikuv liniyalarida yig‘iladi. [YOUR DETAILS: lines, machines, capacity]',
        },
        {
          title: 'Bosma va pardozlash',
          description:
            'Print, kashta, maxsus yorliqlar, bug‘li dazmollash va yakuniy pardozlash bajariladi. [YOUR DETAILS: printing types, trims]',
        },
        {
          title: 'Sifat nazorati',
          description:
            'Oraliq tekshiruvlar va yakuniy AQL auditi choklar, o‘lcham va ko‘rinishni tasdiqlaydi. [YOUR DETAILS: AQL standard, test methods]',
        },
        {
          title: 'Eksport',
          description:
            'Tasdiqlangan partiyalar eksport yorliqlari va bojxona hujjatlari bilan jo‘natishga qadoqlanadi. [YOUR DETAILS: packing, Incoterms, routes]',
        },
      ],
    },
    aboutPage: {
      eyebrow: 'Biz haqimizda',
      title: 'Ishonchlilikni qadrlaydigan brendlar uchun tikuvchilik',
      subtitle:
        'Mays Textile — Toshkentda joylashgan, xalqaro brendlar va chakana tarmoqlar bilan ishlaydigan trikotaj ishlab chiqaruvchisi. [YOUR COMPANY STORY: founding year, team, mission]',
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
        'Mato, bichish, tikish va tayyor mahsulotlarni talablaringiz bo‘yicha nazorat qilamiz. [YOUR QC PROCESS: AQL level, testing methods]',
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
      emailPlaceholder: 'you@company.com',
      messageLabel: 'Xabar',
      messagePlaceholder: 'Mahsulotlar, hajmlar va muddat',
      submit: 'So‘rov yuborish',
      sentTitle: 'So‘rov tayyorlandi',
      sentText:
        'Murojaatingiz uchun rahmat. Ma’lumotlar tayyor — formani serverga ulang yoki to‘g‘ridan-to‘g‘ri yozing:',
      sendAnother: 'Yana xabar yuborish',
      directHeading: 'To‘g‘ridan-to‘g‘ri aloqa',
      quotePrefill: 'Narx so‘rovi: {product}',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        emailRequired: 'Iltimos, email manzilingizni kiriting.',
        emailInvalid: 'Iltimos, to‘g‘ri email manzilini kiriting.',
        messageRequired: 'Mahsulotlar, soni yoki muddatni kiriting.',
      },
    },
  },
}
