export interface QuickHighlight {
  id: string;
  label: string;
  value: string;
  iconName: 'calendar' | 'clock' | 'landmark' | 'mapPin' | 'music' | 'sparkles';
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  phaseStatus: 'active' | 'upcoming';
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  headlinePrimary: string;
  headlineScript: string;
  headlineEnd: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  isPlaceholderVisual: boolean;
}

export interface WhyAttendItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tag: string;
  imageSrc: string;
  imageAlt: string;
}

export interface EventExperienceItem {
  id: string;
  number: string;
  title: string;
  label?: string;
  category: string;
  shortDescription: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  accentTone: 'gold' | 'plum' | 'amber' | 'violet';
}

/**
 * Verified Event Data & Configurable Registration Settings.
 * Official facts below are extracted strictly from the provided event poster.
 * Unconfirmed items (Google Form URL, pricing, timeline, leadership messages)
 * remain clearly marked as placeholders until supplied in later phases.
 */
export const EVENT_DATA = {
  university: 'Capital University of Science & Technology (CUST), Islamabad',
  universityShort: 'CUST • Pakistan',
  department: 'Software Engineering Department',
  cohort: 'BS SE & AI',
  organizers: ['CAUSE Society', 'Artificial Intelligence Community'],
  brandTitle: 'CAUSE',
  brandSubtitle: '2ND ANNUAL GATHERING',
  editionLabel: '2nd Annual Gathering',
  eventTitle: '2nd Annual Gathering × Qawali Evening',
  posterExactTagline: 'JOIN US FOR AN UNFORGETTABLE',
  posterVenueTagline: 'THE VENUE IS HERE!',
  posterFooterNote: 'STAY TUNED FOR MORE UPDATES!',
  venue: {
    name: 'AVIOR Marquee',
    address: 'Main Gulberg Expressway, Islamabad',
    city: 'Islamabad',
  },
  schedule: {
    dateDisplay: 'Saturday, 19th December 2026',
    dateShort: '19 Dec 2026',
    isoTargetDate: '2026-12-19T11:00:00+05:00',
    timeDisplay: '11:00 AM',
  },
  contact: {
    name: 'Affan',
    phoneDisplay: '+92 317 5691257',
    phoneHref: 'tel:+923175691257',
    email: 'cause.cust@gmail.com',
    emailHref: 'mailto:cause.cust@gmail.com',
  },
  registration: {
    primaryCtaLabel: 'Register Now',
    secondaryCtaLabel: 'Explore Event',
    googleFormUrl: 'https://tally.so/r/2jalWj' as string,
    isFormLive: true,
    statusText: 'Registration Open',
  },
  payment: {
    screenshotRequirement:
      'Upload your payment screenshot (.png, .jpg, .jpeg, .webp — max 10 MB) inside the Tally registration form.',
    methods: [
      {
        id: 'easypaisa',
        provider: 'EasyPaisa',
        accountTitle: 'Muhammad Sultan Khan',
        accountNumber: '03015328063',
      },
      {
        id: 'js-zindagi',
        provider: 'JS Bank / Zindagi',
        accountTitle: 'Muhammad Sultan Khan',
        accountNumber: '03015328063',
      },
      {
        id: 'meezan',
        provider: 'Meezan Bank',
        accountTitle: 'Muhammad Sultan Khan',
        accountNumber: '98190116953570',
      },
    ],
  },
  media: {
    officialPoster: '/media/official-venue-poster.jpg',
    heroBackdropPlaceholder: '/media/hero-marquee-twilight.jpg',
    heroMarqueeReal: '/media/avior-marquee-hero.jpg',
    aviorEntranceReal: '/media/avior-marquee-entrance.jpg',
    introCourtyardPlaceholder: '/media/intro-gathering-heritage.jpg',
    qawaliAtmospherePlaceholder: '/media/highlight-qawali-evening.jpg',
    marqueeInteriorPlaceholder: '/media/highlight-marquee-dining.jpg',
    photographyCornerPlaceholder: '/media/highlight-photography-memories.jpg',
    gorillaMascotPhoto: '/media/gorilla-costume-teaser.jpg',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Home', href: '#hero', phaseStatus: 'active' },
  { id: 'about', label: 'About', href: '#about', phaseStatus: 'active' },
  { id: 'highlights', label: 'Highlights', href: '#highlights', phaseStatus: 'active' },
  { id: 'venue', label: 'Venue', href: '#venue', phaseStatus: 'active' },
  { id: 'leadership', label: 'Leadership', href: '#leadership', phaseStatus: 'active' },
  { id: 'memories', label: 'Memories', href: '#memories', phaseStatus: 'active' },
  { id: 'register', label: 'Register', href: '#final-cta', phaseStatus: 'active' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'royal-evening',
    eyebrow: 'CUST • 2ND ANNUAL GATHERING • CAUSE SOCIETY × AI COMMUNITY',
    headlinePrimary: 'Join Us for an Unforgettable',
    headlineScript: '2nd Annual Gathering',
    headlineEnd: '× Qawali Evening',
    subtitle:
      'Continuing the tradition into our 2nd Annual Gathering — Software Engineering, AI students, alumni, and faculty uniting beneath the illuminated arches of AVIOR Marquee.',
    imageSrc: EVENT_DATA.media.heroMarqueeReal,
    imageAlt:
      'AVIOR Marquee neoclassical facade illuminated at twilight',
    isPlaceholderVisual: false,
  },
  {
    id: 'venue-reveal',
    eyebrow: '2ND EDITION • 19 DEC 2026 • MAIN GULBERG EXPRESSWAY, ISLAMABAD',
    headlinePrimary: 'Celebrated Beneath',
    headlineScript: 'AVIOR Marquee',
    headlineEnd: 'Golden Arches',
    subtitle:
      'Mark Saturday, 19th December 2026 at 11:00 AM — our 2nd Annual Gathering brings fellowship, fun activities, and Qawali Night together under one roof.',
    imageSrc: EVENT_DATA.media.heroMarqueeReal,
    imageAlt:
      'AVIOR Marquee classical entrance and golden arched windows at sunset',
    isPlaceholderVisual: false,
  },
  {
    id: 'qawali-soul',
    eyebrow: 'STUDENTS • ALUMNI • FACULTY • ALL DEPARTMENTS WELCOME',
    headlinePrimary: 'Heritage, Fellowship &',
    headlineScript: 'Qawali Evening',
    headlineEnd: '2026 Edition',
    subtitle:
      'Where BS SE & AI, friends from across departments, alumni, and faculty reunite for an unforgettable day transitioning into an enchanting Qawali Evening.',
    imageSrc: EVENT_DATA.media.heroMarqueeReal,
    imageAlt:
      'AVIOR Marquee evening exterior illuminated for 2nd Annual Gathering × Qawali Evening',
    isPlaceholderVisual: false,
  },
];

export const HERO_QUICK_STRIP: QuickHighlight[] = [
  {
    id: 'date',
    label: 'Event Date',
    value: '19 Dec 2026',
    iconName: 'calendar',
  },
  {
    id: 'time',
    label: 'Time',
    value: '11:00 AM',
    iconName: 'clock',
  },
  {
    id: 'venue',
    label: 'Venue',
    value: 'AVIOR Marquee',
    iconName: 'landmark',
  },
  {
    id: 'location',
    label: 'Address',
    value: 'Gulberg Expressway',
    iconName: 'mapPin',
  },
  {
    id: 'highlight',
    label: 'Signature Night',
    value: 'Qawali Evening',
    iconName: 'music',
  },
  {
    id: 'cohort',
    label: 'Hosted By',
    value: 'SE & AI • CAUSE',
    iconName: 'sparkles',
  },
];

/* ==========================================================================
   PHASE 3 — EVENT INTRODUCTION
   ========================================================================== */
export const INTRO_CONTENT = {
  eyebrow: '2nd Edition • The Spirit of the Gathering',
  headlineTop: 'BEYOND CLASSROOMS.',
  headlineBottom: 'BEYOND CODE.',
  scriptLine: 'One Night. One Community. Countless Memories.',
  paragraphs: [
    'All semester long, our days are defined by labs, sprint deadlines, lectures, and late-night debugging. The Cause Society 2nd Annual Gathering carries forward our proud tradition — a pause button where the Software Engineering & AI community of CUST steps away from screens and into a shared celebration.',
    'It is a rare evening where batchmates, friends across departments, returning alumni, and respected faculty reunite under one roof — sharing warmth, laughter, conversation, and an unforgettable Qawali Evening at AVIOR Marquee.',
  ],
  signatureStats: [
    { label: 'Edition', value: '2nd Annual Gathering' },
    { label: 'Hosted By', value: 'CAUSE × AI Community' },
    { label: 'Setting', value: 'AVIOR Marquee' },
  ],
  primaryImage: {
    src: EVENT_DATA.media.introCourtyardPlaceholder,
    alt: 'Warm golden lantern-lit marquee courtyard atmosphere prepared for the Annual Gathering',
    caption: 'AVIOR Marquee Evening Courtyard',
  },
  secondaryImage: {
    src: EVENT_DATA.media.qawaliAtmospherePlaceholder,
    alt: 'Atmospheric Qawali Evening stage lighting in plum and burnished gold',
    caption: 'Qawali Evening Mood',
  },
} as const;

/* ==========================================================================
   PHASE 3 — WHY ATTEND
   ========================================================================== */
export const WHY_ATTEND_CONTENT = {
  eyebrow: 'Reasons to Join',
  headline: 'WHY YOU SHOULD BE THERE',
  subline: 'Some evenings become memories. This is one of them.',
  items: [
    {
      id: 'reconnect',
      number: '01',
      title: 'Reconnect With Your People',
      description:
        'Spend unhurried time with close friends, batchmates, seniors, and juniors beyond crowded hallways and lecture breaks.',
      tag: 'Fellowship',
      imageSrc: EVENT_DATA.media.introCourtyardPlaceholder,
      imageAlt: 'University peers conversing under warm golden marquee lights',
    },
    {
      id: 'different-experience',
      number: '02',
      title: 'A Different Experience',
      description:
        'Step into an evening thoughtfully set apart from the everyday academic grind — dressed up, welcoming, and built for celebration.',
      tag: 'Beyond Routine',
      imageSrc: EVENT_DATA.media.aviorEntranceReal,
      imageAlt: 'Illuminated AVIOR Marquee classical entryway facade',
    },
    {
      id: 'celebrate-together',
      number: '03',
      title: 'Celebrate Together',
      description:
        'Be part of a shared milestone organized by CAUSE Society and the AI Community for the entire Software Engineering & AI family.',
      tag: 'Community Spirit',
      imageSrc: EVENT_DATA.media.qawaliAtmospherePlaceholder,
      imageAlt: 'Crowd silhouette immersed in warm golden Qawali evening glow',
    },
    {
      id: 'lasting-memories',
      number: '04',
      title: 'Create Lasting Memories',
      description:
        'Capture portraits, candid laughter, and stories with the people who define your university years at CUST.',
      tag: 'Shared Moments',
      imageSrc: EVENT_DATA.media.photographyCornerPlaceholder,
      imageAlt: 'Lantern-lit velvet photography corner for evening portraits',
    },
    {
      id: 'meet-faculty',
      number: '05',
      title: 'Meet Faculty & Students',
      description:
        'Connect naturally with mentors, faculty members, and students across semesters in a warm, welcoming setting.',
      tag: 'Department Bond',
      imageSrc: EVENT_DATA.media.marqueeInteriorPlaceholder,
      imageAlt: 'Grand neoclassical marquee hall interior',
    },
    {
      id: 'enjoy-atmosphere',
      number: '06',
      title: 'Enjoy the Atmosphere',
      description:
        'Soak in the regal ambiance of AVIOR Marquee — from sunlit morning welcomes through an enchanting Qawali Evening.',
      tag: 'AVIOR Marquee',
      imageSrc: EVENT_DATA.media.heroBackdropPlaceholder,
      imageAlt: 'Golden arched windows and lanterns at twilight',
    },
  ] as WhyAttendItem[],
} as const;

/* ==========================================================================
   PHASE 3 + ADDITIONAL EXPERIENCES — EVENT HIGHLIGHTS
   Confirmed items reflect official poster / organizer facts.
   Broad activity categories & unconfirmed timings are clearly labeled.
   ========================================================================== */
export const HIGHLIGHTS_CONTENT = {
  eyebrow: 'Interactive Event Universe',
  headline: "WHAT'S WAITING FOR YOU",
  note: 'Open The 2nd Annual Gathering entrance card to explore all seven experiences in orbit.',
  mainCard: {
    eyebrow: 'Saturday, 19th December 2026 • 11:00 AM',
    title: 'The 2nd Annual Gathering',
    subtitle: 'CUST • BS SE & AI • AVIOR Marquee, Islamabad',
    description:
      'Step inside the Cause Society 2nd Annual Gathering × Qawali Evening — where fellowship, music, food, surprises, and celebration come together beneath one roof.',
    ctaLabel: 'EXPLORE THE EXPERIENCES',
    ctaHint: 'Click to launch the 7-experience 3D universe',
    imageSrc: EVENT_DATA.media.introCourtyardPlaceholder,
    imageAlt: 'Cause Society 2nd Annual Gathering warm evening marquee lights',
  },
  experiences: [
    {
      id: 'exp-qawali',
      number: '01',
      title: 'Qawali Night',
      category: 'Music & Celebration',
      shortDescription:
        'Music, rhythm, and collective celebration beneath warm marquee lights.',
      description:
        'An evening of music, rhythm, and collective celebration as Qawali Night fills AVIOR Marquee with an unforgettable atmosphere.',
      imageSrc: '/media/highlight-qawali-evening.jpg',
      imageAlt: 'Qawali Night live performance atmosphere at AVIOR Marquee',
      accentTone: 'gold',
    },
    {
      id: 'exp-lunch',
      number: '02',
      title: 'Lunch',
      category: 'Food & Gathering',
      shortDescription:
        'A shared gathering meal hosted together inside the marquee dining hall.',
      description:
        'Share Lunch together as a university community at AVIOR Marquee — bringing classmates, alumni, and faculty around welcoming tables during the gathering.',
      imageSrc: '/media/highlight-marquee-dining.jpg',
      imageAlt: 'Classical chandelier-lit banquet dining hall prepared for Lunch',
      accentTone: 'amber',
    },
    {
      id: 'exp-gorilla',
      number: '03',
      label: 'Gorilla Attraction',
      title: 'GORILLA IS COMING',
      category: 'Special Attraction',
      shortDescription:
        'Special mascot appearance revealed by organizers — details under wraps.',
      description:
        'A special attraction revealed by the organizers. More details will be discovered at the event.',
      imageSrc: '/media/gorilla-costume-teaser.jpg',
      imageAlt: 'Gorilla costume mascot attraction illuminated on stage',
      accentTone: 'plum',
    },
    {
      id: 'exp-performances',
      number: '04',
      title: 'Performances',
      category: 'Student Entertainment',
      shortDescription:
        'Student showcases, plays, skits, and creative talent live on stage.',
      description:
        'Enjoy student performances, creative expressions, plays, skits, and entertaining moments throughout the gathering.',
      imageSrc: '/media/intro-gathering-heritage.jpg',
      imageAlt: 'Warm evening gathering stage and courtyard atmosphere',
      accentTone: 'violet',
    },
    {
      id: 'exp-games-activities',
      number: '05',
      title: 'Games, Activities & Entertainment',
      category: 'Interactive Experiences',
      shortDescription:
        'Engaging games, group activities, and lively crowd entertainment.',
      description:
        'Be part of engaging games, group activities, fun challenges, and lively entertainment throughout the gathering.',
      imageSrc: '/media/highlight-photography-memories.jpg',
      imageAlt: 'Friends gathered in warm ambient celebration lighting',
      accentTone: 'gold',
    },
    {
      id: 'exp-challenges',
      number: '06',
      title: 'Challenges',
      category: 'Fun & Participation',
      shortDescription:
        'Exciting group participation, friendly competition, and shared laughs.',
      description:
        'Take part in exciting challenges, enjoy friendly competition, and create unforgettable moments with fellow students.',
      imageSrc: '/media/avior-marquee-entrance.jpg',
      imageAlt: 'Grand illuminated marquee steps welcoming student participation',
      accentTone: 'amber',
    },
    {
      id: 'exp-marquee',
      number: '07',
      title: 'The Marquee Experience',
      category: 'Confirmed Venue',
      shortDescription:
        'Classical arched halls & twilight warmth along Gulberg Expressway.',
      description:
        'Experience the celebration at AVIOR Marquee, Islamabad, featuring classical arched halls and an illuminated evening atmosphere.',
      imageSrc: '/media/avior-marquee-hero.jpg',
      imageAlt: 'AVIOR Marquee neoclassical exterior illuminated at twilight',
      accentTone: 'plum',
    },
  ] as EventExperienceItem[],
} as const;

/* ==========================================================================
   ADDITIONAL EXPERIENCES — QAWALI NIGHT, GORILLA TEASER, ACTIVITIES & SURPRISES
   ========================================================================== */
export const QAWALI_ATTRACTION = {
  eyebrow: 'Major Event Attraction • Confirmed',
  headline: 'AN EVENING OF MUSIC & MAGIC',
  scriptTitle: 'Qawali Night',
  description:
    'Experience the atmosphere of Qawali Night as music, celebration and unforgettable moments come together.',
  imageSrc: EVENT_DATA.media.qawaliAtmospherePlaceholder,
  imageAlt: 'Warm candlelit Qawali Night stage bathed in royal plum and burnished gold',
  pillars: [
    'Signature Evening Attraction',
    'Hosted at AVIOR Marquee, Islamabad',
    'Atmospheric Evening Chapter',
  ],
} as const;

export const GORILLA_TEASER = {
  eyebrow: 'Special Appearance • Mystery Teaser',
  headline: 'SOMETHING UNEXPECTED IS COMING...',
  callout: 'GORILLA IS COMING',
  subline:
    'Get ready for a special appearance that will make this gathering even more memorable.',
  imageSrc: EVENT_DATA.media.gorillaMascotPhoto,
  imageAlt: 'Gorilla mascot costume attraction under golden spotlight inside marquee',
  revealNote:
    'Organizer Teaser: "Gorilla" is an official special attraction — identity, role, and moment of appearance are intentionally kept under wraps.',
} as const;

export const SURPRISE_TEASER = {
  eyebrow: 'Secret Attraction • Unannounced',
  headline: 'SOME MOMENTS ARE KEPT OFF THE SCRIPT...',
  callout: '??? — A SPECIAL SURPRISE',
  subline:
    'Something unexpected is waiting for you. Some experiences are better discovered in person.',
  imageSrc: EVENT_DATA.media.heroBackdropPlaceholder,
  imageAlt: 'Blurred ambient evening lighting keeping the surprise concealed',
  badgeLabel: 'COMING AS A SURPRISE',
  revealNote:
    'Mystery Notice: Details remain strictly off the poster and schedule — wait for this live moment at AVIOR Marquee.',
} as const;

export interface ActivityCategoryItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  tag: string;
}

export const ACTIVITIES_CONTENT = {
  eyebrow: 'Entertainment & Engagement',
  headline: 'MORE THAN JUST A GATHERING',
  subline:
    "From exciting activities to unexpected moments, there's more waiting for you throughout the evening.",
  disclaimer:
    'Presented as broad entertainment & activity categories — specific lineups and schedules remain flexible with the organizing team.',
  categories: [
    {
      id: 'act-games',
      number: '01',
      title: 'Fun Games',
      summary:
        'Energetic crowd-friendly games designed to spark friendly competition and laughs across batches.',
      tag: 'Throughout the Evening',
    },
    {
      id: 'act-interactive',
      number: '02',
      title: 'Interactive Activities',
      summary:
        'Engaging moments inviting students and friends to jump in rather than simply watch from the sidelines.',
      tag: 'Crowd Participation',
    },
    {
      id: 'act-plays',
      number: '03',
      title: 'Plays & Skits',
      summary:
        'Campus humor, creative storytelling, and relatable department moments brought to life on stage.',
      tag: 'Creative Showcase',
    },
    {
      id: 'act-performances',
      number: '04',
      title: 'Student Performances',
      summary:
        'Talent from within our BS SE & AI community taking the spotlight in front of peers and faculty.',
      tag: 'Student Talent',
    },
    {
      id: 'act-entertainment',
      number: '05',
      title: 'Entertainment Moments',
      summary:
        'High-energy segments woven seamlessly between welcoming gatherings and the twilight Qawali chapter.',
      tag: 'Live Atmosphere',
    },
    {
      id: 'act-group',
      number: '06',
      title: 'Group Activities',
      summary:
        'Shared batch, senior-junior, and circle activities built for collective campus camaraderie.',
      tag: 'Shared Spirit',
    },
    {
      id: 'act-surprises',
      number: '07',
      title: 'Surprise Experiences',
      summary:
        'Unannounced moments placed intentionally across the evening to keep everyone guessing.',
      tag: 'Unannounced',
    },
  ] as ActivityCategoryItem[],
} as const;

export interface SurpriseTeaserItem {
  id: string;
  label: string;
  sealedPrompt: string;
  revealedTeaser: string;
}

export const SURPRISES_CONTENT = {
  eyebrow: 'Sealed for the Night',
  headline: 'NOT EVERYTHING IS MEANT TO BE REVEALED...',
  subline:
    'Some moments are better experienced than explained. Come prepared for a few surprises.',
  teasers: [
    {
      id: 'sup-1',
      label: 'A Little Surprise',
      sealedPrompt: 'Tap seal to preview hint',
      revealedTeaser:
        'Kept off the public poster — best witnessed live among friends at AVIOR Marquee.',
    },
    {
      id: 'sup-2',
      label: 'Something Unexpected',
      sealedPrompt: 'Tap seal to preview hint',
      revealedTeaser:
        'A spontaneous turn in the evening designed to catch the entire hall off guard.',
    },
    {
      id: 'sup-3',
      label: 'One More Thing...',
      sealedPrompt: 'Tap seal to preview hint',
      revealedTeaser:
        'Wait until you think the night is winding down — stay present till the very end.',
    },
  ] as SurpriseTeaserItem[],
} as const;

/* ==========================================================================
   PHASE 4 — DISCOUNT & REGISTRATION EXPERIENCE
   Live pass rates and mandatory registration rules.
   ========================================================================== */
export interface RegistrationTierItem {
  id: string;
  label: string;
  price: number;
  tag: string;
  note: string;
}

export interface RegistrationPricingConfig {
  isPricingPublished: boolean;
  currency: string;
  originalPrice: number | null;
  discountedPrice: number | null;
  discountBadgeLabel: string;
  discountHeadline: string;
  eligibility: string;
  entryPolicy: string;
  discountDeadline: string;
  registrationDeadline: string;
  passTierName: string;
  serialCode: string;
  tiers: RegistrationTierItem[];
}

export const REGISTRATION_EXPERIENCE = {
  eyebrow: '2nd Annual Gathering • Passes & Privileges',
  headline: 'YOUR PLACE IS WAITING',
  subline: 'Be part of an evening worth remembering.',
  pricing: {
    isPricingPublished: true,
    currency: 'PKR',
    originalPrice: 3800,
    discountedPrice: 3500,
    discountBadgeLabel: 'Early Bird: PKR 3,500',
    discountHeadline: 'Official Pass Categories & Discounts',
    eligibility:
      'Open to CUST BS SE & AI students, students from other departments, and CUST Alumni.',
    entryPolicy:
      'Advance registration is mandatory — entry is strictly by verified pass & payment screenshot.',
    discountDeadline: 'Early Bird, Group, Couple & Alumni Passes Open Now',
    registrationDeadline: 'Registration Open — Advance Registration Required',
    passTierName: '2nd Annual Gathering × Qawali Evening Pass',
    serialCode: 'CUST-AG2-2026',
    tiers: [
      {
        id: 'early-bird',
        label: 'Early Bird Pass',
        price: 3500,
        tag: 'Save PKR 300',
        note: 'Lowest individual rate for early registrants',
      },
      {
        id: 'group',
        label: 'Group Pass',
        price: 3500,
        tag: 'Group Rate',
        note: 'Discounted pass rate when registering as a group',
      },
      {
        id: 'alumni',
        label: 'Alumni Ticket',
        price: 3500,
        tag: 'Alumni Privilege',
        note: 'Dedicated welcome rate for CUST graduates & alumni',
      },
      {
        id: 'couple',
        label: 'Couple Pass',
        price: 3600,
        tag: 'Couple Rate',
        note: 'Special discounted pass option for couples',
      },
      {
        id: 'standard',
        label: 'Standard Registration',
        price: 3800,
        tag: 'Regular Fee',
        note: 'Standard individual event pass',
      },
    ],
  } as RegistrationPricingConfig,
  instructionsTitle: 'Registration & Payment Guide',
  instructions: [
    'Choose your category: Early Bird (PKR 3,500), Group (PKR 3,500), Alumni (PKR 3,500), Couple (PKR 3,600), or Standard (PKR 3,800).',
    'Send your pass fee via EasyPaisa (03015328063), JS Bank / Zindagi (03015328063), or Meezan Bank (98190116953570) — Title: Muhammad Sultan Khan.',
    'Submit your details and upload your payment screenshot (.png/.jpg/.jpeg/.webp, max 10 MB) on the official Tally form via the registration CTA.',
    'Advance registration is compulsory — no entry will be granted at AVIOR Marquee without confirmation. Queries: Affan (+92 317 5691257).',
  ],
  ctaNotePending:
    'Registration is open directly via tally.so/r/2jalWj.',
  ctaNoteLive:
    'Clicking Register Now takes you straight to the Tally form (tally.so/r/2jalWj) to complete your details & upload payment proof.',
} as const;

/* ==========================================================================
   PHASE 5 — AVIOR MARQUEE VENUE EXPERIENCE
   Streamlined venue presentation: single AVIOR Marquee photograph + venue
   information, registration action, and embedded Google Map.
   ========================================================================== */
export const VENUE_EXPERIENCE = {
  eyebrow: 'The Venue • Main Gulberg Expressway, Islamabad',
  headline: 'AN EVENING IN A SETTING TO REMEMBER',
  subline: 'Discover the setting for our Annual Gathering.',
  storyTitle: 'AVIOR Marquee — Where Heritage Meets Twilight',
  storyParagraphs: [
    'AVIOR Marquee along the Main Gulberg Expressway in Islamabad sets the stage for the Cause Society Annual Gathering × Qawali Evening.',
    'From welcoming arrivals at 11:00 AM through the evening transition into Qawali Night, its classical arched windows, illuminated columns, and welcoming halls create a memorable setting for our entire gathering.',
  ],
  heroBannerImage: {
    src: '/media/avior-marquee-hero.jpg',
    alt: 'AVIOR Marquee wide exterior architectural facade at twilight',
  },
  location: {
    venueName: 'AVIOR Marquee',
    address: 'Main Gulberg Expressway, Islamabad',
    city: 'Islamabad, Pakistan',
    date: 'Saturday, 19th December 2026',
    time: '11:00 AM Onwards',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=AVIOR+Marquee+Main+Gulberg+Expressway+Islamabad',
    embedUrl:
      'https://maps.google.com/maps?q=AVIOR+Marquee,+Main+Gulberg+Expressway,+Islamabad&t=&z=14&ie=UTF8&iwloc=&output=embed',
    parkingInfo:
      'Dedicated on-site parking is available at AVIOR Marquee for all attendees.',
    entryNote:
      'Advance registration is compulsory — entry is only permitted with a verified pass.',
    additionalNotes:
      'For directions or arrival queries, reach out to Affan (+92 317 5691257) or email cause.cust@gmail.com.',
  },
} as const;

/* ==========================================================================
   PHASE 6 — LEADERSHIP MESSAGES & OFFICIAL INVITATIONS
   Use exact organizer-approved names, designations, portraits & messages.
   Replace `portraitSrc: null` with image paths (e.g. '/media/hod-portrait.jpg')
   once official portraits are supplied. Never invent names or quotes.
   ========================================================================== */
export interface LeadershipProfile {
  id: 'hod' | 'patron' | 'president';
  roleLabel: string;
  name: string;
  designation: string;
  departmentLine: string;
  portraitSrc: string | null;
  portraitAlt: string;
  messageParagraphs: string[];
  signatureText: string;
  isPlaceholder: boolean;
}

export const LEADERSHIP_CONTENT = {
  eyebrow: 'Official Invitations',
  headline: 'A MESSAGE FROM OUR LEADERSHIP',
  subline: 'An invitation to come together, celebrate and create memories.',
  profiles: [
    {
      id: 'hod',
      roleLabel: '01 • Head of Department',
      name: 'Dr. Nadeem Anjum',
      designation: 'Head of Department',
      departmentLine:
        'Software Engineering Department • Capital University of Science & Technology (CUST)',
      portraitSrc: '/media/hod-nadeem-anjum.jpg',
      portraitAlt: 'Dr. Nadeem Anjum — Head of Department, Software Engineering, CUST',
      messageParagraphs: [
        'Our Software Engineering & AI community thrives not only in classrooms and research labs, but in the bonds of mentorship, friendship, and shared celebration built across every semester.',
        'I warmly invite all BS SE & AI students and faculty members to join us at AVIOR Marquee on 19th December 2026 for an unforgettable Cause Society Annual Gathering × Qawali Evening.',
      ],
      signatureText: 'Dr. Nadeem Anjum',
      isPlaceholder: false,
    },
    {
      id: 'patron',
      roleLabel: '02 • Patron, Cause Society',
      name: 'Syed Awais Haider',
      designation: 'Patron, CAUSE Society',
      departmentLine: 'Software Engineering Department • CUST, Islamabad',
      portraitSrc: '/media/patron-awais-haider.webp',
      portraitAlt: 'Syed Awais Haider — Patron, CAUSE Society, CUST',
      messageParagraphs: [
        'CAUSE Society has always stood for uniting creativity, student leadership, and community spirit across batches. This Annual Gathering reflects months of dedication by our organizing team.',
        'Come together with your peers, seniors, juniors, and mentors on Saturday, 19th December 2026 at AVIOR Marquee for an evening of joy, Qawali, and lifelong university memories.',
      ],
      signatureText: 'Syed Awais Haider',
      isPlaceholder: false,
    },
    {
      id: 'president',
      roleLabel: '03 • President, Cause Society',
      name: 'Muhammad Sultan',
      designation: 'President, CAUSE Society',
      departmentLine: 'BS SE & AI • Capital University of Science & Technology',
      portraitSrc: '/media/president-muhammad-sultan.jpg',
      portraitAlt: 'Muhammad Sultan — President, CAUSE Society, CUST',
      messageParagraphs: [
        'Every semester gives us projects and deadlines — this gathering gives us a night that belongs purely to our people. From games and skits to Qawali Night and a few surprises along the way, we have crafted an experience for every single batch.',
        'Bring your friends, dress your best, and be part of the memories we are making together at AVIOR Marquee.',
      ],
      signatureText: 'Muhammad Sultan',
      isPlaceholder: false,
    },
  ] as LeadershipProfile[],
} as const;

/* ==========================================================================
   PHASE 7 — MEMORIES ARCHIVE (PHOTOS & VIDEOS TOGETHER)
   Supports both photographs and videos in one unified archive grid.
   ========================================================================== */
export type MemoryCategory =
  | 'All'
  | 'Group & Friends'
  | 'Faculty & Students'
  | 'Candid & Stage'
  | 'Venue & Dinner';

export interface MemoryPhotoItem {
  id: string;
  src: string;
  thumbnailSrc?: string;
  videoUrl?: string;
  title: string;
  caption: string;
  category: Exclude<MemoryCategory, 'All'>;
  mediaType: 'image' | 'video';
  layoutVariant: 'tall' | 'wide' | 'arch' | 'square';
  isPlaceholder: boolean;
}

export const MEMORIES_CONTENT = {
  eyebrow: 'Memories Archive',
  headline: 'THE MEMORIES THAT STAY',
  subline: 'Every gathering has its moments. Every moment becomes a memory.',
  introTitle: 'Last Year, Through Our Lens',
  introCopy:
    'Before the lanterns are lit for 2026, we celebrate the warmth, laughter, stage energy, and late-evening camaraderie that define Cause Society gatherings.',
  featuredMemory: {
    id: 'featured-last-year',
    eyebrow: 'Featured Archive Frame',
    title: 'LAST YEAR, THROUGH OUR LENS',
    caption:
      'Signature moments of friendship, music, and heritage captured across the evening.',
    src: '/media/hero-marquee-twilight.jpg',
    alt: 'Featured Annual Gathering twilight marquee courtyard',
    isPlaceholder: false,
  },
  categories: [
    'All',
    'Group & Friends',
    'Faculty & Students',
    'Candid & Stage',
    'Venue & Dinner',
  ] as MemoryCategory[],
  gallery: [
    {
      id: 'mem-group-1',
      src: '/media/intro-gathering-heritage.jpg',
      title: 'Batchmates & Friends Under the Lights',
      caption: 'Friends and classmates sharing conversations beneath warm marquee arches.',
      category: 'Group & Friends',
      mediaType: 'image',
      layoutVariant: 'tall',
      isPlaceholder: false,
    },
    {
      id: 'mem-stage-2',
      src: '/media/highlight-qawali-evening.jpg',
      title: 'Stage Glow & Evening Rhythm',
      caption: 'Live Qawali and stage atmosphere lighting up the entire gathering hall.',
      category: 'Candid & Stage',
      mediaType: 'image',
      layoutVariant: 'arch',
      isPlaceholder: false,
    },
    {
      id: 'mem-candid-3',
      src: '/media/highlight-photography-memories.jpg',
      title: 'Candid Frames & Lantern Corners',
      caption: 'Unscripted portraits and keepsake frames captured in warm lantern light.',
      category: 'Candid & Stage',
      mediaType: 'image',
      layoutVariant: 'square',
      isPlaceholder: false,
    },
    {
      id: 'mem-dinner-4',
      src: '/media/highlight-marquee-dining.jpg',
      title: 'Dinner Hall & Evening Hospitality',
      caption: 'Chandelier-lit banquet seating set for community hospitality and celebration.',
      category: 'Venue & Dinner',
      mediaType: 'image',
      layoutVariant: 'wide',
      isPlaceholder: false,
    },
    {
      id: 'mem-faculty-5',
      src: '/media/avior-marquee-hero.jpg',
      title: 'Faculty & Students Together',
      caption: 'Mentors and batches stepping into the grand AVIOR Marquee facade.',
      category: 'Faculty & Students',
      mediaType: 'image',
      layoutVariant: 'square',
      isPlaceholder: false,
    },
    {
      id: 'mem-decor-6',
      src: '/media/avior-marquee-entrance.jpg',
      title: 'Welcoming Entrance & Architecture',
      caption: 'Classical arched doors and illuminated steps welcoming guests into the evening.',
      category: 'Venue & Dinner',
      mediaType: 'image',
      layoutVariant: 'arch',
      isPlaceholder: false,
    },
  ] as MemoryPhotoItem[],
} as const;

/* ==========================================================================
   PHASE 8 — EVENT TIMELINE, FAQ, FINAL CTA & FOOTER
   Confirmed poster facts are marked confirmed; unconfirmed slots remain
   clearly labeled placeholders for organizer updates.
   ========================================================================== */
export interface TimelineMilestone {
  id: string;
  step: string;
  timeLabel: string;
  title: string;
  description: string;
  status: 'confirmed' | 'planned';
  statusLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  isVerified: boolean;
  contactPhone?: string;
  contactHref?: string;
  contactEmail?: string;
  contactEmailHref?: string;
}

export const TIMELINE_CONTENT = {
  eyebrow: 'Evening Flow',
  headline: 'THE EVENING AWAITS',
  subline: "Every moment has its place. Here's what the gathering has in store.",
  isSchedulePublished: true,
  note: 'Doors open at 11:00 AM at AVIOR Marquee, progressing seamlessly from student activities and stage moments into dinner and Qawali Night.',
  milestones: [
    {
      id: 'tl-arrival',
      step: '01',
      timeLabel: '11:00 AM',
      title: 'Guest Arrival & Welcome',
      description:
        'Check-in opens at 11:00 AM on Saturday, 19th December 2026 at AVIOR Marquee, Islamabad (advance registration required).',
      status: 'confirmed',
      statusLabel: 'Doors Open',
    },
    {
      id: 'tl-activities',
      step: '02',
      timeLabel: 'Daytime Segment',
      title: 'Games, Plays & Performances',
      description:
        'Fun games, interactive group activities, plays & skits, and student performances across batches.',
      status: 'planned',
      statusLabel: 'Activities & Stage',
    },
    {
      id: 'tl-gorilla',
      step: '03',
      timeLabel: 'Special Attraction',
      title: 'Gorilla Special Attraction',
      description:
        'GORILLA IS COMING — an official mascot highlight bringing energy and crowd interaction to the hall.',
      status: 'confirmed',
      statusLabel: 'Special Attraction',
    },
    {
      id: 'tl-qawali',
      step: '04',
      timeLabel: 'Evening Chapter',
      title: 'Qawali Night',
      description:
        'Signature live Qawali Night experience filling AVIOR Marquee with rhythm, soul, and celebration.',
      status: 'confirmed',
      statusLabel: 'Signature Night',
    },
    {
      id: 'tl-dinner',
      step: '05',
      timeLabel: 'Evening Hospitality',
      title: 'Dinner & Refreshments',
      description:
        'Marquee dining and community hospitality shared together by friends, batches, and faculty.',
      status: 'planned',
      statusLabel: 'Banquet Service',
    },
    {
      id: 'tl-surprises',
      step: '06',
      timeLabel: 'Finale Moments',
      title: 'Surprises & Closing Celebration',
      description:
        'Surprise moments, group keepsake frames, and closing celebrations to wrap up the night.',
      status: 'planned',
      statusLabel: 'Closing Finale',
    },
  ] as TimelineMilestone[],
} as const;

export const FAQ_CONTENT = {
  eyebrow: 'Essential Information',
  headline: 'GOOD TO KNOW',
  subline:
    'Everything you need to know about passes, entry requirements, timings, and venue logistics.',
  items: [
    {
      id: 'faq-when',
      question: 'When is the 2nd Annual Gathering?',
      answer:
        'The Cause Society 2nd Annual Gathering × Qawali Evening takes place on Saturday, 19th December 2026.',
      isVerified: true,
    },
    {
      id: 'faq-where',
      question: 'Where will the event take place?',
      answer:
        'The event is hosted at AVIOR Marquee, located on Main Gulberg Expressway, Islamabad.',
      isVerified: true,
    },
    {
      id: 'faq-time',
      question: 'What time does the event start?',
      answer:
        'Doors open and the gathering begins at 11:00 AM, continuing into the evening Qawali Night.',
      isVerified: true,
    },
    {
      id: 'faq-register',
      question: 'How can I register?',
      answer:
        'Use the "Register Now" button in the Hero section or at the end of this website to open the official Attendees Registration Form (tally.so/r/2jalWj), or reach out via WhatsApp or phone for assistance.',
      isVerified: true,
      contactPhone: EVENT_DATA.contact.phoneDisplay,
      contactHref: EVENT_DATA.contact.phoneHref,
    },
    {
      id: 'faq-fee',
      question: 'What is the registration fee & how do I pay?',
      answer:
        'Standard registration is PKR 3,800 and Alumni tickets are PKR 3,500. Discounted categories include Early Bird (PKR 3,500), Group (PKR 3,500), and Couple (PKR 3,600). Payments can be sent to Muhammad Sultan Khan via EasyPaisa (03015328063), JS Bank / Zindagi (03015328063), or Meezan Bank (98190116953570), then upload the screenshot on the Tally form.',
      isVerified: true,
    },
    {
      id: 'faq-discount',
      question: 'Are Alumni & discounted passes available?',
      answer:
        'Yes — Alumni tickets are PKR 3,500, Early Bird passes are PKR 3,500, Group passes are PKR 3,500, and Couple passes are PKR 3,600 (compared to PKR 3,800 standard).',
      isVerified: true,
    },
    {
      id: 'faq-who',
      question: 'Can Alumni and students from other departments attend?',
      answer:
        'Yes! Alongside BS SE & AI students, CUST Alumni and friends/students from other departments are warmly invited to attend the 2nd Annual Gathering.',
      isVerified: true,
    },
    {
      id: 'faq-compulsory',
      question: 'Is advance registration compulsory?',
      answer:
        'Yes — prior registration is strictly mandatory. Entry into AVIOR Marquee will not be allowed without a completed registration.',
      isVerified: true,
    },
    {
      id: 'faq-dress',
      question: 'Is there any dress code?',
      answer:
        'There is no strict dress code. You are free to dress cleanly and wear whatever you feel most comfortable in for the gathering and Qawali Night.',
      isVerified: true,
    },
    {
      id: 'faq-parking',
      question: 'Is parking available at AVIOR Marquee?',
      answer:
        'Yes, dedicated on-site parking is available at AVIOR Marquee for registered attendees.',
      isVerified: true,
    },
    {
      id: 'faq-contact',
      question: 'Who can I contact for queries?',
      answer:
        'For any questions, WhatsApp group help, or registration inquiries, contact Affan at +92 317 5691257 or email us at cause.cust@gmail.com.',
      isVerified: true,
      contactPhone: EVENT_DATA.contact.phoneDisplay,
      contactHref: EVENT_DATA.contact.phoneHref,
      contactEmail: EVENT_DATA.contact.email,
      contactEmailHref: EVENT_DATA.contact.emailHref,
    },
  ] as FaqItem[],
} as const;

export const FINAL_CTA_CONTENT = {
  eyebrow: 'Saturday, 19th December 2026 • AVIOR Marquee',
  headline: "DON'T JUST HEAR ABOUT IT. BE THERE.",
  subline:
    'One evening. Your people. Your memories. An experience worth showing up for.',
  primaryButtonLabel: 'REGISTER NOW',
  secondaryButtonLabel: 'Explore Memories',
  backdropImageSrc: '/media/hero-marquee-twilight.jpg',
  backdropImageAlt: 'Twilight marquee lanterns and heritage arches atmosphere',
} as const;

export const FOOTER_CONTENT = {
  closingPhrase: 'MADE FOR THE MOMENTS THAT MATTER.',
  copyright:
    '© 2026 Cause Society — Software Engineering Department, Capital University of Science & Technology (CUST), Islamabad. All rights reserved.',
  emailLabel: EVENT_DATA.contact.email,
  emailHref: EVENT_DATA.contact.emailHref,
  instagramUrl: '' as string,
  quickLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Highlights', href: '#highlights' },
    { label: 'Qawali & Gorilla', href: '#attractions' },
    { label: 'Activities', href: '#activities' },
    { label: 'AVIOR Venue', href: '#venue' },
    { label: 'Leadership', href: '#leadership' },
    { label: 'Memories', href: '#memories' },
    { label: 'Timeline', href: '#timeline' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Passes & Register', href: '#register' },
  ],
} as const;

/* ==========================================================================
   SPECIAL INVITATIONS — DEDICATED ALUMNI PAGE & ROYAL FACULTY INVITATION CARD
   ========================================================================== */
export const ALUMNI_PAGE_CONTENT = {
  badgeLabel: 'Special Alumni Welcome • 2nd Annual Gathering',
  headlineTop: 'ONCE A CUSTIAN,',
  headlineBottom: 'ALWAYS FAMILY.',
  scriptLine: 'Welcome Back to the Gathering',
  heroQuote:
    'Semesters pass, degrees finish, and careers take you far — yet the brotherhood, late-night memories, and warmth built inside CUST never fade.',
  messageTitle: 'A Home Away From Your Old Classrooms',
  messageParagraphs: [
    'You were part of the chapters that built the Software Engineering and AI community at Capital University of Science & Technology. As CAUSE Society hosts its 2nd Annual Gathering × Qawali Evening, this celebration would never feel complete without the seniors and graduates who paved the way.',
    'Step back into an evening designed just for reconnection — catch up with batchmates you have not seen in ages, meet your faculty mentors under warm marquee lights, inspire the current cohorts, and unwind to live Qawali beneath the arches of AVIOR Marquee.',
  ],
  highlights: [
    {
      title: 'Batchmates Reunited',
      detail:
        'An unhurried evening to reconnect with old friends, lab partners, and fellow graduates away from work schedules.',
    },
    {
      title: 'Dedicated Alumni Privilege',
      detail:
        'Official Alumni Pass offered at PKR 3,500 — including full access to daytime activities, dinner, and Qawali Night.',
    },
    {
      title: 'Bridge Between Generations',
      detail:
        'Share real industry stories and warmth with BS SE & AI students alongside Dr. Nadeem Anjum, Syed Awais Haider, and CAUSE hosts.',
    },
    {
      title: 'Twilight Qawali Evening',
      detail:
        'Unforgettable music, Gorilla Special Attraction, lantern corners, and keepsake photographs at AVIOR Marquee.',
    },
  ],
  ticketPrice: 3500,
  ctaLabel: 'Register as Alumni Now',
  closingNote:
    'Your seat at the 2nd Annual Gathering is waiting — reserve your Alumni Pass via the official Tally form and upload your payment screenshot.',
} as const;

export const FACULTY_INVITATION_CONTENT = {
  sealLabel: 'Official Royal Invitation • Respected Faculty',
  salutation: 'With Deepest Respect & Gratitude',
  headline: 'RESPECTED FACULTY MEMBERS',
  scriptTitle: 'You Are Cordially Invited',
  subtitle:
    'Department of Software Engineering & Artificial Intelligence • CUST Islamabad',
  paragraphs: [
    'Before code, projects, or careers, it was your patience, wisdom, and belief in us that shaped every batch walking out of the Department of Software Engineering & AI.',
    'As CAUSE Society & the AI Community gather students and alumni together for our 2nd Annual Gathering × Qawali Evening, it would be our utmost honor to welcome our esteemed teachers and mentors at AVIOR Marquee — not inside a lecture hall, but beneath warm lights as the honored heart of our university family.',
  ],
  quote:
    '"Teachers turn classrooms into lasting legacies. Come celebrate the community you helped build."',
  hosts: [
    'Dr. Nadeem Anjum — Head of Department',
    'Syed Awais Haider — Patron, CAUSE Society',
    'Muhammad Sultan — President, CAUSE Society',
  ],
  footerWish:
    'Your gracious presence will make this 2nd Annual Gathering truly memorable. Please confirm your attendance by registering through our official Tally form prior to arrival.',
} as const;
