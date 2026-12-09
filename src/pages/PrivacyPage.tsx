import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../content/siteConfig';

export function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy — RockyByte"
        description="Privacy policy detailing how RockyByte handles contact and project enquiry information submitted through this website."
        canonicalPath="/privacy"
      />

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-medium text-[#00D4FF]">Legal &amp; Data Handling</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#F4F7FB] sm:text-4xl">
          Privacy Policy
        </h1>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#A7B0C0]">
          <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
            <h2 className="text-base font-semibold text-[#F4F7FB]">
              1. Information Submitted Through the Enquiry Form
            </h2>
            <p className="mt-2">
              When you submit a project enquiry on this website, RockyByte collects only the
              information you voluntarily provide—such as your name, email address, studio or game
              name, Steam URL, planned release date, preferred contact method, and project details.
            </p>
          </section>

          <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
            <h2 className="text-base font-semibold text-[#F4F7FB]">
              2. How Your Information Is Used
            </h2>
            <p className="mt-2">
              Your details are used strictly to review your project request, respond to your
              enquiry, and discuss potential marketing collaboration. RockyByte does not sell, rent,
              or trade your contact information to third parties.
            </p>
          </section>

          <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
            <h2 className="text-base font-semibold text-[#F4F7FB]">
              3. Payment Details
            </h2>
            <p className="mt-2">
              This website does not collect credit card numbers, banking credentials, or
              cryptocurrency wallet addresses. Payment arrangements are agreed privately via Upwork
              or an approved invoice/payment channel once a project scope is confirmed.
            </p>
          </section>

          <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
            <h2 className="text-base font-semibold text-[#F4F7FB]">
              4. Contact &amp; Data Removal Requests
            </h2>
            <p className="mt-2">
              To update or request deletion of an enquiry you submitted, email{' '}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-[#00D4FF] underline-offset-2 hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-8">
          <Link
            to="/contact"
            className="text-sm font-medium text-[#00D4FF] hover:text-[#66E5FF]"
          >
            Return to Contact &amp; Project Enquiry
          </Link>
        </div>
      </section>
    </>
  );
}
