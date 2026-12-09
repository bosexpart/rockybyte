import { Mail, MessageSquare } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../content/siteConfig';

interface ContactPageProps {
  onOpenDiscord: () => void;
}

export function ContactPage({ onOpenDiscord }: ContactPageProps) {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <>
      <SeoHead
        title="Contact & Project Enquiry — RockyByte Indie Game Marketing"
        description="Enquire about Steam store page audits, short-form promotional video, and indie game marketing support via form, email, or Discord."
        canonicalPath="/contact"
      />

      <section className="border-b border-white/[0.08] bg-subtle-grid">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#00D4FF]">Contact &amp; Project Enquiry</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F4F7FB] sm:text-5xl">
              Let&apos;s Grow Your Game
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B0C0] sm:text-lg">
              Tell me about your game, your goals, and the kind of marketing support you&apos;re
              looking for.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Contact Methods */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-lg font-semibold text-[#F4F7FB]">Direct Contact</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B0C0]">
                Prefer a quick chat before sending a full brief? Reach out directly via Discord or
                email.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {SITE_CONFIG.discordUrl ? (
                  <a
                    href={SITE_CONFIG.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-4 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:bg-[#8B5CF6]/25 whitespace-nowrap"
                  >
                    <MessageSquare className="h-4 w-4 text-[#8B5CF6]" />
                    <span>Discord: {SITE_CONFIG.discordHandle}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenDiscord}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-4 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:bg-[#8B5CF6]/25 whitespace-nowrap"
                  >
                    <MessageSquare className="h-4 w-4 text-[#8B5CF6]" />
                    <span>Discord: {SITE_CONFIG.discordHandle}</span>
                  </button>
                )}

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-lg border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-4 py-2.5 text-sm font-medium text-[#00D4FF] transition-colors hover:bg-[#00D4FF]/20 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                {SITE_CONFIG.xUrl && (
                  <a
                    href={SITE_CONFIG.xUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#10131C] px-4 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:border-[#00D4FF]/45 hover:text-[#00D4FF] whitespace-nowrap"
                  >
                    X / Twitter
                  </a>
                )}

                {SITE_CONFIG.facebookUrl && (
                  <a
                    href={SITE_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#10131C] px-4 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:border-[#00D4FF]/45 hover:text-[#00D4FF] whitespace-nowrap"
                  >
                    Facebook
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-base font-semibold text-[#F4F7FB]">What Happens Next</h2>
              <ol className="mt-4 space-y-3 text-sm text-[#A7B0C0]">
                <li>
                  <span className="font-[JetBrains_Mono] text-xs text-[#00D4FF]">01. </span>
                  I review your Steam page, release timeline, and goals.
                </li>
                <li>
                  <span className="font-[JetBrains_Mono] text-xs text-[#00D4FF]">02. </span>
                  We agree on scope, turnaround, and payment via Upwork or agreed crypto.
                </li>
                <li>
                  <span className="font-[JetBrains_Mono] text-xs text-[#00D4FF]">03. </span>
                  Work begins with transparent progress updates and revision rounds.
                </li>
              </ol>
            </div>
          </aside>

          {/* Real Enquiry Submission Form */}
          <div className="lg:col-span-8">
            <ContactForm initialService={initialService} />
          </div>
        </div>
      </section>
    </>
  );
}
