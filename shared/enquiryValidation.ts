export const ENQUIRY_SERVICES = [
  'Steam Store Page Audit',
  'Steam Game Marketing',
  'Social Media Management',
  'Short-Form Video Production',
  'Content Planning',
  'Community Growth',
  'Wishlist Campaign Support',
  'Email Marketing',
  'Custom Project',
] as const;

export const PREFERRED_CONTACT_METHODS = [
  'Email',
  'Discord',
  'Either',
] as const;

export type EnquiryService = (typeof ENQUIRY_SERVICES)[number];
export type PreferredContact = (typeof PREFERRED_CONTACT_METHODS)[number];

export interface EnquiryInput {
  name: string;
  email: string;
  studioName?: string;
  gameName?: string;
  steamUrl?: string;
  service: string;
  plannedReleaseDate?: string;
  projectDetails: string;
  preferredContact: string;
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateEnquiryPayload(raw: unknown): {
  valid: boolean;
  errors: EnquiryFieldErrors;
  sanitized?: {
    name: string;
    email: string;
    studioName: string;
    gameName: string;
    steamUrl: string;
    service: EnquiryService;
    plannedReleaseDate: string;
    projectDetails: string;
    preferredContact: PreferredContact;
  };
} {
  if (!raw || typeof raw !== 'object') {
    return {
      valid: false,
      errors: { projectDetails: 'Invalid request payload.' },
    };
  }

  const input = raw as Record<string, unknown>;
  const str = (key: string) =>
    typeof input[key] === 'string' ? input[key].trim() : '';

  const name = str('name');
  const email = str('email');
  const studioName = str('studioName');
  const gameName = str('gameName');
  const steamUrl = str('steamUrl');
  const service = str('service');
  const plannedReleaseDate = str('plannedReleaseDate');
  const projectDetails = str('projectDetails');
  const preferredContact = str('preferredContact') || 'Email';

  const errors: EnquiryFieldErrors = {};

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2 || name.length > 120) {
    errors.name = 'Name must be between 2 and 120 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (studioName.length > 120) {
    errors.studioName = 'Studio or developer name must be under 120 characters.';
  }

  if (gameName.length > 120) {
    errors.gameName = 'Game name must be under 120 characters.';
  }

  if (steamUrl) {
    if (steamUrl.length > 500 || !isValidHttpUrl(steamUrl)) {
      errors.steamUrl =
        'Please enter a valid Steam URL starting with https:// or http://.';
    }
  }

  if (!service) {
    errors.service = 'Please select the service you need.';
  } else if (!ENQUIRY_SERVICES.includes(service as EnquiryService)) {
    errors.service = 'Please select a valid service option.';
  }

  if (plannedReleaseDate.length > 60) {
    errors.plannedReleaseDate = 'Planned release date must be under 60 characters.';
  }

  if (!projectDetails) {
    errors.projectDetails = 'Please tell RockyByte a little about your game and goals.';
  } else if (projectDetails.length < 10) {
    errors.projectDetails = 'Please share at least 10 characters of project details.';
  } else if (projectDetails.length > 4000) {
    errors.projectDetails = 'Project details must be under 4,000 characters.';
  }

  if (!PREFERRED_CONTACT_METHODS.includes(preferredContact as PreferredContact)) {
    errors.preferredContact = 'Please choose a valid preferred contact method.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: {
      name,
      email,
      studioName,
      gameName,
      steamUrl,
      service: service as EnquiryService,
      plannedReleaseDate,
      projectDetails,
      preferredContact: preferredContact as PreferredContact,
    },
  };
}
