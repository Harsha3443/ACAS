export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: 'Electrical' | 'Renewable Energy' | 'Compliance & Design';
  summary: string;
  image: string;
  imageAlt: string;
  detailSlug?: string;
}

export interface BookableService {
  slug: string;
  title: string;
  subtitle: string;
  priceDisplay: string;
  priceAud: number;
  duration?: string;
  locationNote?: string;
  status: 'available' | 'unavailable';
  statusNote?: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
}

export interface TeamMember {
  name: string;
  role: string;
  specialty?: string;
  image: string;
  imageAlt: string;
}

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  service: string;
  suburb: string;
  dateLabel: string;
  rating: number;
  comment: string;
}

export interface WorkGalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const COMPANY_INFO = {
  brandShort: 'ACAS',
  brandFull: 'ACAS Green Energy Technology',
  eyebrow: 'GREEN ENERGY TECHNOLOGY',
  recLicense: 'REC: 15747',
  recNumber: '15747',
  abn: '75608566322',
  phones: ['0414 555 144', '0452 576 050'] as const,
  email: 'info@acasgreenenergy.com',
  addressFull: '4/16 Melverton Drive, Hallam, Victoria 3803, Australia',
  addressShort: '4/16 Melverton Dr, Hallam VIC 3803, Australia',
  locationShort: 'Hallam, VIC, 3803',
  memberSince: 'June 27 2014',
  ratingSummary: {
    score: '5.0',
    count: 127,
    platform: 'ServiceSeeking.com.au',
  },
  awards: [
    'ServiceSeeking.com.au Customer Excellence Awards 2016',
    'ServiceSeeking.com.au Top Business 2019',
  ],
  copyright: '© 2026 ACAS GREEN ENERGY TECHNOLOGY',
  logoSrc: '/images/company/acas-logo.jpg',
};

export const HERO_CONTENT = {
  eyebrow: 'GREEN ENERGY TECHNOLOGY · REC 15747',
  brandDisplay: 'ACAS',
  brandSubDisplay: 'Green Energy Technology',
  headline: 'Empowering Victoria with Green Energy & Expert Electrical Solutions.',
  /** Same headline, broken into the editorial lines used by the hero. */
  headlineLines: ['Empowering Victoria with', 'Green Energy & Expert', 'Electrical Solutions.'] as const,
  description:
    'From solar installations and government rebates to comprehensive electrical maintenance for homes and businesses. Licensed and local experts at your service.',
  primaryCta: 'Get a Free Quote',
  secondaryCta: 'Our Services',
  heroImage: '/src/assets/images/hero_australian_solar_home_1797335138582.jpg',
  heroImageAlt: 'Contemporary Australian residence in Victoria fitted with flush-mounted matte black solar panels at golden hour',
};

export const REBATES_CONTENT = {
  heading: 'Maximize Your Savings with Government Subsidised Schemes',
  description:
    'We specialize in helping Victorian homeowners and businesses unlock significant rebates for solar systems, batteries, and energy-efficient hot water heat pumps. Our licensed experts ensure full compliance and streamlined eligibility checks.',
  image: '/images/company/rebate-technician.jpg',
  imageAlt: 'Licensed ACAS technician conducting diagnostic testing on a residential solar energy unit',
};

export const HERITAGE_CONTENT = {
  heading: '50+ years of Electrical Service Excellence',
  description:
    "With a legacy of electrical excellence since 1971, ACAS Green Energy Technology has pioneered Victoria's transition to renewables since 2018. From solar, battery, and heat pump solutions to navigating government subsidies and insulation, we provide complete green energy and electrical services for home and business.",
  foundedYear: '1971',
  renewablesSince: '2018',
};

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'switchboard-upgrades',
    index: '01',
    title: 'Industrial, Commercial and Residential Switch board Upgrades',
    category: 'Electrical',
    summary:
      'Switch board upgrade and fault-finding inspections engineered to bring residential, commercial, and industrial electrical boards up to current Australian safety standards.',
    image: '/images/company/switchboard-upgrade.jpg',
    imageAlt: 'Before and after electrical switchboard upgrade completed by ACAS Green Energy Technology',
    detailSlug: 'switch-board-upgrade',
  },
  {
    id: 'safety-compliance',
    index: '02',
    title: 'Safety and Compliance Checks',
    category: 'Compliance & Design',
    summary:
      'Thorough electrical and smoke alarm compliance checks ensuring your systems are safe, up to code, and protecting Victorian households and rental properties.',
    image: '/images/company/work-mcb.jpg',
    imageAlt: 'Modern circuit protection switchgear installed during an electrical compliance check',
    detailSlug: 'compliance-checks',
  },
  {
    id: 'solar-battery',
    index: '03',
    title: 'Solar and Battery',
    category: 'Renewable Energy',
    summary:
      'Tailored solar power and battery storage installations using Tier-1 panels and inverters, paired with Victorian government rebate guidance.',
    image: '/src/assets/images/solar_battery_wall_1797335140956.jpg',
    imageAlt: 'Residential solar battery storage unit and hybrid inverter mounted cleanly on a concrete exterior wall',
  },
  {
    id: 'hot-water',
    index: '04',
    title: 'Hot water Systems',
    category: 'Renewable Energy',
    summary:
      'Energy-efficient hot water heat pump installations eligible for Victorian government subsidised schemes, lowering household energy demand.',
    image: '/src/assets/images/heat_pump_courtyard_1797335138564.jpg',
    imageAlt: 'Energy-efficient hot water heat pump unit and stainless storage tank installed beside an Australian home',
  },
  {
    id: 'lighting',
    index: '05',
    title: 'Lighting',
    category: 'Electrical',
    summary:
      'Architectural interior, commercial, and exterior lighting installations and upgrades delivered cleanly by licensed local electricians.',
    image: '/images/company/work-lighting.jpg',
    imageAlt: 'Architectural linear LED lighting and smart wall control installation',
  },
  {
    id: 'air-conditioning',
    index: '06',
    title: 'Air Conditioning',
    category: 'Electrical',
    summary:
      'Reliable split-system and climate-control electrical installations and servicing for comfortable year-round operation.',
    image: '/images/company/work-ac.jpg',
    imageAlt: 'Exterior wall-mounted air conditioning condenser unit professionally bracketed and wired',
  },
  {
    id: 'insulation',
    index: '07',
    title: 'Insulation',
    category: 'Renewable Energy',
    summary:
      'Thermal efficiency and insulation solutions designed to complement solar, heat pump, and climate systems across Victorian properties.',
    image: '/src/assets/images/hero_australian_solar_home_1797335138582.jpg',
    imageAlt: 'Energy-efficient modern Australian home designed for thermal performance and solar power',
  },
  {
    id: 'automation-security',
    index: '08',
    title: 'Automation and Security',
    category: 'Compliance & Design',
    summary:
      'Smart home automation, electrical layout diagrams and drafting, and integrated security wiring tailored to your property.',
    image: '/src/assets/images/electrical_drafting_studio_1797335140880.jpg',
    imageAlt: 'Precision electrical layout diagrams and architectural drafting schematics on a studio desk',
    detailSlug: 'electrical-layout-diagrams-and-drafting',
  },
];

export const BOOKABLE_SERVICES: BookableService[] = [
  {
    slug: 'compliance-checks',
    title: 'Compliance Checks',
    subtitle: 'Electrical and Smoke alarm compliance checks',
    priceDisplay: '$300',
    priceAud: 300,
    locationNote: 'Melverton Drive',
    status: 'unavailable',
    statusNote: 'This service is not available for direct online booking — please contact us for more information and scheduling.',
    description:
      "Ensure your home's safety and compliance with Acas Green Energy's expert electrical compliance checks and smoke alarm checks. Our thorough assessments guarantee that your electrical systems are safe, up to code, and equipped with functioning smoke alarms, protecting you and your loved ones. Trust us to provide peace of mind through reliable and professional service tailored to meet your energy needs and safety standards.",
    image: '/images/company/work-mcb.jpg',
    imageAlt: 'Electrical distribution board and circuit breakers inspected for safety compliance',
    ctaLabel: 'Enquire About Compliance',
  },
  {
    slug: 'switch-board-upgrade',
    title: 'Switch Board Upgrade',
    subtitle: 'Switch board upgrade and inspection',
    priceDisplay: '$150',
    priceAud: 150,
    duration: '1 hr',
    status: 'available',
    description:
      "At Acas Green Energy, our Switch Board Upgrade and Fault Findings service ensures your electrical systems operate safely and efficiently. Our expert team conducts thorough inspections to identify issues and enhance your switch board's performance, promoting energy efficiency and safety. Trust us to deliver reliable solutions tailored to your needs, ensuring your home or business runs smoothly and sustainably.",
    image: '/images/company/switchboard-upgrade.jpg',
    imageAlt: 'Old fuse panel beside an upgraded modern RCD circuit breaker switchboard by ACAS',
    ctaLabel: 'Book Now',
  },
  {
    slug: 'electrical-layout-diagrams-and-drafting',
    title: 'Electrical Layout Diagrams and Drafting',
    subtitle: 'Electrical Layout Diagrams and drafting',
    priceDisplay: '$150',
    priceAud: 150,
    duration: '1 hr',
    status: 'available',
    description:
      'At Acas Green Energy, our Electrical Layout Diagrams and drafting service delivers precise and professional designs tailored to your energy projects. Our experienced team ensures optimal placement and functionality, enhancing efficiency and compliance with industry standards. Trust us to transform your concepts into actionable plans that drive sustainable progress.',
    image: '/src/assets/images/electrical_drafting_studio_1797335140880.jpg',
    imageAlt: 'Electrical layout blueprint diagrams and drafting tools',
    ctaLabel: 'Book Now',
  },
];

export function getBookableServiceBySlug(slug: string): BookableService | undefined {
  return BOOKABLE_SERVICES.find((item) => item.slug === slug);
}

export const WORK_GALLERY: WorkGalleryItem[] = [
  {
    id: 'work-switchboard',
    title: 'Switchboard Modernisation',
    caption: 'Legacy ceramic fuse panel replaced with compliant RCD/MCB protection.',
    image: '/images/company/switchboard-upgrade.jpg',
    imageAlt: 'Before and after switchboard upgrade installation',
  },
  {
    id: 'work-battery',
    title: 'Solar & Battery Storage',
    caption: 'Clean conduit and hybrid inverter integration for Victorian residences.',
    image: '/src/assets/images/solar_battery_wall_1797335140956.jpg',
    imageAlt: 'Solar battery and inverter exterior installation',
  },
  {
    id: 'work-heatpump',
    title: 'Hot Water Heat Pumps',
    caption: 'Government-subsidised heat pump conversions with precision pipework.',
    image: '/src/assets/images/heat_pump_courtyard_1797335138564.jpg',
    imageAlt: 'Hot water heat pump system installation',
  },
  {
    id: 'work-ac',
    title: 'Air Conditioning',
    caption: 'Exterior condenser mounting and dedicated circuit commissioning.',
    image: '/images/company/work-ac.jpg',
    imageAlt: 'Wall-mounted exterior air conditioning unit',
  },
  {
    id: 'work-lighting',
    title: 'Lighting & Smart Controls',
    caption: 'Commercial linear LED luminaires and intelligent access hardware.',
    image: '/images/company/work-lighting.jpg',
    imageAlt: 'Commercial LED lighting and wall controller installation',
  },
];

export const PARTNER_BRANDS: string[] = [
  'Enphase',
  'Fronius',
  'GoodWe',
  'SMA',
  'SolarEdge',
  'SolaX Power',
  'Sungrow',
  'CanadianSolar',
  'Jinko Solar',
  'LG',
  'LONGi Solar',
  'REC',
  'Risen Solar Technology',
  'SunPower',
  'Suntech',
  'Trina Solar',
  'WINAICO',
  'Q CELLS',
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Compliance & Safety',
    description:
      'We prioritize technical excellence and strict adherence to Australian safety standards for every installation.',
  },
  {
    index: '02',
    title: 'Subsidy Expertise',
    description:
      'Specialists in government subsidized schemes, helping Victorian households maximize energy rebates.',
  },
  {
    index: '03',
    title: 'Licensed Team',
    description:
      'Our experienced team of licensed electricians deliver high-quality residential and commercial solutions.',
  },
  {
    index: '04',
    title: 'Local Expertise',
    description:
      'Proudly Hallam-based, serving Victoria with reliable local knowledge and rapid response times.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Rodney Marrow',
    role: 'Director',
    image: '/images/company/rodney-marrow.png',
    imageAlt: 'Portrait of Rodney Marrow, Director of ACAS Green Energy Technology',
  },
  {
    name: 'Vijay Basava',
    role: 'Electrical & Renewable Engineer',
    image: '/images/company/vijay-basava.png',
    imageAlt: 'Portrait of Vijay Basava, Electrical & Renewable Engineer at ACAS Green Energy Technology',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-robert',
    author: 'Robert',
    service: 'Electrician',
    suburb: 'Bentleigh East',
    dateLabel: '06/11/25',
    rating: 5,
    comment:
      'Very good. Rodney and Vijay were friendly, arrived promptly, installed my new light with no fuss and charged me a good rate.',
  },
  {
    id: 'rev-randy',
    author: 'Randy',
    service: 'Electrician',
    suburb: 'Mooroolbark',
    dateLabel: '04/30/25',
    rating: 5,
    comment: 'Good price and good quality work',
  },
  {
    id: 'rev-cool',
    author: 'Cool',
    service: 'Powerpoint Installation And Repair',
    suburb: 'Mont Albert North',
    dateLabel: '04/24/25',
    rating: 5,
    comment: 'Quick response. Flexible with time. Straight forward easy to deal with.',
  },
  {
    id: 'rev-xiaotian',
    author: 'Xiaotian',
    service: 'Electrician',
    suburb: 'Surrey Hills',
    dateLabel: '04/23/25',
    rating: 5,
    comment: 'Paul did the job professionally with elec certificate provided. Highly recommended!',
  },
  {
    id: 'rev-fab',
    author: 'Fab',
    service: 'Electrician',
    suburb: 'Point Cook',
    dateLabel: '04/21/25',
    rating: 5,
    comment:
      "Amazing. Paul came out to my investment property to install a range hood. He was very professional, honest and responsive. I highly recommend ACAS Green Energy Technology. You won't be disappointed!",
  },
  {
    id: 'rev-bishwash',
    author: 'Bishwash',
    service: 'Electrician',
    suburb: 'Bayswater',
    dateLabel: '04/13/25',
    rating: 5,
    comment: 'Fantastic job . Promp communication',
  },
  {
    id: 'rev-amin',
    author: 'Amin',
    service: 'Electrician',
    suburb: 'Templestowe Lower',
    dateLabel: '07/10/19',
    rating: 5,
    comment: 'One of the best , highly recommend.',
  },
  {
    id: 'rev-neil',
    author: 'Neil',
    service: 'Electrician',
    suburb: 'Mount Waverley',
    dateLabel: '01/29/19',
    rating: 5,
    comment: '5.0 star verified review on ServiceSeeking.com.au.',
  },
  {
    id: 'rev-cameron',
    author: 'cameron',
    service: 'Electrician',
    suburb: 'Hoppers Crossing',
    dateLabel: '01/15/19',
    rating: 5,
    comment:
      'Very nice guys. Most professional job and done in such a timely manner! Amazing! Many Thanks,',
  },
  {
    id: 'rev-vikram',
    author: 'Vikram',
    service: 'Electrician',
    suburb: 'Nunawading',
    dateLabel: '05/28/18',
    rating: 5,
    comment: 'All good, excellent service and prompt',
  },
];

export const CONVERSION_CTA = {
  heading: 'Ready to Power Your Home with Green Energy?',
  description:
    'Contact ACAS Green Energy Technology today for a free quote on solar installations, government hot water rebates, and expert electrical services in Hallam and surrounding Victoria.',
  ctaLabel: 'Get a Free Quote',
};
