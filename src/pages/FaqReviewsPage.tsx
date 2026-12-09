import { Star } from 'lucide-react';
import { CtaBand } from '../components/CtaBand';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';
import {
  CLIENT_TESTIMONIALS,
  FAQ_ITEMS,
  VERIFIED_UPWORK_REVIEW,
} from '../content/faqAndReviews';

const PROJECT_WORKFLOW_STEPS = [
  'Initial enquiry',
  'Discuss the game and marketing goals',
  'Agree on deliverables and timeline',
  'Confirm the project and payment terms',
  'Begin work',
  'Share drafts and progress',
  'Collect feedback and revisions',
  'Deliver final assets',
];

export function FaqReviewsPage() {
  return (
    <>
      <SeoHead
        title="FAQ & Client Reviews — RockyByte Indie Game Marketing"
        description="Answers to common questions on Steam marketing, Next Fest prep, revisions, Upwork/crypto payments, plus client reviews."
        canonicalPath="/faq-reviews"
      />

      <section className="border-b border-white/[0.08] bg-subtle-grid">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#00D4FF]">FAQ &amp; Client Reviews</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F4F7FB] sm:text-5xl">
              Clear Answers &amp; Client Feedback
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B0C0] sm:text-lg">
              Everything you need to know about working with RockyByte—from workflow and turnaround
              expectations to Upwork or cryptocurrency payment arrangements.
            </p>
          </div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#00D4FF]">Client Reviews</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F7FB] sm:text-3xl">
            What indie game developers say
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A7B0C0]">
            Feedback from developers and studio founders who worked with RockyByte on social media
            content, video editing, email campaigns, and marketing support.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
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

        {/* Upwork 5.0 Client Rating Summary */}
        <article className="mt-8 rounded-xl border border-[#00D4FF]/30 bg-[#171B26] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-medium text-[#00D4FF]">
                Verified {VERIFIED_UPWORK_REVIEW.platform} Client Rating
              </span>
              <span aria-hidden="true" className="text-xs text-[#A7B0C0]">·</span>
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-3.5 w-3.5 fill-[#00D4FF] text-[#00D4FF]"
                    />
                  ))}
                </div>
                <span className="font-[JetBrains_Mono] text-xs font-semibold tabular-nums text-[#F4F7FB]">
                  {VERIFIED_UPWORK_REVIEW.rating}
                </span>
              </div>
            </div>

            <p className="mt-2 text-sm text-[#A7B0C0]">
              Client endorsements:{' '}
              <span className="text-[#F4F7FB]">
                {VERIFIED_UPWORK_REVIEW.clientEndorsements.join(' · ')}
              </span>
            </p>
            <p className="mt-1 text-xs text-[#A7B0C0]">
              Job area: {VERIFIED_UPWORK_REVIEW.engagementCategory}
            </p>
          </div>
        </article>
      </section>

      {/* Project Workflow & Payment Policy */}
      <section className="border-y border-white/[0.08] bg-[#131722]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#00D4FF]">Project Process</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F7FB] sm:text-3xl">
              How projects run from first message to final delivery
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECT_WORKFLOW_STEPS.map((step, index) => (
              <div
                key={step}
                className="rounded-xl border border-white/[0.08] bg-[#171B26] p-5"
              >
                <span className="font-[JetBrains_Mono] text-xs font-semibold tabular-nums text-[#00D4FF]">
                  0{index + 1}
                </span>
                <p className="mt-2 text-sm font-medium text-[#F4F7FB]">{step}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#A7B0C0]">
            Payment, deposit, revision, and cancellation or refund terms are project-specific and
            always confirmed in writing before work begins.
          </p>
        </div>
      </section>

      {/* 14-Question FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-medium text-[#00D4FF]">Frequently Asked Questions</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F7FB] sm:text-3xl">
            Answers for Steam indie developers
          </h2>
        </div>

        <FaqAccordion items={FAQ_ITEMS} />
      </section>

      <CtaBand
        headline="Have a question about your specific game?"
        description="Send a message with your Steam page or release window and I'll reply directly."
        primaryLabel="Ask About Your Project"
        primaryTo="/contact"
        secondaryLabel="View Services"
        secondaryTo="/services"
      />
    </>
  );
}
