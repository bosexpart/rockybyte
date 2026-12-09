import type { EnquiryService } from '../../shared/enquiryValidation';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  enquiryServiceValue: EnquiryService;
  showOnHome?: boolean;
}

export interface ServicePackage {
  id: string;
  name: string;
  scopeLabel: string;
  subtitle: string;
  deliverables: string[];
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'steam-store-audit',
    number: '01',
    title: 'Steam Store Page Audit',
    shortDescription:
      'In-depth storefront review covering Steam tags, short description, About This Game copy, capsule clarity, and trailer pacing.',
    fullDescription:
      'A structured audit of your live or upcoming Steam store page designed to sharpen genre positioning, improve first-impression clarity, and align your tags and copy with how Steam players browse.',
    deliverables: [
      'Full review of capsule readability, short description, and feature hooks',
      'Tag prioritization report targeting stronger Steam discovery alignment',
      'Screenshot order and gameplay GIF placement recommendations',
      'Written action checklist prioritized by effort and impact',
    ],
    enquiryServiceValue: 'Steam Store Page Audit',
    showOnHome: true,
  },
  {
    id: 'steam-game-marketing',
    number: '02',
    title: 'Steam Game Marketing Strategy',
    shortDescription:
      'Practical pre-launch, demo, and Steam Next Fest roadmaps tailored to solo developers and small indie teams.',
    fullDescription:
      'A tailored milestone-by-milestone promotional plan built around your build stage, genre audience, and upcoming Steam events so marketing efforts stay consistent without burning development hours.',
    deliverables: [
      'Audience & genre positioning brief for your Steam page and outreach',
      'Pre-launch, demo beat, and Steam Next Fest promotional roadmap',
      'Key message hooks and community beat schedule',
      'Launch-week checklist covering store updates and announcements',
    ],
    enquiryServiceValue: 'Steam Game Marketing',
    showOnHome: true,
  },
  {
    id: 'short-form-video',
    number: '03',
    title: 'Short-Form Promotional Video',
    shortDescription:
      'Gameplay highlight clips, release-date announcement edits, and vertical teasers shaped for TikTok, Shorts, and Reels.',
    fullDescription:
      'Crisp, hook-driven video edits built from your gameplay footage, devlog clips, or trailer assets so prospective players immediately understand your core loop within the first three seconds.',
    deliverables: [
      'Hook-first vertical (9:16) or square/landscape gameplay promo edits',
      'Subtitles, callout captions, and Steam call-to-action end cards',
      'Pacing tailored to showcase mechanics, atmosphere, and standout moments',
      'Platform-ready exports for YouTube Shorts, TikTok, Reels, and X',
    ],
    enquiryServiceValue: 'Short-Form Video Production',
    showOnHome: true,
  },
  {
    id: 'social-media-management',
    number: '04',
    title: 'Social Media Management',
    shortDescription:
      'Consistent posting, visual showcase threads, and developer update formatting across X, Bluesky, TikTok, and YouTube.',
    fullDescription:
      'Hands-on social channel support that turns your work-in-progress milestones, art updates, and gameplay loops into regular, engaging posts that help players follow your game’s journey.',
    deliverables: [
      'Channel bio, pinned post, and Steam link funnel optimization',
      'Weekly gameplay clip and screenshot showcase posts with tailored copy',
      'Hashtag and indie community showcase rhythm alignment',
      'Consistent brand voice matching your game’s tone and genre',
    ],
    enquiryServiceValue: 'Social Media Management',
    showOnHome: true,
  },
  {
    id: 'content-planning',
    number: '05',
    title: 'Content & Launch Calendar Planning',
    shortDescription:
      'Structured content pillars and weekly posting schedules covering devlogs, demo reveals, and launch countdown beats.',
    fullDescription:
      'An actionable content calendar system designed around your production schedule so you always know what clips to capture, what posts to publish, and when to ramp up before Steam milestones.',
    deliverables: [
      'Custom 4- to 8-week content calendar mapped to development milestones',
      'Reusable post formats covering mechanics, lore, art, and community prompts',
      'Gameplay capture shot list for efficient batch recording',
      'Pre-written Steam News & community announcement templates',
    ],
    enquiryServiceValue: 'Content Planning',
    showOnHome: true,
  },
  {
    id: 'wishlist-campaign-support',
    number: '06',
    title: 'Wishlist & Next Fest Prep',
    shortDescription:
      'Coordinated demo announcements, store refresh beats, and promotional assets focused on driving Steam wishlist momentum.',
    fullDescription:
      'Focused preparation for major Steam visibility moments—combining store presentation tuning, demo announcement assets, and consistent social follow-through.',
    deliverables: [
      'Pre-Next Fest Steam page & demo readiness review',
      'Demo launch and livestream announcement asset pack',
      'Coordinated countdown posts linking directly to your Steam CTA',
      'Post-event follow-up announcement structure',
    ],
    enquiryServiceValue: 'Wishlist Campaign Support',
    showOnHome: true,
  },
  {
    id: 'community-growth',
    number: '07',
    title: 'Community Growth Support',
    shortDescription:
      'Discord channel structure, playtester onboarding prompts, and community engagement rhythms that keep players active.',
    fullDescription:
      'Practical setup and ongoing engagement ideas for indie game Discord servers and Steam Community Hubs so early supporters stay connected through development and playtesting.',
    deliverables: [
      'Clean Discord channel structure and onboarding welcome flow',
      'Playtest feedback prompts and community update templates',
      'Recurring engagement topics tailored to your game’s community',
      'Steam Community Hub announcement cadence recommendations',
    ],
    enquiryServiceValue: 'Community Growth',
    showOnHome: false,
  },
  {
    id: 'email-marketing',
    number: '08',
    title: 'Email Campaign & Newsletter Support',
    shortDescription:
      'Clear player newsletters, demo invitations, and launch-day email announcements structured to keep subscribers engaged.',
    fullDescription:
      'Thoughtful, readable newsletter campaigns for studios building a direct mailing list—covering milestone updates, playtest invites, Steam Next Fest reminders, and launch announcements.',
    deliverables: [
      'Newsletter structure and visual hierarchy recommendations',
      'Subject line options and concise, player-friendly campaign copy',
      'Demo invite, Next Fest reminder, and launch announcement drafts',
      'Clear Steam store and Discord call-to-action placement',
    ],
    enquiryServiceValue: 'Email Marketing',
    showOnHome: false,
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'starter-scope',
    name: 'Starter Scope',
    scopeLabel: 'Focused Storefront Foundation',
    subtitle:
      'Ideal for developers launching a new Steam page or wanting sharp storefront and positioning clarity before pushing traffic.',
    deliverables: [
      'Full Steam Store Page Audit & written action checklist',
      'Tag prioritization and short description rewrite options',
      'Screenshot order & About This Game structure recommendations',
      'One focused promotional content direction brief',
    ],
  },
  {
    id: 'growth-scope',
    name: 'Growth Scope',
    scopeLabel: 'Ongoing Content & Visibility',
    subtitle:
      'Built for indie teams preparing for a demo drop, Steam Next Fest, or steady pre-launch player awareness.',
    featured: true,
    deliverables: [
      'Complete Steam Store Page Audit & positioning refinements',
      'Custom 4-week promotional content & launch calendar',
      'Short-form promotional gameplay video edits',
      'Social media copy & Steam announcement drafts',
      'Email newsletter template for demo or milestone updates',
    ],
  },
  {
    id: 'launch-scope',
    name: 'Launch Scope',
    scopeLabel: 'Full Pre-Launch & Release Prep',
    subtitle:
      'Comprehensive marketing collaboration guiding your storefront, video assets, community channels, and launch announcements.',
    deliverables: [
      'Pre-launch and launch-week marketing roadmap',
      'Steam store page optimization & Next Fest readiness review',
      'Batch of short-form teaser & announcement video edits',
      'Coordinated social, Discord, and email launch campaign copy',
      'Dedicated revision rounds and milestone check-ins',
    ],
  },
];

export const MARKETING_PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Share Your Game',
    description:
      'Send your Steam store link, current build stage, and upcoming milestones through the enquiry form, Discord, or email.',
  },
  {
    step: '02',
    title: 'Review & Scope',
    description:
      'I review your store page and goals, then propose clear deliverables, timeline, and terms before any work begins.',
  },
  {
    step: '03',
    title: 'Create & Refine',
    description:
      'Audits, promotional videos, and campaign copy are delivered in transparent stages with room for your direct feedback.',
  },
  {
    step: '04',
    title: 'Launch Ready',
    description:
      'You walk away with polished, Steam-focused marketing assets ready to share with players across channels.',
  },
];
