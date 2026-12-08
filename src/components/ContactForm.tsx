import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import {
  ENQUIRY_SERVICES,
  PREFERRED_CONTACT_METHODS,
  validateEnquiryPayload,
  type EnquiryFieldErrors,
  type EnquiryInput,
} from '../../shared/enquiryValidation';

interface ContactFormProps {
  initialService?: string;
}

const INITIAL_FORM: EnquiryInput = {
  name: '',
  email: '',
  studioName: '',
  gameName: '',
  steamUrl: '',
  service: '',
  plannedReleaseDate: '',
  projectDetails: '',
  preferredContact: 'Email',
};

export function ContactForm({ initialService = '' }: ContactFormProps) {
  const [form, setForm] = useState<EnquiryInput>(() => ({
    ...INITIAL_FORM,
    service: ENQUIRY_SERVICES.includes(initialService as (typeof ENQUIRY_SERVICES)[number])
      ? initialService
      : '',
  }));

  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<{
    message: string;
    id: string;
    deliveredVia: string[];
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service:
        initialService &&
        ENQUIRY_SERVICES.includes(initialService as (typeof ENQUIRY_SERVICES)[number])
          ? initialService
          : prev.service,
    }));
  }, [initialService]);

  const updateField = <K extends keyof EnquiryInput>(key: K, value: EnquiryInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitError(null);
    setSubmitSuccess(null);

    const validation = validateEnquiryPayload(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors as EnquiryFieldErrors);
        }
        setSubmitError(
          data?.error ||
            'Something went wrong while submitting your enquiry. Please try again or contact RockyByte directly by email or Discord.'
        );
        return;
      }

      setSubmitSuccess({
        message:
          data.message ||
          "Thanks for reaching out to RockyByte! Your enquiry has been received. I'll review your project details and get back to you.",
        id: data.id || '',
        deliveredVia: Array.isArray(data.deliveredVia) ? data.deliveredVia : [],
      });
      setForm(INITIAL_FORM);
    } catch {
      setSubmitError(
        'Something went wrong while submitting your enquiry. Please try again or contact RockyByte directly by email or Discord.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 block w-full rounded-lg border bg-[#10131C] px-3.5 py-2.5 text-sm text-[#F4F7FB] placeholder:text-[#A7B0C0]/60 focus:outline-none focus:ring-2 focus:ring-[#00D4FF]';

  const getFieldClass = (key: keyof EnquiryInput) =>
    `${inputBaseClass} ${
      fieldErrors[key] ? 'border-red-400/80' : 'border-white/12 hover:border-white/25'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-white/[0.08] bg-[#171B26] p-6 sm:p-8"
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-[#F4F7FB]">Project Enquiry Form</h2>
        <p className="mt-1 text-sm text-[#A7B0C0]">
          Fields marked with <span className="text-[#00D4FF]">*</span> are required.
        </p>
      </div>

      {submitSuccess && (
        <div
          role="status"
          aria-live="polite"
          className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <p className="font-medium text-[#F4F7FB]">{submitSuccess.message}</p>
            {submitSuccess.id && (
              <p className="mt-1 font-[JetBrains_Mono] text-xs text-emerald-300/90">
                Reference ID: {submitSuccess.id}
              </p>
            )}
          </div>
        </div>
      )}

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-400/40 bg-red-500/10 p-4 text-sm text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
          <p>{submitError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-[#F4F7FB]">
            Name <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? 'error-name' : undefined}
            className={getFieldClass('name')}
          />
          {fieldErrors.name && (
            <p id="error-name" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-[#F4F7FB]">
            Email Address <span className="text-[#00D4FF]">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@studio.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'error-email' : undefined}
            className={getFieldClass('email')}
          />
          {fieldErrors.email && (
            <p id="error-email" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-studio" className="block text-sm font-medium text-[#F4F7FB]">
            Studio or Developer Name
          </label>
          <input
            id="enquiry-studio"
            name="studioName"
            type="text"
            value={form.studioName}
            onChange={(e) => updateField('studioName', e.target.value)}
            placeholder="e.g. Soft Crunch Games"
            aria-invalid={Boolean(fieldErrors.studioName)}
            className={getFieldClass('studioName')}
          />
          {fieldErrors.studioName && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.studioName}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-game" className="block text-sm font-medium text-[#F4F7FB]">
            Game Name
          </label>
          <input
            id="enquiry-game"
            name="gameName"
            type="text"
            value={form.gameName}
            onChange={(e) => updateField('gameName', e.target.value)}
            placeholder="e.g. Foxy Dumplings"
            aria-invalid={Boolean(fieldErrors.gameName)}
            className={getFieldClass('gameName')}
          />
          {fieldErrors.gameName && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.gameName}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-steam-url" className="block text-sm font-medium text-[#F4F7FB]">
            Steam Game Page URL
          </label>
          <input
            id="enquiry-steam-url"
            name="steamUrl"
            type="url"
            value={form.steamUrl}
            onChange={(e) => updateField('steamUrl', e.target.value)}
            placeholder="https://store.steampowered.com/app/..."
            aria-invalid={Boolean(fieldErrors.steamUrl)}
            aria-describedby={fieldErrors.steamUrl ? 'error-steam-url' : undefined}
            className={getFieldClass('steamUrl')}
          />
          {fieldErrors.steamUrl && (
            <p id="error-steam-url" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.steamUrl}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-service" className="block text-sm font-medium text-[#F4F7FB]">
            Service Required <span className="text-[#00D4FF]">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            required
            value={form.service}
            onChange={(e) => updateField('service', e.target.value)}
            aria-invalid={Boolean(fieldErrors.service)}
            aria-describedby={fieldErrors.service ? 'error-service' : undefined}
            className={getFieldClass('service')}
          >
            <option value="">Select a service</option>
            {ENQUIRY_SERVICES.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p id="error-service" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.service}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-release" className="block text-sm font-medium text-[#F4F7FB]">
            Planned Release Date
          </label>
          <input
            id="enquiry-release"
            name="plannedReleaseDate"
            type="text"
            value={form.plannedReleaseDate}
            onChange={(e) => updateField('plannedReleaseDate', e.target.value)}
            placeholder="e.g. Q3 2027 / Steam Next Fest"
            aria-invalid={Boolean(fieldErrors.plannedReleaseDate)}
            className={getFieldClass('plannedReleaseDate')}
          />
          {fieldErrors.plannedReleaseDate && (
            <p className="mt-1.5 text-xs text-red-400">{fieldErrors.plannedReleaseDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="enquiry-preferred" className="block text-sm font-medium text-[#F4F7FB]">
            Preferred Contact Method
          </label>
          <select
            id="enquiry-preferred"
            name="preferredContact"
            value={form.preferredContact}
            onChange={(e) => updateField('preferredContact', e.target.value)}
            className={getFieldClass('preferredContact')}
          >
            {PREFERRED_CONTACT_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-details" className="block text-sm font-medium text-[#F4F7FB]">
            Project Details <span className="text-[#00D4FF]">*</span>
          </label>
          <textarea
            id="enquiry-details"
            name="projectDetails"
            rows={5}
            required
            value={form.projectDetails}
            onChange={(e) => updateField('projectDetails', e.target.value)}
            placeholder="Tell me about your game, genre, current development stage, and what marketing support would help most..."
            aria-invalid={Boolean(fieldErrors.projectDetails)}
            aria-describedby={fieldErrors.projectDetails ? 'error-details' : undefined}
            className={getFieldClass('projectDetails')}
          />
          {fieldErrors.projectDetails && (
            <p id="error-details" className="mt-1.5 text-xs text-red-400">
              {fieldErrors.projectDetails}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-[#A7B0C0]">
          No payment or wallet details are requested here. Terms are agreed privately.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#00D4FF] px-6 py-2.5 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#33DDFF] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? 'Submitting...' : 'Send Project Enquiry'}</span>
        </button>
      </div>
    </form>
  );
}
