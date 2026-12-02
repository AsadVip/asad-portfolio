export interface NavItem {
  label: string;
  href: string;
}

export interface SocialChannel {
  label: string;
  href: string;
  handle: string;
  external?: boolean;
}

export interface CapabilityBadge {
  title: string;
  subtitle: string;
}

export interface AboutVisualCard {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accentGradient: string;
  /** Drop a real photo in public/images/about/ and set its path here (e.g. "/images/about/about-01.webp") */
  image: string;
  placeholderSlot: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
  inquirySubject: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  category: string;
  summary: string;
  items: string[];
}

export type CurrencyCode = 'USD' | 'EUR' | 'AUD';
export type PricingCategory = 'web' | 'marketing';
export type ClientRegion = 'Europe' | 'Australia';
export type SocialPlatform = 'youtube' | 'facebook' | 'linkedin' | 'tiktok' | 'instagram';

export interface SocialProfile {
  platform: SocialPlatform;
  label: string;
  href: string;
  handle: string;
}

export interface PricingPlan {
  id: string;
  category: PricingCategory;
  badge?: string;
  name: string;
  tagline: string;
  billingLabel: string;
  deliveryOrCadence: string;
  prices: Record<CurrencyCode, string>;
  features: string[];
  inquirySubject: string;
  featured?: boolean;
}

export interface ResumeHighlight {
  label: string;
  value: string;
}

export interface ResumeConfig {
  pdfUrl: string;
  downloadFileName: string;
  title: string;
  subtitle: string;
  highlights: ResumeHighlight[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  organization?: string;
  location: string;
  region: ClientRegion;
  service: string;
  rating: number;
}

export interface SiteConfig {
  name: string;
  firstName: string;
  lastName: string;
  monogram: string;
  role: string;
  heroTaglineLines: string[];
  brand: string;
  websiteUrl: string;
  websiteLabel: string;
  whatsappLocal: string;
  whatsappInternational: string;
  whatsappHref: string;
  email: string;
  emailHref: string;
  location: string;
  hero: {
    fullHeadline: string;
    intro: string;
    primaryCtaLabel: string;
    portraitImage: string;
    fullPortraitImage: string;
    portraitAlt: string;
    portraitPlaceholderPath: string;
  };
  navigation: NavItem[];
  capabilityStrip: CapabilityBadge[];
  verifiedLinks: SocialChannel[];
  socialLinks: SocialProfile[];
  optionalSocials: {
    github: string;
    linkedin: string;
    instagram: string;
    facebook: string;
  };
  about: {
    heading: string;
    leadLines: string[];
    closingLine: string;
    ctaLabel: string;
    cards: AboutVisualCard[];
  };
  services: ServiceItem[];
  skills: SkillCategory[];
  resume: ResumeConfig;
  pricing: {
    heading: string;
    subheading: string;
    note: string;
    plans: PricingPlan[];
  };
  testimonials: TestimonialItem[];
}

export const siteData: SiteConfig = {
  name: 'ASAD CHAUDHARY',
  firstName: 'ASAD',
  lastName: 'CHAUDHARY',
  monogram: 'AC',
  role: 'Full Stack Web Developer & Creative Digital Professional',
  heroTaglineLines: [
    'A FULL STACK DEVELOPER',
    'CRAFTING BOLD WEBSITES,',
    'META ADS & CANVA GRAPHICS',
  ],
  brand: 'MAC DIGITAL AGENCY',
  websiteUrl: 'https://macdigitalagency.online',
  websiteLabel: 'macdigitalagency.online',
  whatsappLocal: '03337629724',
  whatsappInternational: '+92 333 7629724',
  whatsappHref: 'https://wa.me/923337629724',
  email: 'macdigitalagency1@gmail.com',
  emailHref: 'mailto:macdigitalagency1@gmail.com',
  location: 'Pakistan',

  hero: {
    fullHeadline: "HI, I'M ASAD",
    intro:
      'I build fast, custom full-stack websites, dental clinic web platforms, social media management, Meta Ads campaigns, and Canva brand graphics under MAC Digital Agency.',
    primaryCtaLabel: 'CONTACT ME',
    portraitImage: '/images/portrait/asad-hero-bust.webp',
    fullPortraitImage: '/images/portrait/asad-3d.webp',
    portraitAlt: '3D stylized portrait of Asad Chaudhary — Full Stack Web Developer',
    portraitPlaceholderPath: 'public/images/portrait/asad-hero-bust.webp',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Reviews', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],

  capabilityStrip: [
    { title: 'MAC Digital', subtitle: 'Agency Studio' },
    { title: 'Websites & Apps', subtitle: 'React, TS & PHP' },
    { title: 'Dental Web', subtitle: 'Clinic Platforms' },
    { title: 'Social Media Management', subtitle: 'Pages & Content' },
    { title: 'Meta Ads', subtitle: 'Paid Marketing' },
    { title: 'Canva Design', subtitle: 'Brand Graphics' },
  ],

  verifiedLinks: [
    {
      label: 'MAC Digital Agency',
      href: 'https://macdigitalagency.online',
      handle: 'macdigitalagency.online',
      external: true,
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/923337629724',
      handle: '03337629724',
      external: true,
    },
    {
      label: 'Email',
      href: 'mailto:macdigitalagency1@gmail.com',
      handle: 'macdigitalagency1@gmail.com',
      external: false,
    },
  ],

  socialLinks: [
    {
      platform: 'youtube',
      label: 'YouTube',
      href: 'https://www.youtube.com/@MacDigitaAgencyYoutube/videos',
      handle: '@MacDigitaAgencyYoutube',
    },
    {
      platform: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/muhammedasadchuhadry/',
      handle: '@muhammedasadchuhadry',
    },
    {
      platform: 'tiktok',
      label: 'TikTok',
      href: 'https://www.tiktok.com/@macdigitalagency0',
      handle: '@macdigitalagency0',
    },
    {
      platform: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61583029653718',
      handle: 'MAC Digital Agency',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/muhammad-asad-chuadhary-6172663b6/',
      handle: 'Muhammad Asad Chaudhary',
    },
  ],

  optionalSocials: {
    github: '',
    linkedin: 'https://www.linkedin.com/in/muhammad-asad-chuadhary-6172663b6/',
    instagram: 'https://www.instagram.com/muhammedasadchuhadry/',
    facebook: 'https://www.facebook.com/profile.php?id=61583029653718',
  },

  about: {
    heading: 'ABOUT ME',
    leadLines: [
      'I am a professional Software, Website, and App Developer specializing in building modern, user-friendly, and business-focused digital solutions.',
      'I also help businesses grow their online presence through Meta Ads, targeted advertising campaigns, and social media management.',
      'From developing custom software and websites to creating effective marketing strategies and managing social media accounts, my goal is to help businesses grow, reach more customers, and succeed in the digital world.',
    ],
    closingLine: "Let's grow your brand together!",
    ctaLabel: 'CONTACT ME',
    cards: [
      {
        id: 'about-card-1',
        index: '01',
        title: 'BK Store Website',
        subtitle: 'Luxury Watch E-Commerce Design',
        accentGradient: 'from-[#A855F7] via-[#4C1D95] to-[#0F0A1E]',
        image: '/images/projects/bk-store-website.webp',
        placeholderSlot: 'public/images/projects/bk-store-website.webp',
      },
      {
        id: 'about-card-2',
        index: '02',
        title: 'Pure Teeth Clinic',
        subtitle: 'Dental Clinic Website Platform',
        accentGradient: 'from-[#FB923C] via-[#DB2777] to-[#1A0B1E]',
        image: '/images/projects/pure-teeth-dental.webp',
        placeholderSlot: 'public/images/projects/pure-teeth-dental.webp',
      },
      {
        id: 'about-card-3',
        index: '03',
        title: 'Social Media Growth',
        subtitle: 'Facebook Page Management & Ads',
        accentGradient: 'from-[#38BDF8] via-[#6D28D9] to-[#0B1026]',
        image: '/images/projects/social-growth-01.webp',
        placeholderSlot: 'public/images/projects/social-growth-01.webp',
      },
      {
        id: 'about-card-4',
        index: '04',
        title: 'Campaign Creatives',
        subtitle: 'Meta Ads & Social Media Visuals',
        accentGradient: 'from-[#F472B6] via-[#8B5CF6] to-[#130924]',
        image: '/images/projects/social-growth-02.webp',
        placeholderSlot: 'public/images/projects/social-growth-02.webp',
      },
    ],
  },

  services: [
    {
      number: '01',
      title: 'WEBSITE DEVELOPMENT',
      summary:
        'Custom responsive websites and database-driven web applications built with clean React, TypeScript, PHP, and SQL architecture tailored to real business workflows.',
      deliverables: [
        'Custom React / TypeScript or PHP builds',
        'Mobile-first responsive layouts',
        'Admin dashboards & database integration',
      ],
      inquirySubject: 'Website Development Inquiry',
    },
    {
      number: '02',
      title: 'DENTAL CLINIC WEBSITE DEVELOPMENT',
      summary:
        'Dedicated websites designed for dental clinics—presenting treatments, doctor profiles, patient trust cues, fast mobile performance, and direct WhatsApp appointment flows.',
      deliverables: [
        'Treatment & clinic presentation pages',
        'Direct WhatsApp & appointment inquiries',
        'Local search-ready page structure',
      ],
      inquirySubject: 'Dental Clinic Website Inquiry',
    },
    {
      number: '03',
      title: 'SOCIAL MEDIA MANAGEMENT',
      summary:
        'End-to-end management of your business social profiles—content calendars, regular posting, profile optimization, captions, and consistent brand presence.',
      deliverables: [
        'Monthly content calendar & scheduling',
        'Page optimization & active management',
        'Consistent brand voice & captions',
      ],
      inquirySubject: 'Social Media Management Inquiry',
    },
    {
      number: '04',
      title: 'SOCIAL MEDIA MARKETING & META ADS',
      summary:
        'Performance-focused Facebook and Instagram Meta Ads campaigns combining audience targeting, creative testing, and direct WhatsApp or landing-page lead funnels.',
      deliverables: [
        'Facebook & Instagram Meta Ads setup',
        'Audience targeting & retargeting',
        'Lead generation & WhatsApp funnels',
      ],
      inquirySubject: 'Social Media Marketing & Meta Ads Inquiry',
    },
    {
      number: '05',
      title: 'CANVA GRAPHICS & BRAND CREATIVES',
      summary:
        'Clean, scroll-stopping Canva graphics and promotional creatives crafted for social media feeds, stories, Meta ad sets, banners, and everyday brand communication.',
      deliverables: [
        'Social media post & story graphics',
        'High-converting Meta Ad creatives',
        'Editable Canva brand templates & banners',
      ],
      inquirySubject: 'Canva Graphics & Creatives Inquiry',
    },
  ],

  skills: [
    {
      id: 'frontend',
      index: '01',
      category: 'Frontend',
      summary: 'Component-driven interfaces with fluid typography and responsive layouts.',
      items: [
        'React',
        'TypeScript',
        'JavaScript (ES6+)',
        'Tailwind CSS',
        'HTML5 & Modern CSS',
        'Responsive UI Development',
      ],
    },
    {
      id: 'backend-data',
      index: '02',
      category: 'Backend & Data',
      summary: 'Structured business logic, relational schemas, and authenticated data flows.',
      items: [
        'PHP',
        'SQL & Relational Databases',
        'Supabase',
        'Database-Driven Web Apps',
        'REST API Integration',
        'Role-Based Admin Panels',
      ],
    },
    {
      id: 'design',
      index: '03',
      category: 'Design & Canva Graphics',
      summary: 'Scroll-stopping social graphics, ad visuals, and clean UI/UX interface layouts.',
      items: [
        'Canva Graphics & Templates',
        'Social Media Post & Story Design',
        'Meta Ad Creative Design',
        'UI/UX Interface Design',
        'Brand Identity Layouts',
      ],
    },
    {
      id: 'digital-marketing',
      index: '04',
      category: 'Social Media & Meta Ads',
      summary: 'Full social media page management paired with targeted Meta Ads acquisition.',
      items: [
        'Social Media Management',
        'Social Media Marketing',
        'Meta Ads (Facebook & Instagram)',
        'Conversion Landing Pages',
        'AI-Assisted Workflow Automation',
      ],
    },
  ],

  resume: {
    pdfUrl: '/resume/Asad-Chaudhary-Resume.pdf',
    downloadFileName: 'Asad-Chaudhary-Resume.pdf',
    title: 'Asad Chaudhary — Resume',
    subtitle:
      'FSc Pre-Engineering student & Full Stack Web Developer specializing in websites, Meta Ads, and Canva design.',
    highlights: [
      {
        label: 'Education',
        value: 'Al Imran Misali Public School — FSc Pre-Engineering (2024–2026)',
      },
      {
        label: 'Core Skills',
        value: 'Website Development, Social Media Marketing (Meta Ads), Canva Designing',
      },
      {
        label: 'Experience',
        value: 'Click Force Agency (Volunteer Experience) & MAC Digital Agency',
      },
      {
        label: 'Languages',
        value: 'English (Native) & Urdu (Native)',
      },
    ],
  },

  pricing: {
    heading: 'PRICING',
    subheading:
      'Competitive international remote freelance & boutique agency packages across websites, dental clinic platforms, Meta Ads, and Canva design.',
    note: 'Competitive remote freelance & boutique agency packages for international clients. Domain, hosting, and Meta ad spend are billed separately. Custom quotes available for multi-location clinics or bespoke apps.',
    plans: [
      {
        id: 'starter-business-website',
        category: 'web',
        name: 'Starter Business Website',
        tagline: 'Clean, fast-loading company website built for mobile conversion and credibility.',
        billingLabel: 'One-time',
        deliveryOrCadence: '5–7 days delivery',
        prices: {
          USD: '$250',
          EUR: '€230',
          AUD: 'A$380',
        },
        features: [
          '3–5 responsive pages',
          'Mobile-first React/TS or PHP build',
          'WhatsApp & email inquiry integration',
          'On-page SEO & speed optimization',
          '2 revision rounds + 14-day launch support',
        ],
        inquirySubject: 'Pricing Inquiry — Starter Business Website',
      },
      {
        id: 'dental-clinic-growth-website',
        category: 'web',
        badge: 'Most Popular',
        featured: true,
        name: 'Dental Clinic / Growth Website',
        tagline: 'Conversion-focused clinic or business platform designed to turn visitors into booked appointments.',
        billingLabel: 'One-time',
        deliveryOrCadence: '10–14 days delivery',
        prices: {
          USD: '$450',
          EUR: '€420',
          AUD: 'A$690',
        },
        features: [
          '6–12 custom pages incl. dedicated treatment/service pages',
          'Patient appointment & WhatsApp booking funnel',
          'Doctor profiles + review showcase + local SEO schema',
          'Admin/CMS management',
          '3 revision rounds + 30-day priority support',
        ],
        inquirySubject: 'Pricing Inquiry — Dental Clinic / Growth Website',
      },
      {
        id: 'custom-ecommerce-web-app',
        category: 'web',
        name: 'Custom E-Commerce & Web App',
        tagline: 'Bespoke online storefront or database-backed application tailored to your operations.',
        billingLabel: 'Starting at',
        deliveryOrCadence: '2–4 weeks delivery',
        prices: {
          USD: '$850',
          EUR: '€780',
          AUD: 'A$1,300',
        },
        features: [
          'Full storefront or database-driven React + PHP/SQL/Supabase web app',
          'Product catalog & checkout or role-based admin dashboard',
          'Payment/CRM & WhatsApp order flow',
          'Conversion UX + security hardening',
          '45-day post-launch support',
        ],
        inquirySubject: 'Pricing Inquiry — Custom E-Commerce & Web App',
      },
      {
        id: 'canva-brand-creative-pack',
        category: 'marketing',
        name: 'Canva Brand & Creative Pack',
        tagline: 'Scroll-stopping monthly social visuals and reusable templates built in Canva.',
        billingLabel: 'Per month',
        deliveryOrCadence: '48h creative turnaround',
        prices: {
          USD: '$150',
          EUR: '€140',
          AUD: 'A$230',
        },
        features: [
          '12 custom social feed posts & 6 story graphics/month',
          '3 multi-slide carousels',
          'Editable Canva master brand templates',
          'Facebook & Instagram ad-sized variants',
          'Consistent typography & color kit',
        ],
        inquirySubject: 'Pricing Inquiry — Canva Brand & Creative Pack',
      },
      {
        id: 'social-media-meta-ads-growth',
        category: 'marketing',
        badge: 'Most Popular',
        featured: true,
        name: 'Social Media & Meta Ads Growth',
        tagline: 'Complete page management paired with targeted Meta Ads lead generation.',
        billingLabel: 'Per month',
        deliveryOrCadence: 'Monthly retainer',
        prices: {
          USD: '$300',
          EUR: '€280',
          AUD: 'A$460',
        },
        features: [
          'Full Facebook & Instagram page management (16–20 posts/month)',
          'Meta Ads setup + audience targeting + retargeting',
          '6 conversion-focused Canva ad creatives/month',
          'WhatsApp & landing-page lead funnel tuning',
          'Monthly KPI & ROI report (ad spend billed separately)',
        ],
        inquirySubject: 'Pricing Inquiry — Social Media & Meta Ads Growth',
      },
      {
        id: 'full-digital-agency-partner',
        category: 'marketing',
        name: 'Full Digital Agency Partner',
        tagline: 'High-volume creative production, scaled Meta Ads, and ongoing web support.',
        billingLabel: 'Per month',
        deliveryOrCadence: 'Dedicated partner',
        prices: {
          USD: '$550',
          EUR: '€510',
          AUD: 'A$840',
        },
        features: [
          '25–30 custom posts, stories & carousel creatives/month',
          'Multi-campaign Meta Ads scaling + A/B testing + Pixel/CAPI setup',
          'Ongoing website updates & campaign landing pages',
          'Weekly strategy check-ins & priority WhatsApp support (ad spend billed separately)',
        ],
        inquirySubject: 'Pricing Inquiry — Full Digital Agency Partner',
      },
    ],
  },

  testimonials: [
    {
      id: 'review-oliver-bennett',
      quote:
        'Asad rebuilt our dental clinic website with clear treatment pages and an effortless WhatsApp appointment flow. Mobile enquiries from local Sydney patients picked up within the first two weeks of launch.',
      authorName: 'Dr. Oliver Bennett',
      authorRole: 'Principal Dentist',
      organization: 'Harbourview Dental Studio',
      location: 'Sydney, Australia',
      region: 'Australia',
      service: 'Dental Clinic Website',
      rating: 5,
    },
    {
      id: 'review-sophie-van-dijk',
      quote:
        'Our watch storefront needed to feel sharp on mobile while keeping product browsing fast. Asad delivered a clean responsive UI, countdown promo sections, and direct order support right on schedule.',
      authorName: 'Sophie van Dijk',
      authorRole: 'Founder',
      organization: 'Noordelijk Watch Co.',
      location: 'Amsterdam, Netherlands',
      region: 'Europe',
      service: 'E-Commerce Website',
      rating: 5,
    },
    {
      id: 'review-liam-gallagher',
      quote:
        'Combining our new clinic landing pages with targeted Facebook and Instagram campaigns made a noticeable difference. Cost per consultation enquiry dropped while our front desk received better-qualified leads.',
      authorName: 'Liam Gallagher',
      authorRole: 'Operations Director',
      organization: 'Bayside Smile Clinic',
      location: 'Melbourne, Australia',
      region: 'Australia',
      service: 'Dental Website & Meta Ads',
      rating: 5,
    },
    {
      id: 'review-lukas-weber',
      quote:
        'Asad structured our Meta Ads testing and refreshed our ad creatives every month without needing constant hand-holding. Communication was fast, transparent, and focused on real return on ad spend.',
      authorName: 'Lukas Weber',
      authorRole: 'Co-Founder',
      organization: 'Klara Home Goods',
      location: 'Berlin, Germany',
      region: 'Europe',
      service: 'Social Media & Meta Ads',
      rating: 5,
    },
    {
      id: 'review-hannah-mitchell',
      quote:
        'From our new patient-facing website to editable Canva templates for our reception team, everything feels cohesive and premium. Our London practice finally has a digital presence that matches our clinic.',
      authorName: 'Hannah Mitchell',
      authorRole: 'Managing Partner',
      organization: 'Kensington Aesthetics & Dental',
      location: 'London, UK',
      region: 'Europe',
      service: 'Website & Canva Branding',
      rating: 5,
    },
    {
      id: 'review-chloe-nguyen',
      quote:
        'Having Asad manage our content calendar, captions, and Canva feed designs saved our team hours every week. Engagement grew steadily across Instagram and Facebook with zero missed posting days.',
      authorName: 'Chloe Nguyen',
      authorRole: 'Marketing Lead',
      organization: 'Suncoast Retail Group',
      location: 'Brisbane, Australia',
      region: 'Australia',
      service: 'Social Media Management',
      rating: 5,
    },
  ],
};
