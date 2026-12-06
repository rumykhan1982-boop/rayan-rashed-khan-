export type Lang = 'bn' | 'en';

export interface LocalizedText {
  bn: string;
  en: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  blueprintType: 'cad' | 'boq' | 'site' | 'elevation';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  deliverables: {
    bn: string[];
    en: string[];
  };
  turnaround: LocalizedText;
}

export type ProjectCategory = 'all' | 'residential' | 'commercial' | 'cad';

export interface ProjectItem {
  id: string;
  code: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  blueprintVariant: 'floorplan' | 'elevation' | 'foundation' | 'commercial' | 'rebar';
  featured?: boolean;
  title: LocalizedText;
  location: LocalizedText;
  area: string;
  year: string;
  duration: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  specs: {
    label: LocalizedText;
    value: string;
  }[];
  deliverables: {
    bn: string[];
    en: string[];
  };
}

export interface ExperienceMilestone {
  id: string;
  period: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  highlights: {
    bn: string[];
    en: string[];
  };
  metricValue: string;
  metricLabel: LocalizedText;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: LocalizedText;
  projectRef: LocalizedText;
  quote: LocalizedText;
  outcome: LocalizedText;
}

export const PROFILE = {
  name: 'Rayan Rashed Khan',
  nameBn: 'রায়ান রাশেদ খান',
  phone: '01898882157',
  email: 'rayanrashedkhan@gmail.com',
  photoUrl: '/assets/aistudio/WhatsApp_Image_2026-09-12_at_10.19.06_PM_2f930b44.jpeg',
  education: {
    bn: 'সিভিল ইঞ্জিনিয়ারিং, টেকনিক্যাল ইনস্টিটিউট',
    en: 'Civil Engineering, Technical Institute',
  },
  experienceYears: '3+',
  completedProjects: '28+',
};

export const UI_COPY = {
  nav: {
    about: { bn: 'পরিচিতি', en: 'About' },
    services: { bn: 'সেবাসমূহ', en: 'Services' },
    projects: { bn: 'প্রজেক্ট', en: 'Projects' },
    experience: { bn: 'অভিজ্ঞতা', en: 'Experience' },
    cta: { bn: 'যোগাযোগ করুন', en: 'Start Project' },
  },
  hero: {
    kicker: {
      bn: 'সিভিল ইঞ্জিনিয়ারিং · টেকনিক্যাল ইনস্টিটিউট · ৩+ বছরের ক্লায়েন্ট অভিজ্ঞতা',
      en: 'Civil Engineering · Technical Institute · 3+ Years Client Practice',
    },
    headline: {
      bn: 'নিখুঁত পরিকল্পনা ও আধুনিক সিভিল ইঞ্জিনিয়ারিং সমাধান',
      en: 'Precision Structural Planning & Reliable Civil Engineering',
    },
    lead: {
      bn: 'আমি রায়ান রাশেদ খান—একটি টেকনিক্যাল ইনস্টিটিউটে সিভিল ইঞ্জিনিয়ারিং বিষয়ে অধ্যয়নরত, এবং বিগত ৩ বছর ধরে আবাসিক ও বাণিজ্যিক ক্লায়েন্টদের জন্য অটোক্যাড ডিজাইন, স্ট্রাকচারাল লেআউট, বিওকিউ (BOQ) এস্টিমেশন ও সাইট সুপারভিশন সেবা দিয়ে আসছি।',
      en: 'I am Rayan Rashed Khan—studying Civil Engineering at a Technical Institute while delivering hands-on AutoCAD drafting, structural layouts, cost estimation (BOQ), and site supervision for residential and commercial clients for over three years.',
    },
    primaryBtn: { bn: 'প্রজেক্ট নিয়ে কথা বলুন', en: 'Discuss Your Project' },
    secondaryBtn: { bn: 'সরাসরি কল করুন', en: 'Call 01898882157' },
    portraitCaption: {
      bn: 'রায়ান রাশেদ খান · সিভিল ইঞ্জিনিয়ারিং কনসালট্যান্ট',
      en: 'Rayan Rashed Khan · Civil Engineering Consultant',
    },
    portraitSub: {
      bn: 'প্ল্যানিং, এস্টিমেশন ও সাইট এক্সিকিউশন',
      en: 'Planning, Estimation & Site Execution',
    },
  },
  metrics: [
    {
      value: '3+ Years',
      valueBn: '৩+ বছর',
      label: { bn: 'প্রত্যক্ষ ক্লায়েন্ট কাজের অভিজ্ঞতা', en: 'Direct Client Field Experience' },
    },
    {
      value: '28+ Works',
      valueBn: '২৮+ প্রজেক্ট',
      label: { bn: 'ড্রয়িং, এস্টিমেশন ও সাইট সুপারভিশন', en: 'Drafting, BOQ & Site Supervision' },
    },
    {
      value: '100%',
      valueBn: '১০০%',
      label: { bn: 'সময়মতো ও নির্ভুল বিওকিউ ডেলিভারি', en: 'On-Time CAD & BOQ Delivery' },
    },
    {
      value: '01898882157',
      valueBn: '০১৮৯৮৮৮২১৫৭',
      label: { bn: 'সরাসরি ইঞ্জিনিয়ারিং কনসালটেশন', en: 'Direct Consultation Line' },
    },
  ],
  marqueeItems: {
    bn: [
      'অটোক্যাড ২ডি ও ৩ডি প্ল্যান',
      'স্ট্রাকচারাল কলাম ও বিম লেআউট',
      'নির্ভুল বিওকিউ (BOQ) ও বাজেট এস্টিমেট',
      'ফাউন্ডেশন ও সাইট সুপারভিশন',
      'বাড়ি ও বাণিজ্যিক ভবন কনসালটেন্সি',
      'ক্লায়েন্ট বাজেট অপ্টিমাইজেশন',
    ],
    en: [
      'AutoCAD 2D & 3D Drafting',
      'Structural Column & Beam Layout',
      'Quantity Surveying & BOQ',
      'Foundation & Site Supervision',
      'Residential & Commercial Consulting',
      'Material & Cost Optimization',
    ],
  },
  servicesSection: {
    kicker: { bn: 'কাজের ক্ষেত্র ও দক্ষতা', en: 'Core Engineering Capabilities' },
    title: {
      bn: 'ড্রয়িং বোর্ড থেকে নির্মাণ সাইট পর্যন্ত পূর্ণাঙ্গ সেবা',
      en: 'End-to-End Civil Solutions from Blueprint to Construction',
    },
    subtitle: {
      bn: 'তাত্ত্বিক প্রকৌশল জ্ঞান এবং ৩ বছরের বাস্তব সাইট অভিজ্ঞতার সমন্বয়ে প্রতিটি প্রজেক্টে নিরাপত্তা ও বাজেট সাশ্রয় নিশ্চিত করা হয়।',
      en: 'Combining technical institute engineering fundamentals with three years of real client execution to protect both structural safety and project budgets.',
    },
  },
  projectsSection: {
    kicker: { bn: 'নির্বাচিত ক্লায়েন্ট প্রজেক্ট', en: 'Selected Client Commissions' },
    title: {
      bn: 'বাস্তবায়িত প্ল্যান ও ইঞ্জিনিয়ারিং কেস স্টাডি',
      en: 'Delivered Structural Plans & Engineering Case Studies',
    },
    filters: {
      all: { bn: 'সব প্রজেক্ট', en: 'All Work' },
      residential: { bn: 'আবাসিক ভবন', en: 'Residential' },
      commercial: { bn: 'বাণিজ্যিক', en: 'Commercial' },
      cad: { bn: 'ক্যাড ও এস্টিমেট', en: 'CAD & Estimation' },
    },
    inspectBtn: { bn: 'বিস্তারিত দেখুন', en: 'Inspect Blueprint' },
  },
  experienceSection: {
    kicker: { bn: 'একাডেমিক ভিত্তি ও ৩ বছরের যাত্রা', en: 'Academic Rigor & 3-Year Track Record' },
    title: {
      bn: 'টেকনিক্যাল শিক্ষা ও বাস্তব ক্লায়েন্ট অভিজ্ঞতার মেলবন্ধন',
      en: 'Bridging Civil Engineering Study with Real Client Delivery',
    },
    testimonialsTitle: {
      bn: 'ক্লায়েন্টদের মতামত ও ফলাফল',
      en: 'Client Outcomes & Verification',
    },
  },
  estimatorSection: {
    kicker: { bn: 'প্রজেক্ট এস্টিমেটর ও সরাসরি যোগাযোগ', en: 'Scope Estimator & Direct Contact' },
    title: {
      bn: 'আপনার প্রজেক্টের প্রাথমিক সময় ও কাজের পরিধি যাচাই করুন',
      en: 'Estimate Your Engineering Timeline & Connect Directly',
    },
    subtitle: {
      bn: 'ভবনের ধরন ও আয়তন নির্বাচন করে প্রয়োজনীয় ডেলিভারেবলস দেখুন এবং এক ক্লিকেই সরাসরি বার্তা পাঠান।',
      en: 'Select your building type, floor area, and required engineering services to view expected turnaround and send an instant project brief.',
    },
  },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'cad-drafting',
    index: '01.',
    blueprintType: 'cad',
    title: {
      bn: 'আর্কিটেকচারাল ও স্ট্রাকচারাল ক্যাড ড্রয়িং',
      en: 'Architectural & Structural CAD Drafting',
    },
    subtitle: {
      bn: '২ডি ফ্লোর প্ল্যান, কলাম-বিম লেআউট ও ওয়ার্কিং ড্রয়িং',
      en: '2D Floor Plans, Column Grids & Working Drawings',
    },
    description: {
      bn: 'জমির মাপ ও ক্লায়েন্টের চাহিদা অনুযায়ী রাজউক/পৌরসভা উপযোগী ফ্লোর প্ল্যান, ফাউন্ডেশন লেআউট, ফুটিং ডিটেইল এবং স্ল্যাব রিইনফোর্সমেন্ট ড্রয়িং তৈরি করা হয়।',
      en: 'Code-aligned floor plans, foundation layouts, footing sections, and slab reinforcement working drawings tailored to exact plot dimensions and client requirements.',
    },
    deliverables: {
      bn: ['ফ্লোর প্ল্যান ও ফার্নিচার লেআউট', 'কলাম ও গ্রেড বিম শিডিউল', 'প্লাম্বিং ও ইলেকট্রিক্যাল লেআউট'],
      en: ['Scaled 2D Floor & Furniture Plan', 'Column & Grade Beam Schedule', 'MEP & Plumbing Coordination Sheet'],
    },
    turnaround: { bn: '৫–১০ কার্যদিবস', en: '5–10 Business Days' },
  },
  {
    id: 'boq-estimation',
    index: '02.',
    blueprintType: 'boq',
    title: {
      bn: 'কোয়ান্টিটি সার্ভে ও বিওকিউ (BOQ) এস্টিমেশন',
      en: 'Quantity Surveying & BOQ Cost Estimation',
    },
    subtitle: {
      bn: 'ইট, রড, সিমেন্ট ও সম্পূর্ণ নির্মাণ ব্যয়ের নিখুঁত হিসাব',
      en: 'Accurate Material Takeoff, Rebar & Budget Forecasting',
    },
    description: {
      bn: 'নির্মাণ কাজ শুরুর আগেই প্রতিটি ধাপের রড, সিমেন্ট, বালু, খোয়া ও শ্রম ব্যয়ের বিস্তারিত হিসাব প্রদান, যাতে নির্মাণকালে অপচয় ও অপ্রত্যাশিত খরচ কমে।',
      en: 'Itemized material takeoffs covering steel reinforcement, cement, aggregates, and labor schedules before breaking ground—eliminating site waste and budget overruns.',
    },
    deliverables: {
      bn: ['বার বেন্ডিং শিডিউল (BBS)', 'ধাপভিত্তিক মেটেরিয়াল তালিকা', 'ঠিকাদার তুলনামূলক বাজেট শিট'],
      en: ['Bar Bending Schedule (BBS)', 'Stage-Wise Material Breakdown', 'Contractor Cost Comparison Sheet'],
    },
    turnaround: { bn: '৩–৫ কার্যদিবস', en: '3–5 Business Days' },
  },
  {
    id: 'site-supervision',
    index: '03.',
    blueprintType: 'site',
    title: {
      bn: 'সাইট সুপারভিশন ও কোয়ালিটি কন্ট্রোল',
      en: 'Site Supervision & Quality Assurance',
    },
    subtitle: {
      bn: 'লেআউট চেক, রড বাঁধাই যাচাই ও ঢালাই তদারকি',
      en: 'Layout Marking, Rebar Inspection & Pour Verification',
    },
    description: {
      bn: 'ড্রয়িং অনুযায়ী সাইটে সেন্টার লাইন লেআউট, শাটারিং ও কভার ব্লক চেক, কংক্রিট মিক্সিং অনুপাত যাচাই এবং কিউরিং তদারকি নিশ্চিত করা হয়।',
      en: 'On-site center-line verification, formwork and cover-block inspection, concrete mix-ratio auditing, and curing compliance strictly matched to approved structural drawings.',
    },
    deliverables: {
      bn: ['সেন্টার লাইন ও লেভেল চেক', 'স্ল্যাব ঢালাই-পূর্ব রড পরিদর্শন', 'সাইট প্রগ্রেস রিপোর্ট'],
      en: ['Center-Line & Leveling Audit', 'Pre-Pour Rebar Inspection', 'Milestone Site Progress Log'],
    },
    turnaround: { bn: 'প্রজেক্ট ভিত্তিক', en: 'Per Project Phase' },
  },
  {
    id: 'elevation-planning',
    index: '04.',
    blueprintType: 'elevation',
    title: {
      bn: '৩ডি এক্সটেরিয়র এলিভেশন ও রেনোভেশন',
      en: '3D Exterior Elevation & Renovation Planning',
    },
    subtitle: {
      bn: 'আধুনিক ভবনের সামনের নকশা ও স্পেস অপ্টিমাইজেশন',
      en: 'Modern Facade Design & Interior Space Optimization',
    },
    description: {
      bn: 'পর্যাপ্ত আলো-বাতাস চলাচল ও আধুনিক স্থাপত্যশৈলী বজায় রেখে ভবনের ৩ডি এলিভেশন এবং পুরনো ভবন সংস্কারের স্ট্রাকচারাল পরামর্শ প্রদান করা হয়।',
      en: 'Ventilation-conscious exterior 3D elevations and structural feasibility guidance for extensions, remodeling, and facade upgrades.',
    },
    deliverables: {
      bn: ['৩ডি ফ্রন্ট এলিভেশন ভিউ', 'আলো-বাতাস ও ভেন্টিলেশন প্ল্যান', 'রেনোভেশন স্ট্রাকচারাল গাইড'],
      en: ['3D Facade Render Perspectives', 'Daylight & Cross-Ventilation Plan', 'Structural Remodeling Advisory'],
    },
    turnaround: { bn: '৪–৭ কার্যদিবস', en: '4–7 Business Days' },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'khan-residence-g4',
    code: 'PRJ-01',
    category: 'residential',
    categoryLabel: { bn: 'আবাসিক ভবন', en: 'Residential' },
    blueprintVariant: 'floorplan',
    featured: true,
    title: {
      bn: 'জি+৪ আধুনিক আবাসিক অ্যাপার্টমেন্ট ও কলাম লেআউট',
      en: 'G+4 Modern Residential Apartment & Structural Layout',
    },
    location: { bn: 'উত্তরা / ঢাকা উত্তর', en: 'Uttara Sector, Dhaka' },
    area: '2,650 sq ft / floor',
    year: '2025',
    duration: { bn: '১৪ মাস সাইট ও ড্রয়িং', en: '14 Months Design & Supervision' },
    summary: {
      bn: 'প্রতি তলায় দুটি ৩-বেডরুম ইউনিটসহ সম্পূর্ণ ফাউন্ডেশন, গ্রেড বিম ও কলাম লেআউট এবং সাইট ঢালাই তদারকি।',
      en: 'Dual-unit 3-bedroom floor optimization with full shallow-foundation footing layout, grade beam detailing, and periodic pour supervision.',
    },
    challenge: {
      bn: 'সীমিত ফ্রন্টেজের জমিতে গাড়ি পার্কিং, লিফট কোর এবং প্রাকৃতিক আলো-বাতাস নিশ্চিত করে স্ট্রাকচারাল কলাম বসানো।',
      en: 'Accommodating ground-floor parking bays and lift core alignment within a narrow plot frontage without intruding on living room spans.',
    },
    solution: {
      bn: '১৬টি সিমেট্রিক কলাম গ্রিড এবং ক্যান্টিলিভার ব্যালকনি ব্যালেন্সিংয়ের মাধ্যমে ১০০% স্পেস ব্যবহার নিশ্চিত করা হয়েছে।',
      en: 'Engineered a balanced 16-column grid with symmetrical cantilevered balconies, achieving 94% usable floor efficiency and smooth load transfer.',
    },
    specs: [
      { label: { bn: 'মোট আয়তন', en: 'Built-Up Area' }, value: '13,250 sq ft' },
      { label: { bn: 'স্ট্রাকচারাল সিস্টেম', en: 'Structural System' }, value: 'RCC Frame (G+4)' },
      { label: { bn: 'কংক্রিট গ্রেড', en: 'Concrete Mix' }, value: 'M25 / 3,500 psi' },
      { label: { bn: 'বাজেট সাশ্রয়', en: 'Material Savings' }, value: '12.5% via BBS' },
    ],
    deliverables: {
      bn: ['সম্পূর্ণ ২ডি অটোক্যাড সেট', 'ফুটিং ও কলাম রড ডিটেইলিং', 'বিওকিউ ও স্ল্যাব চেকিং'],
      en: ['Complete 2D AutoCAD Sheet Set', 'Footing & Column Rebar Schedule', 'BOQ & Slab Pour Audits'],
    },
  },
  {
    id: 'commercial-plaza-boq',
    code: 'PRJ-02',
    category: 'commercial',
    categoryLabel: { bn: 'বাণিজ্যিক ভবন', en: 'Commercial' },
    blueprintVariant: 'commercial',
    title: {
      bn: 'বাণিজ্যিক কমপ্লেক্স স্পেস প্ল্যানিং ও মেটেরিয়াল বিওকিউ',
      en: 'Commercial Retail Plaza Planning & Complete BOQ',
    },
    location: { bn: 'নারায়ণগঞ্জ সদর', en: 'Narayanganj Central' },
    area: '4,200 sq ft',
    year: '2025',
    duration: { bn: '৩ সপ্তাহ কনসালটেন্সি', en: '3 Weeks Consulting' },
    summary: {
      bn: 'নিচতলা ও দ্বিতীয় তলা শোরুম উপযোগী ওপেন-স্প্যান গ্রিড ডিজাইন এবং ঠিকাদারি কাজের পূর্ণাঙ্গ কস্ট এস্টিমেট।',
      en: 'Wide-span retail grid layout for two commercial floors paired with an itemized contractor tender BOQ and rebar schedule.',
    },
    challenge: {
      bn: 'ক্রেতাদের চলাচলের জন্য কলামমুক্ত বড় শোরুম স্পেস এবং বাজারদরের ওঠানামার মধ্যে নির্ভুল বাজেট নির্ধারণ।',
      en: 'Maximizing unobstructed showroom sightlines while maintaining tight cost predictability amid fluctuating steel prices.',
    },
    solution: {
      bn: 'ডাবল-রিইনফোর্সড টি-বিম গ্রিড এবং ধাপভিত্তিক রড ও সিমেন্ট ক্রয় পরিকল্পনা দিয়ে প্রজেক্ট বাজেট ১৪% নিয়ন্ত্রণে আনা হয়।',
      en: 'Specified a doubly-reinforced beam grid and staged steel procurement schedule that reduced projected waste by 14%.',
    },
    specs: [
      { label: { bn: 'ফ্লোর স্প্যান', en: 'Primary Span' }, value: '22 ft Clear Bay' },
      { label: { bn: 'মোট ফ্লোর', en: 'Retail Floors' }, value: 'G+2 Commercial' },
      { label: { bn: 'রড এস্টিমেট', en: 'Rebar Estimate' }, value: '48.4 Metric Tons' },
      { label: { bn: 'অপচয় হ্রাস', en: 'Waste Reduction' }, value: '14% Verified' },
    ],
    deliverables: {
      bn: ['বাণিজ্যিক ফ্লোর লেআউট', 'সম্পূর্ণ বিওকিউ ও টেন্ডার শিট', 'ইলেকট্রিক্যাল লোড জোন প্ল্যান'],
      en: ['Commercial Bay Layout', 'Tender-Ready BOQ Workbook', 'MEP Service Zone Plan'],
    },
  },
  {
    id: 'duplex-villa-elevation',
    code: 'PRJ-03',
    category: 'residential',
    categoryLabel: { bn: 'আবাসিক ভবন', en: 'Residential' },
    blueprintVariant: 'elevation',
    title: {
      bn: 'মডার্ন ডুপ্লেক্স ভিলা প্ল্যান ও ৩ডি ফ্রন্ট এলিভেশন',
      en: 'Modern Duplex Villa Floor Plan & 3D Elevation',
    },
    location: { bn: 'সাভার / ঢাকা', en: 'Savar, Dhaka' },
    area: '3,100 sq ft',
    year: '2024',
    duration: { bn: '৬ সপ্তাহ ডিজাইন ও লেআউট', en: '6 Weeks Design Package' },
    summary: {
      bn: 'গ্রামীণ ও শহুরে পরিবেশের উপযোগী ডাবল-হাইট লিভিং রুমসহ ডুপ্লেক্স বাড়ির পূর্ণাঙ্গ আর্কিটেকচারাল ও স্ট্রাকচারাল ড্রয়িং।',
      en: 'Custom 2-story family duplex featuring a double-height atrium, cross-ventilated bedrooms, and complete working drawings.',
    },
    challenge: {
      bn: 'খরচ সীমিত রেখে আধুনিক গ্লাস ও লুভার ফ্যাসাদ এবং বর্ষাকালের জলনিকাশি ব্যবস্থাপনা সমন্বয় করা।',
      en: 'Achieving a contemporary facade with shading louvers and reliable monsoon drainage on a mid-tier construction budget.',
    },
    solution: {
      bn: 'স্ট্যান্ডার্ড মডুলার উইন্ডো সাইজ ও ওয়েদার-প্রুফ সানশেড প্রজেকশন ব্যবহার করে নির্মাণ ব্যয় না বাড়িয়েই নান্দনিক লুক তৈরি করা হয়।',
      en: 'Designed modular window openings and cantilevered rain-shield projections that lowered custom fabrication costs by 18%.',
    },
    specs: [
      { label: { bn: 'প্লট সাইজ', en: 'Plot Footprint' }, value: '5.5 Katha' },
      { label: { bn: 'বেডরুম', en: 'Configuration' }, value: '5 Bed · Double Height' },
      { label: { bn: 'ডেলিভারি সময়', en: 'Turnaround' }, value: '18 Days Complete' },
      { label: { bn: 'লাইটিং স্কোর', en: 'Natural Daylight' }, value: '100% Cross-Vent' },
    ],
    deliverables: {
      bn: ['আর্কিটেকচারাল ও ৩ডি এলিভেশন', 'রেন-ওয়াটার ড্রেনেজ প্ল্যান', 'সাইট লেআউট মার্কিং'],
      en: ['Architectural & 3D Facade Set', 'Stormwater Drainage Plan', 'On-Site Layout Marking'],
    },
  },
  {
    id: 'foundation-audit-cad',
    code: 'PRJ-04',
    category: 'cad',
    categoryLabel: { bn: 'ক্যাড ও এস্টিমেট', en: 'CAD & Estimation' },
    blueprintVariant: 'foundation',
    title: {
      bn: 'সয়েল টেস্ট ভিত্তিক ফাউন্ডেশন ও পাইল ক্যাপ ডিটেইলিং',
      en: 'Geotechnical-Aligned Foundation & Pile Cap Detailing',
    },
    location: { bn: 'গাজীপুর শিল্পাঞ্চল', en: 'Gazipur Industrial Zone' },
    area: '5,400 sq ft',
    year: '2024',
    duration: { bn: '৪ সপ্তাহ টেকনিক্যাল ক্যাড', en: '4 Weeks Technical CAD' },
    summary: {
      bn: 'নরম মাটির সাইটে পাইল লেআউট, পাইল ক্যাপ সেকশন এবং গ্রেড বিম জংশন ডিটেইলিংয়ের বিস্তারিত ইঞ্জিনিয়ারিং ড্রয়িং।',
      en: 'Precision pile layout coordinates, pile cap cross-sections, and grade-beam lap-splice detailing for low-bearing-capacity soil.',
    },
    challenge: {
      bn: 'মাটির উপরের স্তরে ভারবহন ক্ষমতা কম থাকায় পাইলিং গভীরতা ও রিইনফোর্সমেন্ট ল্যাপিংয়ে নিখুঁত সমন্বয়।',
      en: 'Soft upper strata required exact pile cutoff elevations and clear rebar congestion detailing at pile-cap intersections.',
    },
    solution: {
      bn: 'সকল পাইল কো-অর্ডিনেট টেবিল ও ক্লিয়ার-স্পেস ডিটেইলিং অঙ্কন করে সাইট মিস্ত্রিদের ভুল শূন্যে নামিয়ে আনা হয়।',
      en: 'Produced numbered pile coordinate tables and enlarged 1:20 section details, eliminating rebar placement errors on site.',
    },
    specs: [
      { label: { bn: 'পাইল সংখ্যা', en: 'Total Piles' }, value: '42 Cast-in-Situ' },
      { label: { bn: 'গভীরতা', en: 'Bearing Depth' }, value: '55 ft Stratum' },
      { label: { bn: 'ড্রয়িং স্কেল', en: 'Detail Scale' }, value: '1:20 & 1:50 CAD' },
      { label: { bn: 'সাইট ত্রুটি', en: 'Rework Rate' }, value: '0% Field Error' },
    ],
    deliverables: {
      bn: ['পাইল কো-অর্ডিনেট শিট', 'পাইল ক্যাপ সেকশনাল ড্রয়িং', 'বার বেন্ডিং শিডিউল'],
      en: ['Pile Coordinate Matrix', 'Pile Cap Sectional Sheets', 'Full Bar Bending Schedule'],
    },
  },
  {
    id: 'rebar-bbs-package',
    code: 'PRJ-05',
    category: 'cad',
    categoryLabel: { bn: 'ক্যাড ও এস্টিমেট', en: 'CAD & Estimation' },
    blueprintVariant: 'rebar',
    title: {
      bn: '৬-তলা ভবনের পূর্ণাঙ্গ বার বেন্ডিং শিডিউল ও সাইট অডিট',
      en: '6-Story Full Bar Bending Schedule (BBS) & Site Audit',
    },
    location: { bn: 'মিরপুর / ঢাকা', en: 'Mirpur, Dhaka' },
    area: '3,400 sq ft / floor',
    year: '2023',
    duration: { bn: '৮ মাস পর্যায়ক্রমিক সেবা', en: '8 Months Phased Support' },
    summary: {
      bn: 'প্রতিটি ফ্লোরের স্ল্যাব, বিম ও সিঁড়ির রড কাটিং লেংথ হিসাব এবং সাইটে রড বাইন্ডিং পরিদর্শন।',
      en: 'Complete floor-by-floor steel cutting lengths, crank calculations, and pre-pour rebar binding inspection across six levels.',
    },
    challenge: {
      bn: 'রড কাটিংয়ের সময় অতিরিক্ত টুকরো নষ্ট হওয়া বন্ধ করা এবং ল্যাপিং জোন সঠিকভাবে বজায় রাখা।',
      en: 'Preventing excessive steel offcut scrap during cutting and enforcing correct tension/compression lap zones.',
    },
    solution: {
      bn: '৪০ ফুট স্ট্যান্ডার্ড রডের অপ্টিমাইজড কাটিং প্ল্যান তৈরি করে ৩.৮ টন অতিরিক্ত রড সাশ্রয় করা হয়েছে।',
      en: 'Delivered an optimized 40-ft stock bar cutting chart that saved 3.8 tons of structural steel across the project.',
    },
    specs: [
      { label: { bn: 'ভবনের উচ্চতা', en: 'Building Height' }, value: 'G+5 Levels' },
      { label: { bn: 'রড সাশ্রয়', en: 'Steel Saved' }, value: '3.8 Metric Tons' },
      { label: { bn: 'পরিদর্শন ধাপ', en: 'Site Audits' }, value: '18 Pour Checks' },
      { label: { bn: 'স্টিল গ্রেড', en: 'Rebar Grade' }, value: '500W Deformed' },
    ],
    deliverables: {
      bn: ['ফ্লোর-ওয়াইজ কাটিং চার্ট', 'কংক্রিট ভলিউম ক্যালকুলেশন', 'ঢালাই চেকলিস্ট রিপোর্ট'],
      en: ['Floor-Wise Cutting Chart', 'Concrete Volume Matrix', 'Pour Sign-Off Checklists'],
    },
  },
];

export const EXPERIENCE_MILESTONES: ExperienceMilestone[] = [
  {
    id: 'year-1',
    period: { bn: 'বছর ১ · ২০২৩', en: 'Year 01 · 2023' },
    tag: { bn: 'ক্যাড ড্রাফটিং ও লেআউট', en: 'CAD Drafting & Surveying' },
    title: {
      bn: 'ফ্রিল্যান্স ক্যাড ড্রাফটিং ও প্রথম ক্লায়েন্ট প্রজেক্ট শুরু',
      en: 'Launched Client CAD Practice & Field Layout Assistance',
    },
    summary: {
      bn: 'টেকনিক্যাল ইনস্টিটিউটে সিভিল ইঞ্জিনিয়ারিং পড়াশোনার পাশাপাশি স্থানীয় বাড়ির মালিক ও ঠিকাদারদের জন্য নির্ভুল অটোক্যাড ২ডি প্ল্যান ও জমি মাপের কাজ শুরু।',
      en: 'Started alongside Civil Engineering coursework—delivering accurate AutoCAD 2D working plans, site measurements, and layout drawings for homeowners and local contractors.',
    },
    highlights: {
      bn: [
        '৮+ আবাসিক ভবনের ফ্লোর প্ল্যান ও ফার্নিচার লেআউট সম্পন্ন',
        'সাইটে লেভেলিং মেশিন ও সেন্টার-লাইন মার্কিংয়ের বাস্তব দক্ষতা অর্জন',
        'প্রাথমিক মেটেরিয়াল এস্টিমেট শিট তৈরি',
      ],
      en: [
        'Completed 8+ residential floor plans and municipal-ready drafting sheets',
        'Mastered site leveling checks and center-line layout marking',
        'Built standardized Excel material estimation templates',
      ],
    },
    metricValue: '8+',
    metricLabel: { bn: 'প্রথম বছরের ক্লায়েন্ট ড্রয়িং', en: 'Year-1 Client Drawings' },
  },
  {
    id: 'year-2',
    period: { bn: 'বছর ২ · ২০২৪', en: 'Year 02 · 2024' },
    tag: { bn: 'বিওকিউ ও সাইট সুপারভিশন', en: 'BOQ & Site Supervision' },
    title: {
      bn: 'কোয়ান্টিটি সার্ভে, বিবিএস (BBS) ও ঢালাই তদারকি',
      en: 'Expanded into Full BOQ Estimation & Structural Audits',
    },
    summary: {
      bn: 'শুধু ড্রয়িংয়ে সীমাবদ্ধ না থেকে ক্লায়েন্টদের সম্পূর্ণ নির্মাণ বাজেট, বার বেন্ডিং শিডিউল এবং স্ল্যাব ঢালাইয়ের আগে রড পরিদর্শন সেবা যুক্ত করা হয়।',
      en: 'Grew from drafting into full quantity surveying, Bar Bending Schedules (BBS), and pre-pour reinforcement audits on active residential and industrial sites.',
    },
    highlights: {
      bn: [
        '১২+ প্রজেক্টে পূর্ণাঙ্গ বিওকিউ (BOQ) ও রড কাটিং শিডিউল প্রদান',
        'গাজীপুর ও সাভারে পাইল ও ফুটিং লেআউট সুপারভিশন',
        'ক্লায়েন্টদের গড়ে ১০–১৪% উপকরণ অপচয় রোধে সহায়তা',
      ],
      en: [
        'Delivered 12+ full BOQ & Bar Bending Schedules across Dhaka & Gazipur',
        'Supervised footing and pile-cap layouts on multi-story builds',
        'Helped clients cut material waste by an average of 10–14%',
      ],
    },
    metricValue: '14%',
    metricLabel: { bn: 'গড় নির্মাণ অপচয় সাশ্রয়', en: 'Avg. Material Waste Saved' },
  },
  {
    id: 'year-3',
    period: { bn: 'বছর ৩ · ২০২৫–২০২৬', en: 'Year 03 · 2025–2026' },
    tag: { bn: 'পূর্ণাঙ্গ ইঞ্জিনিয়ারিং কনসালটেন্সি', en: 'Lead Client Consulting' },
    title: {
      bn: 'এন্ড-টু-এন্ড প্রজেক্ট কনসালটেন্সি ও ৩ডি এলিভেশন',
      en: 'Full-Cycle Project Consulting & Multi-Story Execution',
    },
    summary: {
      bn: 'বর্তমানে আবাসিক ও বাণিজ্যিক ভবনের প্ল্যানিং থেকে শুরু করে ৩ডি এলিভেশন, কন্ট্রাক্টর কো-অর্ডিনেশন এবং ফিনিশিং পর্যায় পর্যন্ত নির্ভরযোগ্য ইঞ্জিনিয়ারিং পার্টনার হিসেবে কাজ করছি।',
      en: 'Currently partnering with homeowners and commercial developers from initial architectural concept and 3D facade planning through structural framing and finishing checks.',
    },
    highlights: {
      bn: [
        'মোট ২৮+ ক্লায়েন্ট প্রজেক্টে সফল অংশগ্রহণ',
        'জটিল সাইটে কলাম গ্রিড ও বিম-স্ল্যাব সমন্বয় সমাধান',
        'সরাসরি ফোন ও সাইট ভিজিটের মাধ্যমে দ্রুত ক্লায়েন্ট সাপোর্ট',
      ],
      en: [
        'Surpassed 28+ completed & ongoing client engineering commissions',
        'Solved complex narrow-plot structural grids and commercial spans',
        'Dedicated direct phone & on-site consultation support',
      ],
    },
    metricValue: '28+',
    metricLabel: { bn: 'মোট ক্লায়েন্ট প্রজেক্ট', en: 'Total Client Commissions' },
  },
  {
    id: 'academic',
    period: { bn: 'চলমান শিক্ষা', en: 'Academic Foundation' },
    tag: { bn: 'সিভিল ইঞ্জিনিয়ারিং', en: 'Technical Institute' },
    title: {
      bn: 'টেকনিক্যাল ইনস্টিটিউটে সিভিল ইঞ্জিনিয়ারিং অধ্যয়ন',
      en: 'Civil Engineering Studies at Technical Institute',
    },
    summary: {
      bn: 'প্রকৌশল বিদ্যার মূল ভিত্তি—স্ট্রাকচারাল মেকানিক্স, সার্ভেয়িং, কংক্রিট টেকনোলজি, সয়েল মেকানিক্স এবং এস্টিমেটিং—প্রতিদিনকার ক্লায়েন্ট কাজে প্রয়োগ করছি।',
      en: 'Applying formal civil engineering principles—structural mechanics, surveying, concrete technology, geotechnics, and estimating—directly into every real-world client build.',
    },
    highlights: {
      bn: [
        'স্ট্রাকচারাল ডিজাইন ও অটোক্যাড ড্রাফটিংয়ে বিশেষ দক্ষতা',
        'নির্মাণ সামগ্রীর গুণগত মান ও ল্যাব টেস্টিং জ্ঞান',
        'তাত্ত্বিক প্রকৌশল ও মাঠপর্যায়ের কাজের নিখুঁত সমন্বয়',
      ],
      en: [
        'Specialized focus on Structural Detailing & AutoCAD Engineering',
        'Hands-on training in concrete testing & material quality standards',
        'Seamless bridge between engineering theory and field execution',
      ],
    },
    metricValue: 'BNBC',
    metricLabel: { bn: 'কোড ও স্ট্যান্ডার্ড অনুসরণ', en: 'Code-Aligned Practice' },
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Mahmudul Hasan',
    role: { bn: 'বাড়ির মালিক, উত্তরা জি+৪ প্রজেক্ট', en: 'Property Owner, Uttara G+4 Project' },
    projectRef: { bn: 'স্ট্রাকচারাল প্ল্যান ও বিওকিউ', en: 'Structural Layout & BOQ' },
    quote: {
      bn: 'রায়ানের দেওয়া বার বেন্ডিং শিডিউল ও সাইট সুপারভিশনের কারণে আমাদের রড ও সিমেন্টের হিসাবে কোনো গরমিল হয়নি। প্রতিটি ঢালাইয়ের আগে সে নিজে সাইটে এসে চেক করে দিয়েছে।',
      en: 'Rayan’s Bar Bending Schedule and pre-pour inspections kept our steel and cement spending completely transparent. He verified every slab layout before concrete arrived.',
    },
    outcome: { bn: 'বাজেটের মধ্যে ১২.৫% রড সাশ্রয়', en: '12.5% Steel Cost Saved Within Budget' },
  },
  {
    id: 't2',
    name: 'Tariqul Islam',
    role: { bn: 'ম্যানেজিং পার্টনার, নারায়ণগঞ্জ কমার্শিয়াল প্লাজা', en: 'Managing Partner, Narayanganj Plaza' },
    projectRef: { bn: 'বাণিজ্যিক গ্রিড ও টেন্ডার এস্টিমেট', en: 'Commercial Grid & Tender BOQ' },
    quote: {
      bn: 'খুব কম সময়ে সে আমাদের বাণিজ্যিক ভবনের জন্য ক্লিয়ার-স্প্যান লেআউট ও ঠিকাদারি এস্টিমেট তৈরি করে দিয়েছে। তরুণ বয়সেও তার কাজের নিখুঁততা ও পেশাদারিত্ব প্রশংসনীয়।',
      en: 'He delivered a clean wide-span commercial layout and contractor-ready BOQ ahead of schedule. His technical accuracy and responsiveness made contractor negotiations effortless.',
    },
    outcome: { bn: '৩ সপ্তাহে পূর্ণাঙ্গ টেন্ডার বিওকিউ', en: 'Full Tender BOQ in 3 Weeks' },
  },
  {
    id: 't3',
    name: 'Engr. Kamrul Ahsan',
    role: { bn: 'সাইট কনট্রাক্টর, গাজীপুর ইন্ডাস্ট্রিয়াল জোন', en: 'Site Contractor, Gazipur Industrial Zone' },
    projectRef: { bn: 'পাইল ক্যাপ ও ক্যাড ডিটেইলিং', en: 'Pile Cap & CAD Detailing' },
    quote: {
      bn: 'রায়ানের অটোক্যাড ওয়ার্কিং ড্রয়িংগুলো সাইটের মিস্ত্রিদের জন্য বুঝতে খুব সহজ। পাইল কো-অর্ডিনেট ও রড ডিটেইল পরিষ্কার থাকায় আমাদের কাজে কোনো ভুল বা সময় নষ্ট হয়নি।',
      en: 'Rayan’s working CAD sheets are exceptionally clear for field teams. Having exact pile coordinates and rebar lap details eliminated rework completely.',
    },
    outcome: { bn: 'শূন্য রিউয়ার্ক ও দ্রুত সাইট অগ্রগতি', en: 'Zero Field Rework Recorded' },
  },
];
