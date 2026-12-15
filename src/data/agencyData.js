export const SERVICES = [
  {
    id: 'social-media',
    title: 'Social Media Management & Growth',
    description:
      'Data-backed content calendars, community management, and organic growth strategies engineered to turn passive followers into engaged stakeholders.',
    deliverables: ['Monthly Content Strategy', 'Channel Analytics & Reporting', 'Community Engagement'],
    iconName: 'TrendingUp',
  },
  {
    id: 'brand-design',
    title: 'Bespoke Graphic Design & Branding',
    description:
      'Human-crafted visual identities, admissions campaigns, and high-impact print/digital collateral—built from scratch without generic templates.',
    deliverables: ['Visual Identity Systems', 'Campaign Flyers & Brochures', 'Social Media Templates'],
    iconName: 'Palette',
  },
  {
    id: 'photography',
    title: 'Commercial & Event Photography',
    description:
      'Crisp, high-resolution editorial, portrait, and live event coverage that captures authentic emotion and elevates institutional credibility.',
    deliverables: ['Event Coverage', 'Corporate & School Portraits', 'Color-Graded Digital Delivery'],
    iconName: 'Camera',
  },
  {
    id: 'videography',
    title: 'Videography & Post-Production',
    description:
      'Cinematic promotional films, documentaries, and vertical short-form reels edited for maximum retention across Instagram, TikTok, and YouTube.',
    deliverables: ['4K Brand Documentaries', 'Short-Form Reels & TikToks', 'Color Grading & Sound Design'],
    iconName: 'Video',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing & Web Presence',
    description:
      'Targeted paid ad campaigns, conversion-focused landing pages, and digital audits designed to drive measurable enrollment and lead generation.',
    deliverables: ['Meta & Google Ad Campaigns', 'Landing Page Optimization', 'Conversion Tracking'],
    iconName: 'Megaphone',
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Institutional Enrollment & Brand Overhaul',
    client: 'Leading K–12 Academy',
    category: 'Social Media',
    metric: '+80% Instagram Growth',
    summary:
      'A multi-division digital repositioning campaign spanning primary, secondary, and sixth-form campuses to boost parent trust and admissions inquiries.',
    challenge:
      'Inconsistent visual branding across three school divisions and low organic engagement on parent-facing social channels.',
    solution:
      'Built a unified visual identity, launched weekly student spotlight reels, and implemented a structured multi-platform content calendar.',
    results: [
      '80% increase in Instagram audience growth',
      '45% growth in Facebook community reach',
      '3.2x higher engagement on admissions posts',
    ],
    tags: ['Social Strategy', 'Content Creation', 'Analytics'],
    gradient: 'from-emerald-950 via-zinc-900 to-zinc-950',
  },
  {
    id: 2,
    title: 'State Award Documentary & Campaign',
    client: 'Education Excellence Awards',
    category: 'Videography',
    metric: '1st Place State Winner',
    summary:
      'End-to-end documentary production, scriptwriting, and visual storytelling showcasing academic innovation and campus culture.',
    challenge:
      'Distilling years of academic achievements and student development into a compelling, judge-ready visual presentation under tight deadlines.',
    solution:
      'Directed on-campus multi-cam interviews, B-roll sequences, and custom motion graphics paired with a cohesive print dossier.',
    results: [
      'Awarded Best School in Lagos State 2026',
      'Over 25,000 organic views across platforms',
      'Adopted as flagship admissions film',
    ],
    tags: ['4K Videography', 'DaVinci Resolve', 'Storytelling'],
    gradient: 'from-zinc-900 via-emerald-950/60 to-zinc-950',
  },
  {
    id: 3,
    title: 'Annual Convocation & Gala Visual Identity',
    client: 'Private College Lagos',
    category: 'Graphic Design',
    metric: '100% Bespoke Collateral',
    summary:
      'Complete event branding suite including stage backdrops, commemorative brochures, digital invites, and live social media graphics.',
    challenge:
      'Elevating an annual milestone ceremony with cohesive, executive-grade design across both large-format print and mobile screens.',
    solution:
      'Designed a custom typographic system and emerald-and-gold print collateral delivered on schedule with zero template reliance.',
    results: [
      '40+ custom print and digital assets delivered',
      '1,200+ attendees engaged via event media',
      'Zero print revision delays',
    ],
    tags: ['Print Design', 'Event Branding', 'Photoshop'],
    gradient: 'from-emerald-900/40 via-zinc-900 to-zinc-950',
  },
  {
    id: 4,
    title: 'Executive & Outdoor Editorial Portraits',
    client: 'Corporate & Family Commissions',
    category: 'Photography',
    metric: '48-Hr Turnaround',
    summary:
      'Natural-light outdoor portraits and studio-grade executive headshots crafted with crisp depth-of-field and true-to-life skin tones.',
    challenge:
      'Delivering authentic, magazine-quality portraits in dynamic outdoor lighting conditions for corporate teams and private clients.',
    solution:
      'Shot with fast prime lenses and custom color profiles, followed by precision retouching and high-resolution gallery delivery.',
    results: [
      '98% client rebooking & referral rate',
      '48-hour express proof delivery',
      'Featured across client press & LinkedIn profiles',
    ],
    tags: ['Portrait Photography', 'Color Grading', 'Retouching'],
    gradient: 'from-zinc-900 via-zinc-800 to-emerald-950/50',
  },
];

export const RETAINER_TIERS = [
  {
    name: 'Brand Sprint',
    subtitle: 'One-off campaigns, event coverage & visual overhauls',
    priceLabel: 'Project-Based',
    description:
      'Ideal for graduations, product launches, documentary shoots, or complete brand identity refreshes.',
    features: [
      'Full-day photography & 4K videography coverage',
      'Bespoke event or campaign graphic design suite',
      'Edited highlight reel + color-graded photo gallery',
      '7-day standard turnaround with priority option',
    ],
    highlighted: false,
    cta: 'Book a Sprint',
  },
  {
    name: 'Growth Retainer',
    subtitle: 'Full-service monthly media & social management',
    priceLabel: 'Most Popular',
    description:
      'Your dedicated external media department—handling strategy, monthly shoots, daily design, and channel growth.',
    features: [
      '16–20 custom graphics & short-form reels monthly',
      '2 on-site photo & video production days per month',
      'Full management across Instagram, Facebook & LinkedIn',
      'Monthly growth analytics & strategy review call',
    ],
    highlighted: true,
    cta: 'Start Monthly Retainer',
  },
  {
    name: 'Enterprise Partner',
    subtitle: 'Multi-campus & high-volume institutional media',
    priceLabel: 'Custom Scope',
    description:
      'Built for multi-branch schools, corporate groups, and organizations needing continuous on-ground production.',
    features: [
      'Dedicated weekly on-site media production',
      'Paid ad campaign management & lead funnels',
      'Executive documentaries & admissions films',
      'Priority 24-hour turnaround for urgent press/events',
    ],
    highlighted: false,
    cta: 'Request Custom Proposal',
  },
];

export const CATEGORIES = ['All', 'Social Media', 'Graphic Design', 'Photography', 'Videography'];