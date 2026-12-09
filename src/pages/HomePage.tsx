import { ArrowRight, CheckCircle2, MessageSquare, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/CtaBand';
import { PortfolioCard } from '../components/PortfolioCard';
import { PortraitFrame } from '../components/PortraitFrame';
import { SeoHead } from '../components/SeoHead';
import { ServiceCard } from '../components/ServiceCard';
import { SteamGamesGrid } from '../components/SteamGamesGrid';
import { CLIENT_TESTIMONIALS, VERIFIED_UPWORK_REVIEW } from '../content/faqAndReviews';
import { PORTFOLIO_PROJECTS } from '../content/portfolio';
import { MARKETING_PROCESS_STEPS, SERVICES } from '../content/services';

const WHY_ROCKYBYTE_POINTS = [
  {
    title: 'Built Around Indie Constraints',
    description:
      'Focused on practical marketing workflows tailored to solo developers and small studios working without AAA budgets.',
  },
  {
    title: 'Steam-First Storefront Thinking',
    description:
      'Every tag review, short-form clip, and announcement is structured to help prospective players quickly understand your game on Steam.',
  },
  {
    title: 'Clear, Honest Collaboration',
    description:
      'Transparent deliverables, tailored project scopes, and direct communication via Discord or email—never inflated promises.',
  },
  {
    title: 'Flexible Worldwide Support',
    description:
      'Collaborating remotely with indie game developers across the US, UK, Canada, Europe, and beyond.',
  },
];

export function HomePage() {
  const homeServices = SERVICES.filter((service) => service.showOnHome);
  const featuredAudit = PORTFOLIO_PROJECTS[0];
  const secondaryProjects = PORTFOLIO_PROJECTS.slice(1, 3);

  return (
    <>
      <SeoHead
        title="RockyByte — Indie Game Marketing Freelancer for Steam Developers"
        description="Helping indie games get seen, played, and remembered. Steam game marketing, store page audits, short-form video, and launch support."
        canonicalPath="/"
      />

      {/* 1. Hero Introduction */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-subtle-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#00D4FF]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#8B5CF6]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium tracking-wide text-[#00D4FF]">
                Indie Game Marketing &amp; Growth Freelancer <span aria-hidden="true">·</span>{' '}
                Steam Focus
              </p>

              <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-[#F4F7FB] sm:text-5xl lg:text-[54px]">
                Helping Indie Games Get Seen, Played &amp; Remembered.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A7B0C0] sm:text-lg">
                I help Steam indie developers build visibility, attract potential players, and
                prepare for launch through strategic marketing, engaging content, and community
                growth.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#33DDFF] whitespace-nowrap shrink-0"
                >
                  <span>Let&apos;s Grow Your Game</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/portfolio"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/15 bg-[#171B26] px-6 py-3 text-sm font-medium text-[#F4F7FB] transition-colors hover:border-[#00D4FF]/45 hover:text-[#00D4FF] whitespace-nowrap shrink-0"
                >
                  Explore My Portfolio
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PortraitFrame variant="hero" className="h-full" />
            </div>
          </div>

          {/* Full-width context bar below the split */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <span className="block text-xs text-[#A7B0C0]">Primary Platform</span>
              <span className="mt-1 block text-sm font-semibold text-[#F4F7FB]">
                Steam Indie Titles &amp; Next Fest
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#A7B0C0]">Core Deliverables</span>
              <span className="mt-1 block text-sm font-semibold text-[#F4F7FB]">
                Audits, Video &amp; Content Plans
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#A7B0C0]">Engagement Model</span>
              <span className="mt-1 block text-sm font-semibold text-[#F4F7FB]">
                Custom Project Scopes
              </span>
            </div>
            <div>
              <span className="block text-xs text-[#A7B0C0]">Collaboration</span>
              <span className="mt-1 block text-sm font-semibold text-[#F4F7FB]">
                Remote Worldwide Clients
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Overview */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#00D4FF]">Core Services</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB] sm:text-4xl">
              Practical marketing support built for Steam developers
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A7B0C0]">
              Your game deserves more than a launch. It deserves an audience. Pick focused help
              where your launch timeline needs it most.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#00D4FF] hover:text-[#66E5FF] whitespace-nowrap shrink-0"
          >
            <span>See all services &amp; packages</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-[#171B26] px-6 py-5">
          <p className="text-sm text-[#A7B0C0]">
            Need a Steam Store Page Audit alongside ongoing promotional assets?
          </p>
          <Link
            to="/services"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#00D4FF] px-4 py-2 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#33DDFF] whitespace-nowrap shrink-0"
          >
            View Service Packages
          </Link>
        </div>
      </section>

      {/* 3. Featured Portfolio Projects */}
      <section className="border-y border-white/[0.08] bg-[#131722]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#00D4FF]">Featured Work</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB] sm:text-4xl">
                Real Steam audit and promotional deliverables
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A7B0C0]">
                Explore the full Foxy Dumplings Steam Page Audit and companion promotional case
                studies prepared to sharpen storefront positioning.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#00D4FF] hover:text-[#66E5FF] whitespace-nowrap shrink-0"
            >
              <span>Open full portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <PortfolioCard project={featuredAudit} featuredSpan />
            {secondaryProjects.map((project) => (
              <PortfolioCard key={project.slug} project={project} />
            ))}
          </div>

          <div className="mt-14 border-t border-white/[0.08] pt-12">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium text-[#00D4FF]">Featured Steam Games</p>
                <h3 className="mt-1.5 text-2xl font-bold tracking-tight text-[#F4F7FB]">
                  Indie games showcase
                </h3>
              </div>
              <p className="text-xs text-[#A7B0C0]">
                Click any game card to open its Steam store page
              </p>
            </div>
            <div className="mt-6">
              <SteamGamesGrid />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Work With RockyByte */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#8B5CF6]">Why RockyByte</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB] sm:text-4xl">
              Studio-level clarity with indie flexibility
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A7B0C0]">
              I know solo developers and small teams carry development, QA, and community work at
              the same time. My role is to bring structure and creative execution to your game’s
              marketing without unrealistic guarantees or agency bloat.
            </p>
            <div className="mt-7">
              <Link
                to="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#171B26] px-5 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:border-[#00D4FF]/45 hover:text-[#00D4FF] whitespace-nowrap"
              >
                <span>Learn More About RockyByte</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_ROCKYBYTE_POINTS.map((point) => (
              <div
                key={point.title}
                className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#00D4FF]" />
                <h3 className="mt-3 text-base font-semibold text-[#F4F7FB]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B0C0]">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Marketing Process */}
      <section className="border-y border-white/[0.08] bg-[#131722]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#00D4FF]">How It Works</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB] sm:text-4xl">
              A straightforward marketing workflow from enquiry to delivery
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MARKETING_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6"
              >
                <span className="font-[JetBrains_Mono] text-sm font-semibold tabular-nums text-[#00D4FF]">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[#F4F7FB]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7B0C0]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Genuine Client Feedback */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#00D4FF]">Client Reviews</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB] sm:text-4xl">
              What indie developers say about working together
            </h2>
          </div>

          <Link
            to="/faq-reviews"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#00D4FF] hover:text-[#66E5FF] whitespace-nowrap shrink-0"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Read Reviews &amp; FAQ</span>
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CLIENT_TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#171B26] p-6"
            >
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#00D4FF] text-[#00D4FF]"
                    />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#F4F7FB]/90">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 border-t border-white/[0.07] pt-4">
                <p className="text-sm font-semibold text-[#F4F7FB]">{review.name}</p>
                <p className="mt-0.5 text-xs text-[#A7B0C0]">{review.role}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-[#00D4FF]/25 bg-[#171B26] px-6 py-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#A7B0C0]">
            <span className="font-medium text-[#00D4FF]">
              Verified {VERIFIED_UPWORK_REVIEW.platform} Rating: {VERIFIED_UPWORK_REVIEW.rating} / 5.0
            </span>
            <span aria-hidden="true">·</span>
            <span>{VERIFIED_UPWORK_REVIEW.clientEndorsements.join(' · ')}</span>
          </div>
        </div>
      </section>

      {/* 7. Strong Contact CTA */}
      <CtaBand
        headline="Ready to prepare your Steam game for players?"
        description="Share your Steam page, build stage, and release timeline. Let's map out practical marketing steps tailored to your game."
        primaryLabel="Let's Grow Your Game"
        primaryTo="/contact"
        secondaryLabel="View Services"
        secondaryTo="/services"
      />
    </>
  );
}
