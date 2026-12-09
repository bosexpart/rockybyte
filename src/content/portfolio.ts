export type PortfolioCategory =
  | 'All'
  | 'Steam Store Audit'
  | 'Video & Promo'
  | 'Positioning & Messaging';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Steam Store Audit',
  'Video & Promo',
  'Positioning & Messaging',
];

export interface AuditTagRow {
  tag: string;
  whyItMatters: string;
  priority: 'Critical' | 'High' | 'Recommended';
}

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  categories: PortfolioCategory[];
  client: string;
  preparedBy: string;
  summary: string;
  scope: string[];
  workTypeLabel: string;
  overview: string;
  clientIntro: string;
  challenge: string;
  role: string;
  process: string[];
  findings: string[];
  auditTagTable?: AuditTagRow[];
  recommendations: string[];
  intendedBenefits: string[];
  ctaLabel: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'foxy-dumplings-steam-audit',
    title: 'Foxy Dumplings — Steam Store Page Audit & Positioning Review',
    category: 'Steam Store Audit',
    categories: ['Steam Store Audit', 'Positioning & Messaging'],
    client: 'Soft Crunch Games',
    preparedBy: 'RockyByte',
    summary:
      'A comprehensive Steam storefront audit for cozy dumpling-shop management game Foxy Dumplings—evaluating tag alignment, short description punch, visual hierarchy, and player conversion hooks.',
    scope: [
      'Steam Tags Audit',
      'Copy & Hook Critique',
      'Capsule & Screenshot Review',
      'Conversion Checklist',
    ],
    workTypeLabel: 'Full Steam Store Page Audit',
    overview:
      'Foxy Dumplings combines charming hand-drawn culinary visuals with cozy shop management and storytelling. RockyByte prepared an end-to-end Steam Store Page Audit analyzing how prospective cozy-game fans discover, scan, and evaluate the storefront.',
    clientIntro:
      'Soft Crunch Games is an independent studio crafting Foxy Dumplings, a warm, stylized cooking and restaurant management adventure centered around making dumplings and connecting with guests.',
    challenge:
      'On Steam, cozy cooking and management titles compete heavily for attention within the first five seconds of a store visit. Without tightly prioritized discovery tags, crisp short-description framing, and fast gameplay-loop clarity in the screenshot carousel, interested players can bounce before reaching the About This Game section.',
    role:
      'RockyByte conducted a thorough storefront evaluation from a target-player and Steam-discovery perspective—auditing tags, headline copy, About This Game formatting, visual pacing, and wishlist callouts.',
    process: [
      'Reviewed storefront above-the-fold layout: capsule readability, short description, and release state clarity.',
      'Audited current Steam user tags against top-performing cozy cooking and management comparables.',
      'Evaluated screenshot sequencing and the balance between narrative charm and active cooking mechanics.',
      'Analyzed About This Game scannability, feature headings, and embedded GIF opportunities.',
    ],
    findings: [
      'Above-the-fold short description could foreground the core gameplay verb ("craft, customize, and serve dumplings") earlier in the first line.',
      'Tag order plays a decisive role in Steam’s More Like This carousels—genre-defining tags like Cozy, Cooking, and Management benefit from top-five weighting.',
      'Screenshots showing active kitchen stations, plating variety, and customer interactions perform stronger early in the carousel than static menu views.',
      'Breaking the About This Game section into visual subheadings with looping gameplay GIFs strengthens scroll retention.',
    ],
    auditTagTable: [
      {
        tag: 'Cozy',
        whyItMatters:
          'Connects directly with Steam’s high-engagement cozy-game community and seasonal curated hubs.',
        priority: 'Critical',
      },
      {
        tag: 'Cooking',
        whyItMatters:
          'Captures genre-specific intent from players browsing culinary simulation and kitchen management games.',
        priority: 'Critical',
      },
      {
        tag: 'Management',
        whyItMatters:
          'Communicates progression, shop routines, and depth beyond casual mini-games.',
        priority: 'High',
      },
      {
        tag: 'Cute / Stylized',
        whyItMatters:
          'Reinforces the warm visual identity visible in the capsule and character artwork.',
        priority: 'High',
      },
      {
        tag: 'Story Rich',
        whyItMatters:
          'Signals character-driven charm and narrative progression alongside day-to-day shop gameplay.',
        priority: 'Recommended',
      },
    ],
    recommendations: [
      'Lead the short description with the player fantasy: running a welcoming dumpling shop, customizing recipes, and serving memorable guests.',
      'Reorder the first four screenshots so players see active dumpling prep, plating, shop decoration, and cozy dialogue in sequence.',
      'Add concise visual section headers and 3-second looping gameplay GIFs inside About This Game.',
      'Pair the primary call-to-action with a clear demo or release-date reminder banner ahead of seasonal Steam events.',
    ],
    intendedBenefits: [
      'Stronger alignment with Steam discovery queues for cozy and cooking genres',
      'Faster player comprehension of core gameplay within the first 5 seconds',
      'More scannable About This Game copy built for wishlist conversion',
      'Clear, prioritized action checklist the studio can apply immediately',
    ],
    ctaLabel: 'Request a Steam Store Audit',
  },
  {
    slug: 'foxy-dumplings-release-announcement',
    title: 'Foxy Dumplings — Release Date Announcement Promotional Direction',
    category: 'Video & Promo',
    categories: ['Video & Promo', 'Positioning & Messaging'],
    client: 'Soft Crunch Games',
    preparedBy: 'RockyByte',
    summary:
      'Promotional framing, hook pacing, and cross-platform rollout plan designed around Foxy Dumplings’ Release Date Announcement video and social reveal beats.',
    scope: [
      'Announcement Hook Framing',
      'Short-Form Cutdowns',
      'Social Reveal Copy',
      'Steam CTA Alignment',
    ],
    workTypeLabel: 'Launch Announcement & Video Direction',
    overview:
      'When an indie game reveals its release date, every visual frame and social caption needs to turn excitement into Steam store clicks and wishlist adds. This case study covers promotional structuring around Foxy Dumplings’ release date reveal.',
    clientIntro:
      'Soft Crunch Games prepared a release date announcement video pairing studio personality with colorful dumpling artwork and cozy gameplay moments.',
    challenge:
      'Announcement videos often lose mobile viewers when key gameplay frames or the release date hook arrive too late, or when social posts forget to connect the reveal directly to a Steam wishlist prompt.',
    role:
      'RockyByte structured the promotional messaging angle, short-form teaser cutdown plan, and multi-channel reveal captions.',
    process: [
      'Identified the strongest 3-second visual hooks showcasing finished dumpling illustrations and cozy UI.',
      'Outlined vertical cutdowns optimized for TikTok, YouTube Shorts, and Reels.',
      'Drafted concise announcement captions tailored for X, Bluesky, and Steam Community updates.',
      'Synchronized reveal messaging with direct Steam Store call-to-action links.',
    ],
    findings: [
      'Opening vertical clips directly on vibrant plating art or developer reveal energy reduces early swipe-away.',
      'Pairing the release window clearly in both on-screen text and caption opening lines improves immediate recall.',
      'Linking directly to Steam in the first reply or pinned comment keeps main video posts uncluttered.',
    ],
    recommendations: [
      'Publish a dedicated 15–25 second vertical cutdown alongside the full YouTube announcement video.',
      'Feature the release date visually in the final 3-second Steam end card.',
      'Follow up 48 hours later with a gameplay-focused clip highlighting a specific kitchen mechanic.',
    ],
    intendedBenefits: [
      'Consistent cross-platform messaging for release date visibility',
      'Mobile-friendly short-form video hooks derived from main reveal assets',
      'Clearer player path from social views to the Steam store page',
    ],
    ctaLabel: 'Discuss Video & Launch Support',
  },
  {
    slug: 'steam-next-fest-launch-positioning',
    title: 'Indie Steam Next Fest & Pre-Launch Messaging Blueprint',
    category: 'Positioning & Messaging',
    categories: ['Positioning & Messaging', 'Steam Store Audit'],
    client: 'Indie Steam Showcase Framework',
    preparedBy: 'RockyByte',
    summary:
      'A structured pre-launch messaging, email newsletter, and content calendar blueprint tailored for indie Steam teams preparing a playable demo.',
    scope: [
      'Demo Positioning',
      'Content Calendar',
      'Email Campaign Flow',
      'Steam Event Readiness',
    ],
    workTypeLabel: 'Pre-Launch & Next Fest Framework',
    overview:
      'Steam Next Fest rewards studios that arrive with clear genre messaging, an approachable demo loop, and consistent external promotion. RockyByte developed a repeatable pre-launch blueprint adaptable across indie genres.',
    clientIntro:
      'Built from hands-on campaign support for independent Steam developers balancing coding sprints with pre-demo promotion.',
    challenge:
      'Many solo developers announce their demo on day one of Next Fest with little warm-up—leaving no time for store refinements, short-form clip testing, or newsletter reminders.',
    role:
      'Designed the four-week countdown framework uniting storefront checks, gameplay clip topics, Discord updates, and email outreach.',
    process: [
      'Mapped a 4-week countdown schedule starting with Steam page & capsule clarity checks.',
      'Defined four repeatable short-form clip pillars from one afternoon of gameplay capture.',
      'Structured pre-demo, live-demo, and final-weekend newsletter copy templates.',
      'Aligned Steam News posts with Discord community announcements.',
    ],
    findings: [
      'Batch-capturing 10–15 short gameplay moments two weeks before Next Fest eliminates last-minute marketing scramble.',
      'Testing 2–3 descriptive hooks on social posts reveals which framing resonates strongest before updating Steam copy.',
      'Clear "Try the Free Demo" banners inside About This Game improve conversion during festival traffic.',
    ],
    recommendations: [
      'Finalize Steam page copy, tags, and demo button visibility at least 14 days prior to festival start.',
      'Schedule three short-form gameplay clips per week focusing on distinct mechanics or player surprises.',
      'Send a concise demo launch email linking directly to the Steam store page.',
    ],
    intendedBenefits: [
      'Predictable weekly promotion workflow that protects development focus',
      'Unified messaging across Steam, social clips, Discord, and email',
      'Prepared storefront assets ready before festival traffic arrives',
    ],
    ctaLabel: 'Plan Your Next Fest Roadmap',
  },
];
