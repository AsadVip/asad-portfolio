export type ProjectVisibilityStatus = 'live' | 'private' | 'showcase' | 'placeholder';

export interface ProjectItem {
  id: string;
  number: string;
  labelTop: string;
  title: string;
  category: string;
  description: string;
  /**
   * Main wide preview screenshot in public/images/projects/.
   */
  image: string;
  /**
   * Controls how images fit inside their frame: 'cover' for wide mockups, 'contain' for square graphics with text.
   */
  mediaFit?: 'cover' | 'contain';
  /**
   * Optional two secondary detail screenshots for the right-hand bento column.
   */
  detailImages?: [string, string];
  placeholderPath: string;
  detailNotes: [string, string];
  accentTone: string;
  technologies: string[];
  /**
   * Include ONLY verified live URLs.
   */
  liveUrl?: string;
  caseStudyUrl?: string;
  status: ProjectVisibilityStatus;
  statusLabel: string;
  isEditablePlaceholder?: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'bk-store-website',
    number: '01',
    labelTop: 'E-COMMERCE WEBSITE',
    title: 'BK Store — Luxury Watch E-Commerce Website',
    category: 'Website Development & Responsive UI',
    description:
      'Desktop and mobile e-commerce storefront designed for BK Store Luxury Collection, featuring flash-sale countdown banners, curated watch collections, trust highlights, and direct WhatsApp customer support.',
    image: '/images/projects/bk-store-website.webp',
    mediaFit: 'cover',
    placeholderPath: 'public/images/projects/bk-store-website.webp',
    detailNotes: ['Desktop & Mobile Storefront UI', 'WhatsApp Support & Sale Funnel'],
    accentTone: 'from-[#F59E0B]/20 via-[#1B1712] to-[#0E0E11]',
    technologies: ['Website Development', 'E-Commerce UI/UX', 'Mobile Responsive', 'WhatsApp Integration'],
    status: 'showcase',
    statusLabel: 'WEBSITE SHOWCASE',
    isEditablePlaceholder: false,
  },
  {
    id: 'pure-teeth-dental-clinic',
    number: '02',
    labelTop: 'DENTAL CLINIC WEBSITE',
    title: 'Pure Teeth Dental Clinic — Healthcare Website',
    category: 'Dental Clinic Website Development',
    description:
      'Clean, patient-focused dental clinic website for Pure Teeth Dental Clinic presenting core treatments (General Dentistry, Orthodontics, Teeth Whitening, Implants, Cosmetic Dentistry) with clear appointment booking calls-to-action.',
    image: '/images/projects/pure-teeth-dental.webp',
    mediaFit: 'cover',
    placeholderPath: 'public/images/projects/pure-teeth-dental.webp',
    detailNotes: ['Treatment & Clinic Service Grid', 'Direct Appointment Booking Flow'],
    accentTone: 'from-[#38BDF8]/25 via-[#0F1B2B] to-[#0E0E11]',
    technologies: ['Dental Website Design', 'Responsive Layout', 'Appointment UX', 'Healthcare Branding'],
    status: 'showcase',
    statusLabel: 'CLINIC SHOWCASE',
    isEditablePlaceholder: false,
  },
  {
    id: 'social-media-growth-campaigns',
    number: '03',
    labelTop: 'SOCIAL MEDIA & META ADS',
    title: 'Facebook Page Growth & Social Media Campaigns',
    category: 'Social Media Management & Meta Ads',
    description:
      'End-to-end Facebook page growth, content management, and Meta Ads campaign creatives across tech, education, and gaming pages—combining targeted reach strategies with high-contrast Canva showcase visuals.',
    image: '/images/projects/social-growth-01.webp',
    mediaFit: 'contain',
    detailImages: [
      '/images/projects/social-growth-02.webp',
      '/images/projects/social-growth-03.webp',
    ],
    placeholderPath: 'public/images/projects/social-growth-01.webp',
    detailNotes: ['Page Growth & Engagement Strategy', 'Meta Ads & Canva Creatives'],
    accentTone: 'from-[#EC4899]/25 via-[#1F1226] to-[#0E0E11]',
    technologies: ['Social Media Management', 'Meta Ads', 'Facebook Growth', 'Canva Graphics'],
    status: 'showcase',
    statusLabel: 'SOCIAL CAMPAIGNS',
    isEditablePlaceholder: false,
  },
  {
    id: 'mac-digital-agency',
    number: '04',
    labelTop: 'AGENCY PLATFORM',
    title: 'MAC Digital Agency — Official Web Presence',
    category: 'Agency Website & Digital Services Hub',
    description:
      'Official digital presence for MAC Digital Agency presenting custom website development, dental clinic websites, social media management, Meta Ads campaigns, and Canva graphic design services.',
    image: '',
    placeholderPath: 'public/images/projects/project-04.webp',
    detailNotes: ['Full Agency Service Architecture', 'Direct WhatsApp & Inquiry Funnel'],
    accentTone: 'from-[#7C3AED]/30 via-[#18122B] to-[#0E0E11]',
    technologies: ['Web Development', 'Responsive UI/UX', 'Brand Identity', 'WhatsApp Integration'],
    liveUrl: 'https://macdigitalagency.online',
    status: 'live',
    statusLabel: 'LIVE PROJECT',
    isEditablePlaceholder: true,
  },
];
