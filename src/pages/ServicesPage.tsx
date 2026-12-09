import { ArrowRight, Info, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/CtaBand';
import { PricingCard } from '../components/PricingCard';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard } from '../components/ServiceCard';
import { SERVICE_PACKAGES, SERVICES } from '../content/services';

export function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Steam Game Marketing Services — RockyByte"
        description="Explore RockyByte's Steam game marketing services, store page audits, short-form video production, and tailored collaboration scopes."
        canonicalPath="/services"
      />

      <section className="border-b border-white/[0.08] bg-subtle-grid">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#00D4FF]">Services &amp; Scopes</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F4F7FB] sm:text-5xl">
              Steam Game Marketing Services Built Around Your Launch Goals
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B0C0] sm:text-lg">
              Whether you need a focused Steam Store Page Audit, short-form gameplay videos, or
              structured launch campaign planning, every service is tailored to your game’s scope.
            </p>
          </div>
        </div>
      </section>

      {/* All 8 Services */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#F4F7FB] sm:text-3xl">
            Eight specialized indie game marketing services
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A7B0C0]">
            Choose a standalone deliverable or combine services into a pre-launch or Next Fest
            roadmap.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} showDeliverables />
          ))}
        </div>
      </section>

      {/* Scope Packages (without prices) */}
      <section className="border-y border-white/[0.08] bg-[#131722]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#00D4FF]">Collaboration Scopes</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB]">
              Proposed starting package scopes
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A7B0C0]">
              These tiers serve as clear starting deliverable outlines. Final deliverables and
              timelines depend on your game&apos;s scope and specific requirements.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {SERVICE_PACKAGES.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#00D4FF]" />
              <div>
                <h3 className="text-sm font-semibold text-[#F4F7FB]">
                  Scope &amp; Custom Quote Note
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A7B0C0]">
                  The Starter, Growth, and Launch options are proposed starting deliverable tiers—not
                  fixed universal scopes. Final deliverables and timelines depend on your game&apos;s
                  scope and requirements.
                </p>
                <Link
                  to="/contact?service=Custom%20Project"
                  className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#00D4FF] hover:text-[#66E5FF]"
                >
                  <span>Need something different? Request a custom quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#8B5CF6]" />
              <div>
                <h3 className="text-sm font-semibold text-[#F4F7FB]">
                  Enquiry &amp; Payment Arrangements
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A7B0C0]">
                  Enquire via the website form, Discord, or email to confirm scope first. Payments
                  can be arranged through Upwork or an agreed cryptocurrency payment method once
                  terms are agreed. No wallet addresses or payment details are collected on this
                  website.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        headline="Need something different? Request a custom quote."
        description="Share your game's current stage, Steam link, and goals—I'll reply with a clear scope proposal."
        primaryLabel="Request a Custom Quote"
        primaryTo="/contact?service=Custom%20Project"
        secondaryLabel="Read FAQ & Process"
        secondaryTo="/faq-reviews"
      />
    </>
  );
}
