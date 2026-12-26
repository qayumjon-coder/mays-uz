import type { Locale } from './siteContent'

export interface ColorSwatch {
  id: string
  hex: string
  names: Record<Locale, string>
}

export interface FabricItem {
  id: string
  name: string
  gsm: string
  composition: string
  shrinkage: string
  finish: string
  bestFor: string
  moq: string
  description: string
  image: string
}

export interface ExportPillar {
  code: string
  title: string
  description: string
}

export interface CapacityStat {
  value: string
  label: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface EstimatorTier {
  id: string
  quantityLabel: string
  sampleTime: string
  bulkTime: string
  dyeingNote: string
}

export interface TextileLocaleContent {
  trustBar: string[]
  swatchLabel: string
  pantoneSuffix: string
  servicesCta: string
  fabricsSection: {
    eyebrow: string
    title: string
    subtitle: string
    compositionLabel: string
    gsmLabel: string
    shrinkageLabel: string
    finishLabel: string
    bestForLabel: string
    moqLabel: string
    ctaLabel: string
    items: FabricItem[]
  }
  exportSection: {
    eyebrow: string
    title: string
    subtitle: string
    pillars: ExportPillar[]
    capacityStats: CapacityStat[]
    ctaLabel: string
  }
  faqSection: {
    eyebrow: string
    title: string
    subtitle: string
    items: FaqItem[]
  }
  orderEstimator: {
    title: string
    sampleLabel: string
    bulkLabel: string
    dyeingLabel: string
    tiers: EstimatorTier[]
  }
  processJumpLabel: string
  factoryBand: {
    eyebrow: string
    quotePrefix: string
    quoteItalic: string
    quoteSuffix: string
    tags: string[]
    ctaLabel: string
    imageAlt: string
  }
  aboutPageExtra: {
    metaPills: string[]
    photoCaption: string
    storyEyebrow: string
    storyTitle: string
    storyParagraphs: [string, string]
    chainTitle: string
    chainSteps: Array<{ code: string; title: string; detail: string }>
    facilityEyebrow: string
    facilityTitle: string
    facilitySubtitle: string
    departments: Array<{ number: string; title: string; spec: string; description: string }>
    valuesEyebrow: string
    valuesTitle: string
    visitEyebrow: string
    visitTitle: string
    visitDescription: string
    visitPrimaryCta: string
    visitSecondaryCta: string
    ctaTitle: string
  }
}

export const STOCK_SWATCHES: ColorSwatch[] = [
  {
    id: 'ecru',
    hex: '#EAE4D7',
    names: { en: 'Raw Ecru', ru: 'Небелёный экрю', uz: 'Tabiiy ekryu' },
  },
  {
    id: 'oatmeal',
    hex: '#CFC7B8',
    names: { en: 'Oatmeal', ru: 'Овсяный меланж', uz: 'Oatmeal melanj' },
  },
  {
    id: 'stone',
    hex: '#9DA0A4',
    names: { en: 'Heather Stone', ru: 'Серый меланж', uz: 'Kulrang melanj' },
  },
  {
    id: 'indigo',
    hex: '#1E3A5F',
    names: { en: 'Deep Indigo', ru: 'Глубокий индиго', uz: 'To‘q indigo' },
  },
  {
    id: 'charcoal',
    hex: '#2A2A29',
    names: { en: 'Charcoal', ru: 'Графит', uz: 'Grafit' },
  },
  {
    id: 'forest',
    hex: '#2B4036',
    names: { en: 'Forest Pine', ru: 'Хвойный зелёный', uz: 'To‘q yashil' },
  },
]

export const TEXTILE_CONTENT: Record<Locale, TextileLocaleContent> = {
  en: {
    trustBar: [
      '100% Uzbek Combed Cotton',
      'MOQ from 300 pcs / color',
      'EU GSP+ 0% Duty Export',
      'AQL 2.5 Quality Control',
      '14–21 Day Bulk Lead Time',
    ],
    swatchLabel: 'Stock & custom shades',
    pantoneSuffix: '+ Custom Pantone',
    servicesCta: 'Discuss your production',
    fabricsSection: {
      eyebrow: 'Fabrics & GSM',
      title: 'Knitted cotton fabrics engineered for retail durability',
      subtitle:
        'We knit and source combed Uzbek cotton fabrics with controlled shrinkage, smooth hand-feel, and custom Pantone dyeing.',
      compositionLabel: 'Composition',
      gsmLabel: 'Weight range',
      shrinkageLabel: 'Shrinkage',
      finishLabel: 'Finishing',
      bestForLabel: 'Best suited for',
      moqLabel: 'Custom dye MOQ',
      ctaLabel: 'Request fabric swatches',
      items: [
        {
          id: 'single-jersey',
          name: 'Single Jersey',
          gsm: '160 – 240 GSM',
          composition: '100% Combed Cotton (Penye) or 95/5 Cotton-Elastane',
          shrinkage: '≤ 3% pre-shrunk',
          finish: 'Silicone & bio-enzyme wash',
          bestFor: 'T-shirts, long-sleeves, sleepwear',
          moq: '300 pcs / color',
          description:
            'Breathable, smooth-faced knit ideal for both lightweight basics and boxy heavyweight streetwear tees with clean screen-print adhesion.',
          image: '/images/detail-fabric-weave.jpg',
        },
        {
          id: 'lacoste-pique',
          name: 'Lacoste Piqué',
          gsm: '200 – 240 GSM',
          composition: '100% Combed Cotton or 95/5 Cotton-Elastane',
          shrinkage: '≤ 3% stabilized',
          finish: 'Mercerized / enzyme finish',
          bestFor: 'Polo shirts, corporate & resort knitwear',
          moq: '300 pcs / color',
          description:
            'Structured honeycomb knit paired with color-matched flat-knit rib collars and cuffs that hold shape across repeated washes.',
          image: '/images/product-polo-shirts.jpg',
        },
        {
          id: 'french-terry',
          name: '2-Thread French Terry',
          gsm: '280 – 340 GSM',
          composition: '100% Cotton or 80/20 Cotton-Polyester',
          shrinkage: '≤ 2.5% compacted',
          finish: 'Loopback interior, anti-pilling face',
          bestFor: 'Crewneck sweatshirts, all-season hoodies, joggers',
          moq: '300 pcs / color',
          description:
            'Mid-to-heavy loopback knit offering crisp drape and year-round comfort, matched with dense 2×2 ribbed cuffs and waistbands.',
          image: '/images/detail-stitching.jpg',
        },
        {
          id: 'brushed-fleece',
          name: '3-Thread Brushed Fleece',
          gsm: '360 – 460 GSM',
          composition: '80% Combed Cotton / 20% Polyester (or 100% Cotton)',
          shrinkage: '≤ 2.5% compacted',
          finish: 'Brushed soft fleece interior, low-lint treatment',
          bestFor: 'Heavyweight hoodies, winter joggers, zip-ups',
          moq: '300 pcs / color',
          description:
            'Substantial heavyweight fleece built for structured hoods and boxy silhouettes with dense double-needle coverstitching.',
          image: '/images/product-hoodies.jpg',
        },
      ],
    },
    exportSection: {
      eyebrow: 'Uzbekistan origin & export',
      title: 'Direct cotton supply chain with tariff-free access to Europe and CIS',
      subtitle:
        'Manufacturing in Tashkent combines local long-staple cotton sourcing with streamlined customs documentation and fast overland or air freight.',
      pillars: [
        {
          code: 'EU GSP+',
          title: '0% Duty to the European Union',
          description:
            'Qualifying knitwear exports from Uzbekistan enter EU member states duty-free with EUR.1 / REX origin documentation.',
        },
        {
          code: 'ST-1',
          title: 'CIS & Regional Corridor',
          description:
            'Direct weekly road and rail consolidations to Russia, Kazakhstan, and neighboring markets with full ST-1 compliance.',
        },
        {
          code: 'INCOTERMS',
          title: 'EXW, FCA, FOB & DDP Options',
          description:
            'Flexible handover from our Tashkent dispatch bay or door-to-door delivery through vetted international freight partners.',
        },
        {
          code: 'SAMPLING',
          title: '7–10 Day Sample Turnaround',
          description:
            'Proto, fit, and pre-production (PP) samples developed from your tech pack or physical reference garment before bulk cutting.',
        },
      ],
      capacityStats: [
        { value: '120+', label: 'Juki & Siruba industrial machines' },
        { value: 'CAD/CAM', label: 'Digital grading & marker cutting' },
        { value: 'AQL 2.5', label: 'Inline & final pre-shipment audit' },
        { value: '7–10 days', label: 'Sample development lead time' },
      ],
      ctaLabel: 'Plan your export order',
    },
    faqSection: {
      eyebrow: 'B2B FAQ',
      title: 'Common questions from international buyers',
      subtitle:
        'Clear production terms before we start sampling. Need something specific? Reach out with your tech pack.',
      items: [
        {
          question: 'What is your minimum order quantity (MOQ)?',
          answer:
            'Our standard MOQ starts at 300 pieces per style and color across up to 5 sizes (S–XXL) when using stock fabrics. For custom Pantone-dyed fabrics, the MOQ depends on fabric GSM and dye-lot weight (typically 500–800 pieces per color).',
        },
        {
          question: 'How long does sampling take, and how is it priced?',
          answer:
            'Proto and fit samples take 7–10 working days once fabric and measurements are confirmed. Sample fees cover pattern making and fabric sourcing and are credited toward your confirmed bulk production order.',
        },
        {
          question: 'Can we start production without a professional Tech Pack?',
          answer:
            'Yes. You can send us a physical reference garment, measurement table, or detailed sketches. Our pattern engineers digitize the pattern, grade all required sizes, and prepare a confirmation spec sheet before cutting.',
        },
        {
          question: 'Do you support custom Pantone dyeing and private-label trims?',
          answer:
            'Yes. We match custom Pantone TCX shades via lab-dips for approval prior to bulk dyeing, and handle woven neck labels, care labels, hangtags, screen printing, embroidery, and custom polybag or carton packaging.',
        },
        {
          question: 'What payment terms and Incoterms do you work with?',
          answer:
            'Standard bulk terms are a 30–50% deposit upon pre-production sample approval and balance prior to shipment (or irrevocable L/C for recurring volume accounts). We ship under EXW Tashkent, FCA, FOB, or DDP terms.',
        },
        {
          question: 'Can we arrange third-party quality inspection before shipment?',
          answer:
            'Absolutely. Every bulk order undergoes internal 4-point fabric checks, inline seam checks, and final AQL 2.5 inspection. We also welcome SGS, Intertek, or your own QA inspector on-site prior to dispatch.',
        },
      ],
    },
    orderEstimator: {
      title: 'Estimated lead time by order volume',
      sampleLabel: 'Sample',
      bulkLabel: 'Bulk production',
      dyeingLabel: 'Color options',
      tiers: [
        {
          id: 'small',
          quantityLabel: '300 – 500 pcs',
          sampleTime: '7–10 days',
          bulkTime: '14–18 days',
          dyeingNote: 'Stock palette shades',
        },
        {
          id: 'medium',
          quantityLabel: '1,000 – 3,000 pcs',
          sampleTime: '7–10 days',
          bulkTime: '18–24 days',
          dyeingNote: 'Stock + Custom Pantone',
        },
        {
          id: 'large',
          quantityLabel: '5,000+ pcs',
          sampleTime: '5–8 days (priority)',
          bulkTime: '25–35 days (phased)',
          dyeingNote: 'Custom knit & Pantone',
        },
      ],
    },
    processJumpLabel: 'Production stages',
    factoryBand: {
      eyebrow: 'Tashkent Craftsmanship',
      quotePrefix: 'Every garment starts with combed cotton and ends with',
      quoteItalic: 'disciplined precision',
      quoteSuffix: 'at every seam.',
      tags: ['24h Fabric Relaxation', '120+ Juki & Siruba Lines', 'AQL 2.5 Release'],
      ctaLabel: 'Inside our factory',
      imageAlt: 'Garment specialist steam-pressing heavyweight cotton knitwear at Mays Textile',
    },
    aboutPageExtra: {
      metaPills: ['Tashkent, Uzbekistan', 'Full-Cycle Knitwear', 'OEM & Private Label'],
      photoCaption:
        'Dedicated industrial Juki sewing lines at our Tashkent production facility.',
      storyEyebrow: 'Who we are',
      storyTitle: 'Built for international brands that need factory-direct predictability',
      storyParagraphs: [
        'Mays Textile operates from Tashkent at the heart of Uzbekistan’s combed cotton region. Rather than acting as a trading intermediary, we control pattern engineering, fabric inspection, cutting, sewing, finishing, and export packing under one roof.',
        'Whether you are launching a 300-piece capsule or scaling recurring seasonal drops of 20,000+ units, a single dedicated merchandiser tracks your tech pack, lab-dips, PP samples, and shipment milestones.',
      ],
      chainTitle: 'Vertical supply advantage',
      chainSteps: [
        {
          code: '01',
          title: 'Local Uzbek Cotton',
          detail: 'Direct partnerships with local knitting and dyeing mills shorten raw-material lead times.',
        },
        {
          code: '02',
          title: 'In-House Engineering',
          detail: 'Pattern digitization, grading, and sampling completed internally in 7–10 days.',
        },
        {
          code: '03',
          title: 'Export-Ready Dispatch',
          detail: 'Full EUR.1 / GSP+ and ST-1 paperwork prepared alongside AQL 2.5 packing lists.',
        },
      ],
      facilityEyebrow: 'Inside the facility',
      facilityTitle: 'Modern machinery, disciplined lines, transparent audits',
      facilitySubtitle:
        'Organized into four specialized production zones so every garment moves cleanly from fabric roll to export carton.',
      departments: [
        {
          number: '01',
          title: 'CAD Pattern & Cutting',
          spec: 'Automated marker grading',
          description:
            'Fabric rests 24 hours before spreading to prevent post-wash twist and ensure accurate panel dimensions.',
        },
        {
          number: '02',
          title: 'Sewing & Assembly Lines',
          spec: '120+ Juki & Siruba units',
          description:
            'Dedicated lines for jerseys, polo plackets, and heavyweight fleece with coverstitch and flatlock capability.',
        },
        {
          number: '03',
          title: 'Branding & Finishing',
          spec: 'Print, embroidery & steam',
          description:
            'Screen printing, embroidery, woven labels, hangtags, and industrial steam pressing for crisp retail presentation.',
        },
        {
          number: '04',
          title: 'Quality & Export Bay',
          spec: 'AQL 2.5 pre-shipment QC',
          description:
            '100% visual garment check plus random measurement audit before polybagging and palletized export loading.',
        },
      ],
      valuesEyebrow: 'How we work',
      valuesTitle: 'Principles behind every production run',
      visitEyebrow: 'Visit or inspect',
      visitTitle: 'Tour our Tashkent factory in person or via live video call',
      visitDescription:
        'We welcome brand founders, sourcing managers, and third-party inspectors (SGS, Intertek) to walk our sewing floor, review fabrics, and meet the production team.',
      visitPrimaryCta: 'Schedule a factory visit',
      visitSecondaryCta: 'Explore our process',
      ctaTitle: 'Ready to develop your next collection?',
    },
  },
  ru: {
    trustBar: [
      '100% узбекский гребенной хлопок',
      'MOQ от 300 шт. / цвет',
      'Экспорт в ЕС GSP+ (0% пошлина)',
      'Контроль качества AQL 2.5',
      'Серия за 14–21 день',
    ],
    swatchLabel: 'Базовые и заказные цвета',
    pantoneSuffix: '+ покраска по Pantone',
    servicesCta: 'Обсудить производство',
    fabricsSection: {
      eyebrow: 'Ткани и плотность (GSM)',
      title: 'Трикотажные полотна для стабильной посадки и износостойкости',
      subtitle:
        'Работаем с узбекским гребенным хлопком (пенье) с контролируемой усадкой, мягким грифом и окрашиванием по Pantone.',
      compositionLabel: 'Состав',
      gsmLabel: 'Плотность',
      shrinkageLabel: 'Усадка',
      finishLabel: 'Отделка',
      bestForLabel: 'Подходит для',
      moqLabel: 'MOQ под цвет',
      ctaLabel: 'Запросить образцы тканей',
      items: [
        {
          id: 'single-jersey',
          name: 'Кулирная гладь (Single Jersey)',
          gsm: '160 – 240 г/м²',
          composition: '100% хлопок пенье или 95/5 хлопок-эластан',
          shrinkage: '≤ 3% после декатировки',
          finish: 'Силиконовая и энзимная обработка',
          bestFor: 'Футболки, лонгсливы, домашняя одежда',
          moq: '300 шт. / цвет',
          description:
            'Гладкое дышащее полотно для базовых и плотных оверсайз-футболок с отличной поверхностью под шелкографию и DTF.',
          image: '/images/detail-fabric-weave.jpg',
        },
        {
          id: 'lacoste-pique',
          name: 'Пике (Lacoste Piqué)',
          gsm: '200 – 240 г/м²',
          composition: '100% хлопок пенье или 95/5 хлопок-эластан',
          shrinkage: '≤ 3% стабилизировано',
          finish: 'Мерсеризация / энзимная стирка',
          bestFor: 'Рубашки поло, корпоративный трикотаж',
          moq: '300 шт. / цвет',
          description:
            'Фактурное переплетение «соты» в комплекте с плосковязаными воротниками и манжетами в тон, сохраняющими форму после стирок.',
          image: '/images/product-polo-shirts.jpg',
        },
        {
          id: 'french-terry',
          name: 'Футер 2-нитка (French Terry)',
          gsm: '280 – 340 г/м²',
          composition: '100% хлопок или 80/20 хлопок-полиэстер',
          shrinkage: '≤ 2.5% компактирован',
          finish: 'Петля внутри, антипиллинг снаружи',
          bestFor: 'Свитшоты, всесезонные худи, джоггеры',
          moq: '300 шт. / цвет',
          description:
            'Универсальный плотный футер-петля с ровной лицевой стороной и эластичным кашкорсе 2×2 на манжетах и поясе.',
          image: '/images/detail-stitching.jpg',
        },
        {
          id: 'brushed-fleece',
          name: 'Футер 3-нитка с начёсом',
          gsm: '360 – 460 г/м²',
          composition: '80% хлопок пенье / 20% полиэстер (или 100% хлопок)',
          shrinkage: '≤ 2.5% компактирован',
          finish: 'Мягкий начёс, защита от скатывания',
          bestFor: 'Плотные худи, зимние джоггеры, зип-худи',
          moq: '300 шт. / цвет',
          description:
            'Тяжёлый футер для объёмных капюшонов и структурированных силуэтов с усиленной двойной отстрочкой.',
          image: '/images/product-hoodies.jpg',
        },
      ],
    },
    exportSection: {
      eyebrow: 'Узбекистан и экспорт',
      title: 'Прямая хлопковая цепочка и беспошлинный выход на рынки ЕС и СНГ',
      subtitle:
        'Производство в Ташкенте объединяет локальное сырьё, прозрачное таможенное оформление и налаженную авто- и авиалогистику.',
      pillars: [
        {
          code: 'EU GSP+',
          title: '0% пошлина в страны ЕС',
          description:
            'Трикотаж узбекского происхождения поставляется в Евросоюз по преференции GSP+ с оформлением сертификата EUR.1 / REX.',
        },
        {
          code: 'СТ-1',
          title: 'Поставки в Россию и СНГ',
          description:
            'Регулярные еженедельные авто- и ж/д отправки в РФ, Казахстан и страны СНГ с полным пакетом документов СТ-1.',
        },
        {
          code: 'INCOTERMS',
          title: 'Условия EXW, FCA, FOB и DDP',
          description:
            'Отгрузка со склада в Ташкенте или доставка «до двери» через проверенных международных логистических партнёров.',
        },
        {
          code: 'ОБРАЗЦЫ',
          title: 'Пошив образца за 7–10 дней',
          description:
            'Разработка прототипа, посадочного и предсерийного (PP) образца по вашему Tech Pack или физическому эталону.',
        },
      ],
      capacityStats: [
        { value: '120+', label: 'Промышленных машин Juki и Siruba' },
        { value: 'САПР / CAD', label: 'Цифровая градация и раскладка' },
        { value: 'AQL 2.5', label: 'Межоперационный и финальный ОТК' },
        { value: '7–10 дней', label: 'Срок изготовления образца' },
      ],
      ctaLabel: 'Рассчитать экспортный заказ',
    },
    faqSection: {
      eyebrow: 'Вопросы B2B-клиентов',
      title: 'Частые вопросы перед запуском партии',
      subtitle:
        'Прозрачные условия до старта образцов. Если у вас нестандартный запрос — присылайте Tech Pack.',
      items: [
        {
          question: 'Какова минимальная партия (MOQ)?',
          answer:
            'Стандартный минимум — от 300 единиц на модель и цвет (до 5 размеров S–XXL) из складских полотен. При индивидуальной покраске по Pantone минимум зависит от плотности полотна и веса красильной партии (обычно 500–800 шт. на цвет).',
        },
        {
          question: 'Сколько времени занимает образец и сколько он стоит?',
          answer:
            'Пошив первого и посадочного образца занимает 7–10 рабочих дней после согласования ткани и табеля мер. Стоимость образца засчитывается при подтверждении серийного заказа.',
        },
        {
          question: 'Можно ли запуститься без готового Tech Pack?',
          answer:
            'Да. Вы можете передать физический образец-эталон, таблицу замеров или эскиз. Наши конструкторы оцифруют лекала, сделают градацию по размерам и подготовят спецификацию на утверждение.',
        },
        {
          question: 'Делаете ли вы покраску по Pantone и брендирование под ключ?',
          answer:
            'Да. Подбираем цвет по Pantone TCX через выкрасы (lab-dip) до запуска ткани, а также обеспечиваем жаккардовые ярлыки, составники, бирки, шелкографию, вышивку и фирменную упаковку.',
        },
        {
          question: 'Какие условия оплаты и доставки вы предлагаете?',
          answer:
            'Стандартные условия — 30–50% предоплата после утверждения предсерийного образца и доплата перед отгрузкой (для постоянных крупных клиентов возможен аккредитив L/C). Работаем по EXW, FCA, FOB и DDP.',
        },
        {
          question: 'Возможна ли сторонняя инспекция качества перед отгрузкой?',
          answer:
            'Конечно. Помимо внутреннего контроля полотна (4-point) и финальной проверки AQL 2.5, мы принимаем инспекторов SGS, Intertek или вашего представителя прямо на фабрике.',
        },
      ],
    },
    orderEstimator: {
      title: 'Ориентировочные сроки по объёму партии',
      sampleLabel: 'Образец',
      bulkLabel: 'Серийный пошив',
      dyeingLabel: 'Выбор цвета',
      tiers: [
        {
          id: 'small',
          quantityLabel: '300 – 500 шт.',
          sampleTime: '7–10 дней',
          bulkTime: '14–18 дней',
          dyeingNote: 'Складская палитра',
        },
        {
          id: 'medium',
          quantityLabel: '1 000 – 3 000 шт.',
          sampleTime: '7–10 дней',
          bulkTime: '18–24 дня',
          dyeingNote: 'Склад + Pantone',
        },
        {
          id: 'large',
          quantityLabel: '5 000+ шт.',
          sampleTime: '5–8 дней (приоритет)',
          bulkTime: '25–35 дней (этапами)',
          dyeingNote: 'Вязка и Pantone под заказ',
        },
      ],
    },
    processJumpLabel: 'Этапы производства',
    factoryBand: {
      eyebrow: 'Производство в Ташкенте',
      quotePrefix: 'Каждое изделие начинается с хлопка пенье и завершается',
      quoteItalic: 'выверенной точностью',
      quoteSuffix: 'каждого шва.',
      tags: ['Отлёжка полотна 24 ч', '120+ машин Juki и Siruba', 'Финальный ОТК AQL 2.5'],
      ctaLabel: 'Познакомиться с фабрикой',
      imageAlt: 'Специалист отпаривает плотный хлопковый свитшот на фабрике Mays Textile',
    },
    aboutPageExtra: {
      metaPills: ['Ташкент, Узбекистан', 'Полный цикл трикотажа', 'OEM и Private Label'],
      photoCaption:
        'Промышленные швейные линии Juki на нашей производственной площадке в Ташкенте.',
      storyEyebrow: 'О фабрике',
      storyTitle: 'Созданы для брендов, которым нужна предсказуемость прямого производства',
      storyParagraphs: [
        'Mays Textile работает в Ташкенте — в центре узбекского хлопкового кластера. Мы не посредники: разработка лекал, проверка полотна, раскрой, пошив, отделка и экспортная упаковка выполняются на одной площадке под единым контролем.',
        'Независимо от того, запускаете ли вы капсулу от 300 единиц или регулярные сезонные тиражи свыше 20 000 штук, один персональный менеджер сопровождает ваш Tech Pack, выкрасы, образцы и отгрузку.',
      ],
      chainTitle: 'Преимущество вертикальной цепочки',
      chainSteps: [
        {
          code: '01',
          title: 'Узбекский гребенной хлопок',
          detail: 'Прямые контракты с локальными вязальными и красильными фабриками ускоряют поставку полотна.',
        },
        {
          code: '02',
          title: 'Собственный конструкторский отдел',
          detail: 'Оцифровка лекал, градация размеров и пошив образца внутри фабрики за 7–10 дней.',
        },
        {
          code: '03',
          title: 'Экспорт под ключ',
          detail: 'Оформление EUR.1 / GSP+ и СТ-1 вместе с упаковочными листами и отчётом AQL 2.5.',
        },
      ],
      facilityEyebrow: 'Внутри фабрики',
      facilityTitle: 'Современный парк машин, чёткие линии и открытый аудит',
      facilitySubtitle:
        'Производство разделено на четыре профильных участка — от входного контроля рулонов до экспортного склада.',
      departments: [
        {
          number: '01',
          title: 'САПР и раскройный цех',
          spec: 'Цифровая раскладка и градация',
          description:
            'Полотно отлёживается 24 часа перед настилом, что исключает перекос и даёт точную геометрию кроя.',
        },
        {
          number: '02',
          title: 'Швейные линии',
          spec: '120+ машин Juki и Siruba',
          description:
            'Отдельные потоки под кулирку, планки поло и тяжёлый футер с плоским и распошивальным швом.',
        },
        {
          number: '03',
          title: 'Брендирование и ВТО',
          spec: 'Принт, вышивка и паропрессы',
          description:
            'Шелкография, вышивка, вшивные ярлыки, навесные бирки и промышленное отпаривание готовых изделий.',
        },
        {
          number: '04',
          title: 'ОТК и экспортный склад',
          spec: 'Финальный аудит AQL 2.5',
          description:
            'Сплошной визуальный контроль и выборочный промер партии перед упаковкой в экспортные короба.',
        },
      ],
      valuesEyebrow: 'Принципы работы',
      valuesTitle: 'На чём строится каждая производственная партия',
      visitEyebrow: 'Визит и аудит',
      visitTitle: 'Посетите фабрику в Ташкенте лично или по видеосвязи',
      visitDescription:
        'Мы открыты для основателей брендов, байеров и независимых инспекторов (SGS, Intertek) — покажем линии, образцы полотен и познакомим с командой.',
      visitPrimaryCta: 'Запланировать визит',
      visitSecondaryCta: 'Смотреть этапы работы',
      ctaTitle: 'Готовы запустить следующую коллекцию?',
    },
  },
  uz: {
    trustBar: [
      '100% O‘zbekiston taroqli paxtasi',
      'MOQ 300 donadan / rang',
      'Yevropaga GSP+ (0% boj)',
      'AQL 2.5 sifat nazorati',
      '14–21 kunda partiya tayyor',
    ],
    swatchLabel: 'Asosiy va buyurtma ranglar',
    pantoneSuffix: '+ Pantone bo‘yash',
    servicesCta: 'Ishlab chiqarishni muhokama qilish',
    fabricsSection: {
      eyebrow: 'Matolar va zichlik (GSM)',
      title: 'Uzoq muddat xizmat qiladigan trikotaj paxta matolari',
      subtitle:
        'O‘zbekiston taroqli paxtasidan (Penye) kirishishi nazorat qilingan, yumshoq va Pantone bo‘yicha bo‘yaladigan matolar bilan ishlaymiz.',
      compositionLabel: 'Tarkibi',
      gsmLabel: 'Zichlik (GSM)',
      shrinkageLabel: 'Kirishish',
      finishLabel: 'Ishlov berish',
      bestForLabel: 'Nimalarga mos',
      moqLabel: 'Rang bo‘yicha MOQ',
      ctaLabel: 'Mato namunalarini so‘rash',
      items: [
        {
          id: 'single-jersey',
          name: 'Kulirka (Single Jersey)',
          gsm: '160 – 240 GSM',
          composition: '100% taroqli paxta (Penye) yoki 95/5 paxta-elastan',
          shrinkage: '≤ 3% oldindan barqarorlashtirilgan',
          finish: 'Silikon va bio-enzim yuvish',
          bestFor: 'Futbolkalar, longslivlar, uy kiyimlari',
          moq: '300 dona / rang',
          description:
            'Nafas oluvchi, silliq yuzali trikotaj — ham yengil bazaviy, ham zich oversize futbolkalar va trafaret bosma uchun ideal.',
          image: '/images/detail-fabric-weave.jpg',
        },
        {
          id: 'lacoste-pique',
          name: 'Pike (Lacoste Piqué)',
          gsm: '200 – 240 GSM',
          composition: '100% taroqli paxta yoki 95/5 paxta-elastan',
          shrinkage: '≤ 3% barqaror',
          finish: 'Merserizatsiya / enzim ishlovi',
          bestFor: 'Polo ko‘ylaklar, korporativ trikotaj',
          moq: '300 dona / rang',
          description:
            'Asalari uyasi naqshli zich pike matosi, rangiga mos to‘qilgan yoqa va manjetlar bilan — ko‘p yuvilganda ham shaklini yo‘qotmaydi.',
          image: '/images/product-polo-shirts.jpg',
        },
        {
          id: 'french-terry',
          name: '2-ipli futer (French Terry)',
          gsm: '280 – 340 GSM',
          composition: '100% paxta yoki 80/20 paxta-poliester',
          shrinkage: '≤ 2.5% kompaktlangan',
          finish: 'Ichki halqali, ustki anti-pilling',
          bestFor: 'Svitshotlar, 4-fasl xudilar, joggerlar',
          moq: '300 dona / rang',
          description:
            'To‘rt faslga mos zich halqali futer — manjet va bel qismida shakl saqlovchi 2×2 kashkorse bilan mukammal uyg‘unlashadi.',
          image: '/images/detail-stitching.jpg',
        },
        {
          id: 'brushed-fleece',
          name: '3-ipli tukli futer (Brushed Fleece)',
          gsm: '360 – 460 GSM',
          composition: '80% taroqli paxta / 20% poliester (yoki 100% paxta)',
          shrinkage: '≤ 2.5% kompaktlangan',
          finish: 'Yumshoq ichki nachyos, tivitlanishga qarshi',
          bestFor: 'Og‘ir xudilar, qishki joggerlar, zip-xudilar',
          moq: '300 dona / rang',
          description:
            'Shaklini ushlab turuvchi og‘ir futer — ikki qavatli kapyushon va mustahkam qo‘sh chokli premium kiyimlar uchun.',
          image: '/images/product-hoodies.jpg',
        },
      ],
    },
    exportSection: {
      eyebrow: 'O‘zbekiston ustunligi va eksport',
      title: 'Mahalliy paxta zanjiri va Yevropa hamda MDHga bojsiz eksport',
      subtitle:
        'Toshkentdagi ishlab chiqarish mahalliy sifatli xomashyo, tayyor eksport hujjatlari va tezkor logistikani birlashtiradi.',
      pillars: [
        {
          code: 'EU GSP+',
          title: 'Yevropa Ittifoqiga 0% bojxona boji',
          description:
            'O‘zbekistondan eksport qilinadigan trikotaj mahsulotlari EUR.1 / REX hujjatlari bilan YeI davlatlariga bojsiz kiradi.',
        },
        {
          code: 'ST-1',
          title: 'MDH va mintaqaviy yo‘nalish',
          description:
            'Rossiya, Qozog‘iston va qo‘shni bozorlarga har haftalik avto hamda temiryo‘l jo‘natmalari — to‘liq ST-1 hujjatlari bilan.',
        },
        {
          code: 'INCOTERMS',
          title: 'EXW, FCA, FOB va DDP shartlari',
          description:
            'Toshkentdagi omborimizdan topshirish yoki ishonchli logistika hamkorlari orqali manzilingizgacha yetkazib berish.',
        },
        {
          code: 'NAMUNA',
          title: '7–10 kunda namuna tayyorlash',
          description:
            'Asosiy bichishdan oldin Tech Pack yoki jismoniy namuna asosida proto, fit va pre-production (PP) namunalari tikiladi.',
        },
      ],
      capacityStats: [
        { value: '120+', label: 'Juki va Siruba sanoat mashinalari' },
        { value: 'CAD/CAM', label: 'Raqamli andoza va aniq bichish' },
        { value: 'AQL 2.5', label: 'Oraliq va yakuniy sifat auditi' },
        { value: '7–10 kun', label: 'Namuna ishlab chiqish muddati' },
      ],
      ctaLabel: 'Eksport buyurtmasini rejalashtirish',
    },
    faqSection: {
      eyebrow: 'B2B savol-javoblar',
      title: 'Xalqaro xaridorlardan eng ko‘p tushadigan savollar',
      subtitle:
        'Namuna tikishdan oldin barcha shartlar ochiq va aniq. Maxsus talabingiz bo‘lsa, Tech Pack yuboring.',
      items: [
        {
          question: 'Minimal buyurtma hajmi (MOQ) qancha?',
          answer:
            'Ombordagi tayyor matolardan foydalanganda standart MOQ model va rang boshiga 300 donadan (S–XXL gacha 5 ta o‘lchamda) boshlanadi. Pantone bo‘yicha maxsus bo‘yashda MOQ mato zichligiga qarab odatda 500–800 donani tashkil etadi.',
        },
        {
          question: 'Namuna qancha vaqtda tayyorlanadi va narxi qanday?',
          answer:
            'Mato va o‘lcham jadvali tasdiqlangach, proto va fit namunalari 7–10 ish kunida tayyorlanadi. Namuna to‘lovi asosiy partiya tasdiqlanganda umumiy summadan chegirib beriladi.',
        },
        {
          question: 'Tayyor Tech Pack bo‘lmasa ham ish boshlash mumkinmi?',
          answer:
            'Ha. Siz bizga jismoniy namuna (referens), o‘lcham jadvali yoki eskiz yuborishingiz mumkin. Konstruktorlarimiz andozani raqamlashtiradi, barcha o‘lchamlarga gradatsiya qiladi va tasdiqlash uchun spetsifikatsiya tayyorlaydi.',
        },
        {
          question: 'Pantone bo‘yash va Private Label (yorliq, qadoqlash) qilasizlarmi?',
          answer:
            'Ha. Asosiy bo‘yashdan oldin Pantone TCX bo‘yicha lab-dip rang namunasini tasdiqlaymiz. Shuningdek, to‘qima yorliq, tarkib birkasi, osma birka, trafaret bosma, kashta va maxsus qadoqlashni to‘liq bajaramiz.',
        },
        {
          question: 'To‘lov va yetkazib berish (Incoterms) shartlari qanday?',
          answer:
            'Standart tartib: pre-production (PP) namuna tasdiqlangach 30–50% oldindan to‘lov va jo‘natishdan oldin qoldiq to‘lov (doimiy yirik hamkorlar uchun L/C akkreditiv mavjud). EXW Toshkent, FCA, FOB va DDP bo‘yicha ishlaymiz.',
        },
        {
          question: 'Jo‘natishdan oldin mustaqil sifat inspeksiyasi o‘tkazish mumkinmi?',
          answer:
            'Albatta. Har bir partiya ichki 4-point mato nazorati va AQL 2.5 yakuniy tekshiruvidan o‘tadi. Shuningdek, SGS, Intertek yoki sizning vakilingiz fabrikamizda tekshiruv o‘tkazishi mumkin.',
        },
      ],
    },
    orderEstimator: {
      title: 'Hajmga qarab taxminiy ishlab chiqarish muddati',
      sampleLabel: 'Namuna',
      bulkLabel: 'Asosiy partiya',
      dyeingLabel: 'Rang imkoniyati',
      tiers: [
        {
          id: 'small',
          quantityLabel: '300 – 500 dona',
          sampleTime: '7–10 kun',
          bulkTime: '14–18 kun',
          dyeingNote: 'Tayyor ombor ranglari',
        },
        {
          id: 'medium',
          quantityLabel: '1 000 – 3 000 dona',
          sampleTime: '7–10 kun',
          bulkTime: '18–24 kun',
          dyeingNote: 'Ombor + Pantone bo‘yash',
        },
        {
          id: 'large',
          quantityLabel: '5 000+ dona',
          sampleTime: '5–8 kun (ustuvor)',
          bulkTime: '25–35 kun (bosqichma-bosqich)',
          dyeingNote: 'Maxsus to‘qish va Pantone',
        },
      ],
    },
    processJumpLabel: 'Ishlab chiqarish bosqichlari',
    factoryBand: {
      eyebrow: 'Toshkentdagi mahorat',
      quotePrefix: 'Har bir kiyim taroqli paxtadan boshlanib, har bir chokda',
      quoteItalic: 'aniq intizom',
      quoteSuffix: 'bilan yakunlanadi.',
      tags: ['24 soat mato dam olishi', '120+ Juki va Siruba liniyasi', 'AQL 2.5 sifat nazorati'],
      ctaLabel: 'Fabrika bilan tanishish',
      imageAlt: 'Mays Textile fabrikasida og‘ir paxta svitshotini bug‘li dazmollash jarayoni',
    },
    aboutPageExtra: {
      metaPills: ['Toshkent, O‘zbekiston', 'To‘liq sikl trikotaj', 'OEM va Private Label'],
      photoCaption:
        'Toshkentdagi ishlab chiqarish seximizdagi zamonaviy Juki sanoat tikuv liniyalari.',
      storyEyebrow: 'Biz kimmiz',
      storyTitle: 'To‘g‘ridan-to‘g‘ri va barqaror fabrika izlayotgan brendlar uchun yaratilgan',
      storyParagraphs: [
        'Mays Textile O‘zbekiston paxta-to‘qimachilik markazi — Toshkentda faoliyat yuritadi. Biz vositachi emasmiz: andoza tayyorlash, mato nazorati, bichish, tikish, bezak berish va eksport qadoqlash bir tom ostida amalga oshiriladi.',
        '300 donalik kapsula kolleksiyasi yoki 20 000+ donalik mavsumiy partiya bo‘lishidan qat’i nazar, bitta mas’ul menejer Tech Pack, rang namunalari (lab-dip), PP namuna va yuklash jarayonini to‘liq nazorat qiladi.',
      ],
      chainTitle: 'Vertikal ta’minot ustunligi',
      chainSteps: [
        {
          code: '01',
          title: 'Mahalliy O‘zbekiston paxtasi',
          detail: 'Mahalliy to‘qish va bo‘yash fabrikalari bilan to‘g‘ridan-to‘g‘ri hamkorlik mato muddatini qisqartiradi.',
        },
        {
          code: '02',
          title: 'Ichki konstruktorlik bo‘limi',
          detail: 'Andozalarni raqamlashtirish, o‘lcham gradatsiyasi va namuna tikish 7–10 kunda bajariladi.',
        },
        {
          code: '03',
          title: 'Eksportga tayyor jo‘natma',
          detail: 'EUR.1 / GSP+ va ST-1 hujjatlari AQL 2.5 tekshiruv hisoboti bilan birga rasmiylashtiriladi.',
        },
      ],
      facilityEyebrow: 'Fabrika ichida',
      facilityTitle: 'Zamonaviy uskunalar, tartibli liniyalar va ochiq audit',
      facilitySubtitle:
        'Har bir mahsulot mato rulonidan eksport qutisigacha to‘rtta ixtisoslashgan sex orqali aniq nazoratda o‘tadi.',
      departments: [
        {
          number: '01',
          title: 'CAD andoza va bichish',
          spec: 'Raqamli gradatsiya va raskladka',
          description:
            'Mato bichishdan oldin 24 soat dam oldiriladi — bu yuvilgandan keyin qiyshayishning oldini oladi.',
        },
        {
          number: '02',
          title: 'Tikuv liniyalari',
          spec: '120+ Juki va Siruba mashinalari',
          description:
            'Kulirka, polo yoqalari va og‘ir futer uchun ixtisoslashgan qo‘sh chok va flatlock liniyalari.',
        },
        {
          number: '03',
          title: 'Brendlash va pardozlash',
          spec: 'Print, kashta va bug‘li press',
          description:
            'Trafaret bosma, kashta, to‘qima yorliqlar, osma birkalar va sanoat bug‘li dazmollash.',
        },
        {
          number: '04',
          title: 'Sifat nazorati va eksport',
          spec: 'AQL 2.5 yakuniy tekshiruv',
          description:
            '100% vizual ko‘rik hamda o‘lcham auditi, so‘ng individual paketlash va eksport qutilariga joylash.',
        },
      ],
      valuesEyebrow: 'Ish tamoyillarimiz',
      valuesTitle: 'Har bir partiya ortidagi qadriyatlar',
      visitEyebrow: 'Tashrif va audit',
      visitTitle: 'Toshkentdagi fabrikamizga shaxsan keling yoki jonli video-tur buyurtma qiling',
      visitDescription:
        'Brend asoschilari, xarid menejerlari va mustaqil inspektorlarni (SGS, Intertek) tikuv liniyalarimiz va mato omborimiz bilan tanishishga taklif qilamiz.',
      visitPrimaryCta: 'Tashrifni belgilash',
      visitSecondaryCta: 'Ishlab chiqarish jarayoni',
      ctaTitle: 'Keyingi kolleksiyangizni birga boshlaylikmi?',
    },
  },
}
