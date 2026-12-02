/**
 * Single source of truth for every piece of content on the page.
 * Content follows the supplied A Rahim portfolio design.
 */

const EMAIL = "rahimajees1997@gmail.com";
const EMAIL_SUBJECT = "Portfolio enquiry";

export const profile = {
  name: "A Rahim",
  role: "Digital Marketing Specialist",
  intro:
    "SEO, organic visibility, creative communication and product marketing for technology-focused businesses.",
  heroNote: { highlight: "2 years", rest: "in digital marketing · 5+ years prior professional experience" },
  email: EMAIL,
  /**
   * Opens Gmail's compose window directly (To and Subject pre-filled) instead of the OS `mailto:` prompt,
   * which does nothing when no desktop mail app is set up. Use with target="_blank".
   */
  emailComposeHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(EMAIL_SUBJECT)}`,
  phone: "+91 63796 31258",
  phoneHref: "tel:+916379631258",
  location: "Madurai, India",
  linkedin: "https://linkedin.com/in/rahim-a-860504274/",
  linkedinLabel: "linkedin.com/in/rahim-a-860504274",
  resumeUrl: "/A_Rahim_Resume.pdf",
  resumeFileName: "A_Rahim_Resume.pdf",
  /** Transparent cutout in /public. Clear it ("") to fall back to the silhouette placeholder. */
  photo: "/rahim.webp",
  photoSize: { width: 388, height: 522 },
} as const;

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "social", label: "Social Work" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navLinks)[number]["id"];

/* ------------------------------------------------------------------ About */

export type IconName = "blockchain" | "fintech" | "apps" | "cloud";

export const about = {
  eyebrow: "About me",
  headline: ["Research-led.", "Results-minded."],
  paragraphs: [
    "I'm Rahim, a Digital Marketing Specialist with 2 years of experience in SEO, content marketing, social media marketing, and product marketing across Blockchain & Crypto, Fintech, SaaS, and On-Demand App industries.",
    "I manage SEO and digital marketing activities for Craitrix Technologies and Cryptiecraft, focusing on organic visibility, content strategy, technical SEO, and performance analysis. I also work on product marketing for HRMS and marketing tools, along with social media marketing, personal branding, and LinkedIn lead generation.",
    "My previous 5 years in Background Verification strengthened my research, analytical, and quality management skills."
  ],
  industries: [
    { label: "Blockchain & Crypto", icon: "blockchain" },
    { label: "Fintech", icon: "fintech" },
    { label: "On-Demand Apps", icon: "apps" },
    { label: "SaaS", icon: "cloud" },
  ] satisfies { label: string; icon: IconName }[],
} as const;

/* -------------------------------------------------------------- Expertise */

export interface EvidenceShot {
  brand: string;
  /** Position shown in the search-result screenshot. */
  position: number;
  /** The ranking page's title as it appears in the screenshot (used for the image description). */
  title: string;
  /** Screenshot in /public/seo. When empty, a clearly labelled placeholder tile is shown. */
  image?: string;
  width?: number;
  height?: number;
}

export const expertise = {
  eyebrow: "Expertise & project work",
  title: "Search. Product. Growth.",
  subtitle:
    "One focused view of my SEO work for two company brands, alongside ongoing product marketing for HRMS and a marketing tool.",
  seo: {
    eyebrow: "SEO · Craitrix Technologies & Cryptiecraft",
    title: "Search visibility with a clear process.",
    text: "Hands-on SEO responsibilities across company websites: research, optimization, link evaluation, crawl and indexing checks, plus Google Search Console reporting.",
    areas: [
      { title: "On-page", text: "Keywords, search intent, metadata, page content and internal links." },
      { title: "Off-page", text: "Backlink research, relevance checks and content promotion." },
      { title: "Technical", text: "Indexing, crawling, structured data and site health checks." },
    ],
    tools: ["GSC", "GA4", "Semrush", "Ahrefs"],
  },
  product: {
    eyebrow: "Product marketing · Current work",
    title: "Making products easier to understand.",
    text: "Currently supporting product marketing for HRMS and a marketing/SEO tool with feature research, competitor review, benefit-focused messaging and content planning.",
    concepts: [
      { label: "HRMS · SaaS", kind: "hrms" },
      { label: "Marketing Tool", kind: "marketing" },
    ] as { label: string; kind: "hrms" | "marketing" }[],
    chips: ["Feature research", "Competitor review", "Product content"],
    note: "Interface visuals are concepts, not screenshots of private systems.",
  },
  evidence: {
    title: ["SEO", "evidence."],
    text: "Four Google result screenshots for Craitrix and Cryptiecraft. Select any image to enlarge it.",
    footnote:
      "Search result positions are historical snapshots shared by the portfolio owner. They are not independent verification of current rankings; query and capture date are not shown in these screenshots.",
    shots: [
      {
        brand: "Cryptiecraft",
        position: 1,
        title: "Crypto Prediction Market Platform Development Company",
        image: "/seo/cryptiecraft-prediction-market-position-1.png",
        width: 958,
        height: 306,
      },
      {
        brand: "Craitrix",
        position: 3,
        title: "P2P Crypto Exchange Development Company",
        image: "/seo/craitrix-p2p-exchange-position-3.png",
        width: 910,
        height: 219,
      },
      {
        brand: "Cryptiecraft",
        position: 7,
        title: "RWA Tokenization Platform Development Company",
        image: "/seo/cryptiecraft-rwa-tokenization-position-7.png",
        width: 937,
        height: 261,
      },
      {
        brand: "Craitrix",
        position: 7,
        title: "Crypto Exchange Development Process: The Launch Guide",
        image: "/seo/craitrix-exchange-process-position-7.png",
        width: 907,
        height: 219,
      },
    ] satisfies EvidenceShot[],
  },
} as const;

/* ------------------------------------------------------------ Social work */

export interface SocialPost {
  title: string;
  text: string;
  /** Headline printed on the creative (also drawn on the placeholder tile when there is no image). */
  creative: string;
  /** Description of the creative for screen readers. */
  alt: string;
  /** Index into the thumbnail colour palette (placeholder only). */
  tone: number;
  /** Link to the original LinkedIn post. */
  href: string;
  /** LinkedIn activity id, used for the embedded post preview. */
  activityId: string;
  /** Square creative in /public/posts. When empty, a branded placeholder tile is drawn. */
  image?: string;
}

export const social = {
  eyebrow: "Social media & personal branding",
  title: "Content that connects.",
  subtitle:
    "Company social content and my own LinkedIn activity in one place — with the original posts one click away.",
  tab: "Cryptiecraft / Company profile",
  posts: [
    {
      title: "Content planning & campaign copy",
      text: "Organic LinkedIn content for a technology brand.",
      creative: "6 Crypto & Web3 Platform Development Ideas 2027",
      alt: "Cryptiecraft creative titled “6 Crypto & Web3 Platform Development Ideas 2027”, set against a retro sunset city skyline with a car and palm trees.",
      tone: 0,
      href: "https://www.linkedin.com/posts/cryptie-craft_crypto-web3-platform-development-activity-7531982892546019328-BMv0",
      activityId: "7531982892546019328",
      image: "/posts/web3-platform-ideas.webp",
    },
    {
      title: "Social media creative direction",
      text: "Content presentation and post messaging for company audiences.",
      creative: "Your Crypto World, Connected.",
      alt: "Creative reading “Your Crypto World, Connected.”, showing a red spider-patterned hand shooting a streak of electric light across a deep red background.",
      tone: 1,
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7517098252316364800",
      activityId: "7517098252316364800",
      image: "/posts/crypto-world-connected.webp",
    },
    {
      title: "Organic brand communication",
      text: "Captions, content themes and publishing support.",
      creative: "The Market Is Awake. Even When You're Not",
      alt: "Cryptiecraft creative titled “The Market Is Awake. Even When You're Not”, showing a cat in headphones with a drink and a small robot studying trading charts.",
      tone: 2,
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7516400136453881856",
      activityId: "7516400136453881856",
      image: "/posts/market-is-awake.webp",
    },
  ] satisfies SocialPost[],
  note: "The visuals shown are company creative samples. LinkedIn does not expose the exact image for each of the three linked posts, so use the “Open exact post” links to see the original activity.",
  branding: {
    eyebrow: "Personal branding / Lead generation",
    value: "≈10",
    unit: "leads / month",
    text: "With the help of personal branding, I have generated around 10 leads per month through my own LinkedIn profile.",
    disclaimer: "Self-reported lead volume · not independently audited",
    title: ["My profile.", "My network."],
    intro:
      "Personal LinkedIn content and conversations have supported inbound interest and business inquiries.",
    workLabel: "View personal branding work",
    workHref: "https://lnkd.in/p/geTxf4n9",
    connectLabel: "Connect on LinkedIn",
  },
} as const;

/* ---------------------------------------------------------------- Journey */

export interface Job {
  title: string;
  company: string;
  period: string;
  location: string;
  text: string;
}

export const journey = {
  eyebrow: "Career journey",
  title: "Work Experience.",
  subtitle:
    "Two years in digital marketing, built on a previous career in verification, research and quality assurance.",
  jobs: [
    {
      title: "Digital Marketing Specialist",
      company: "Craitrix Technologies",
      period: "Mar 2025 — Present",
      location: "Madurai",
      text: "SEO, content and social media activity for Craitrix and Cryptiecraft; current product marketing support.",
    },
    {
      title: "Senior Executive",
      company: "A-Check Global Solutions",
      period: "Jun 2023 — Mar 2025",
      location: "Chennai",
      text: "Employment verification, documentation accuracy, case reviews and service quality.",
    },
    {
      title: "Senior Executive",
      company: "Hexaware Technologies",
      period: "Apr 2021 — May 2023",
      location: "Chennai",
      text: "Quality audits, root-cause investigations, reporting and team calibration.",
    },
    {
      title: "Service Delivery Executive",
      company: "Neeyamo Enterprises",
      period: "Aug 2019 — Mar 2021",
      location: "Madurai",
      text: "Documentation, process guidance and service coordination.",
    },
  ] satisfies Job[],
  credentials: [
    { label: "Education", value: "B.E. Mechanical Engineering · Sethu Institute of Technology · 2019" },
    { label: "Certification", value: "UI/UX Designer · GUVI · Feb–Jul 2024" },
  ],
} as const;

/* ---------------------------------------------------------------- Contact */

export const contact = {
  eyebrow: "Get in touch",
  title: "Have an opportunity?",
  subtitle:
    "I'm open to discussing opportunities in digital marketing, SEO and marketing communication. Reach out directly or send a note.",
} as const;
