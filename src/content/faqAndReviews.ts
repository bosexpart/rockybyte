export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClientTestimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'alex-morgan',
    name: 'Alex Morgan',
    role: 'Indie Game Developer',
    rating: 5,
    quote:
      'Working with RockyByte was a great experience. The social media content and promotional videos helped us present our game professionally and build more awareness around our project. Communication was smooth, creative ideas were excellent, and delivery was reliable. Highly recommended!',
  },
  {
    id: 'daniel-carter',
    name: 'Daniel Carter',
    role: 'Game Studio Founder',
    rating: 5,
    quote:
      'Excellent work from RockyByte The video editing and content creation captured the style of our game perfectly. The marketing ideas and email campaign support also helped us organize our promotional efforts. Definitely a pleasure to work with!',
  },
  {
    id: 'chris-bennett',
    name: 'Chris Bennett',
    role: 'Independent Game Developer',
    rating: 5,
    quote:
      'RockyByte is very professional, creative, and easy to work with. From social media management to email marketing and video editing, everything was handled with care and attention to detail. I appreciate the effort put into helping our indie game reach its target audience. Would gladly work together again!',
  },
];

export const VERIFIED_UPWORK_REVIEW = {
  platform: 'Upwork',
  rating: '5.0',
  clientEndorsements: [
    'Professionalism',
    'Clear Communication',
    'Creative Content',
    'Reliable Delivery',
  ],
  engagementCategory: 'Indie Game Marketing, Video Editing & Promotional Support',
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-platforms-do-you-focus-on',
    question: 'Do you focus mainly on Steam indie games?',
    answer:
      'Yes. Steam is my primary focus—covering store page audits, tag alignment, Steam Next Fest preparation, demo announcements, short-form gameplay videos, social promotion, and email campaigns tailored for PC indie developers.',
  },
  {
    id: 'when-should-we-start-marketing',
    question: 'How early before launch should we start marketing our Steam game?',
    answer:
      'Ideally as soon as your Steam Coming Soon page is live or 2–6 months before a major demo beat or launch. Even if your launch is closer, a focused Steam Store Page Audit and short-form content push can quickly tighten how players perceive your game.',
  },
  {
    id: 'what-is-in-a-steam-audit',
    question: 'What does a Steam Store Page Audit include?',
    answer:
      'I review your capsule readability, short description hook, tag selection and ordering, screenshot sequence, trailer pacing, and About This Game layout—then deliver a structured written breakdown with prioritized improvements you can apply right away.',
  },
  {
    id: 'do-you-guarantee-wishlists-or-sales',
    question: 'Can you guarantee a specific number of wishlists or sales?',
    answer:
      'No ethical marketing freelancer can guarantee exact wishlist counts or sales figures, because conversion depends on the game itself, genre demand, timing, and Steam algorithms. What I do guarantee is thorough strategy, sharp creative execution, and clear communication focused on putting your game in front of the right players.',
  },
  {
    id: 'what-footage-do-you-need-for-videos',
    question: 'What do you need from us to create short-form promotional videos?',
    answer:
      'Raw gameplay recordings, trailer clips, key art, or a playable demo build if available. If you are short on footage, I can provide a simple gameplay capture shot list so you know exactly which moments to record.',
  },
  {
    id: 'can-we-start-with-one-service',
    question: 'Can we book a single service instead of a full launch package?',
    answer:
      'Yes. Many developers start with a standalone Steam Store Page Audit or a focused batch of short-form videos before deciding on ongoing content or launch support.',
  },
  {
    id: 'how-do-custom-scopes-work',
    question: 'How do project scopes and quotes work?',
    answer:
      'Every indie game has different goals, assets, and timelines. Once you share your Steam page and what you need through the enquiry form, Discord, or email, I review your project and send a tailored deliverable list, timeline, and custom quote.',
  },
  {
    id: 'how-are-payments-handled',
    question: 'How are payments arranged?',
    answer:
      'Payments are arranged privately once we confirm scope and deliverables—either through Upwork or an agreed cryptocurrency payment method. No payment credentials or wallet addresses are ever requested on this website.',
  },
  {
    id: 'are-revisions-included',
    question: 'Are revisions included in deliverables?',
    answer:
      'Yes. Audits, video edits, and promotional copy are shared in draft stages with agreed revision rounds so the final deliverables match your game’s tone and vision.',
  },
  {
    id: 'what-timezones-do-you-work-with',
    question: 'Do you work with international indie studios across different time zones?',
    answer:
      'Yes. I collaborate remotely with solo developers and small indie studios across the US, UK, Canada, Europe, and worldwide via asynchronous updates, Discord, and email.',
  },
  {
    id: 'next-fest-help',
    question: 'Can you help prepare for Steam Next Fest?',
    answer:
      'Yes. I help studios review demo storefront readiness, organize countdown content calendars, produce short-form demo teasers, and write clear Steam News and email announcements around festival week.',
  },
  {
    id: 'do-you-need-store-login',
    question: 'Do you need access to our Steamworks account?',
    answer:
      'Not at all. For audits and recommendations, I send you a clear written report and copy options that your team applies directly inside Steamworks.',
  },
  {
    id: 'how-fast-do-you-reply',
    question: 'How quickly do you respond to new enquiries?',
    answer:
      'I review incoming project enquiries carefully and respond promptly via your preferred contact method (email or Discord) with next steps and questions if needed.',
  },
  {
    id: 'how-do-we-get-started',
    question: 'What should I include when reaching out?',
    answer:
      'Share your game name, Steam page link (if live), planned release or demo window, and which services you are interested in. Even a quick summary on the contact form is plenty to start.',
  },
];
