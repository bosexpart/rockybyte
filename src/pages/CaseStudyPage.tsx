import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { CtaBand } from '../components/CtaBand';
import { SeoHead } from '../components/SeoHead';
import { PORTFOLIO_PROJECTS } from '../content/portfolio';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return (
      <>
        <SeoHead
          title="Case Study Not Found — RockyByte"
          description="The requested case study could not be found."
        />
        <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <h1 className="text-3xl font-bold text-[#F4F7FB]">Case study not found</h1>
          <p className="mt-3 text-base text-[#A7B0C0]">
            The project link you followed does not exist or may have moved.
          </p>
          <Link
            to="/portfolio"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00D4FF] px-5 py-2.5 text-sm font-semibold text-[#10131C] hover:bg-[#33DDFF]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={`${project.title} — RockyByte Case Study`}
        description={project.summary}
        canonicalPath={`/portfolio/${project.slug}`}
      />

      <article>
        {/* Case Study Header */}
        <header className="border-b border-white/[0.08] bg-subtle-grid">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <Link
              to="/portfolio"
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#A7B0C0] transition-colors hover:text-[#00D4FF]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#A7B0C0]">
              <span className="font-medium text-[#00D4FF]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>Prepared by {project.preparedBy}</span>
              <span aria-hidden="true">·</span>
              <span>{project.client}</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F4F7FB] sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A7B0C0] sm:text-lg">
              {project.summary}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-white/[0.08] bg-[#171B26] p-5 sm:grid-cols-3">
              <div>
                <span className="block text-xs text-[#A7B0C0]">Client / Studio</span>
                <span className="mt-1 block text-sm font-semibold text-[#F4F7FB]">
                  {project.client}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#A7B0C0]">Deliverable</span>
                <span className="mt-1 block text-sm font-semibold text-[#F4F7FB]">
                  {project.workTypeLabel}
                </span>
              </div>
              <div>
                <span className="block text-xs text-[#A7B0C0]">Scope Covered</span>
                <span className="mt-1 block text-sm font-semibold text-[#F4F7FB]">
                  {project.scope.join(', ')}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Case Study Body */}
        <div className="mx-auto max-w-5xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
          {/* 1 & 2: Overview + Client Introduction */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-lg font-semibold text-[#F4F7FB]">
                01. Project Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B0C0]">
                {project.overview}
              </p>
            </section>

            <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-lg font-semibold text-[#F4F7FB]">
                02. Client &amp; Game Introduction
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B0C0]">
                {project.clientIntro}
              </p>
            </section>
          </div>

          {/* 3 & 4: Marketing Challenge + RockyByte's Role */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-lg font-semibold text-[#F4F7FB]">
                03. Marketing Challenge
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B0C0]">
                {project.challenge}
              </p>
            </section>

            <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-lg font-semibold text-[#F4F7FB]">
                04. RockyByte&apos;s Role
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A7B0C0]">
                {project.role}
              </p>
            </section>
          </div>

          {/* 5: Process */}
          <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[#F4F7FB]">05. Audit &amp; Work Process</h2>
            <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.process.map((step, idx) => (
                <li
                  key={step}
                  className="rounded-lg border border-white/[0.06] bg-[#10131C] p-4"
                >
                  <span className="font-[JetBrains_Mono] text-xs font-medium tabular-nums text-[#00D4FF]">
                    Step 0{idx + 1}
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F4F7FB]/90">{step}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* 6: Key Findings */}
          <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-[#F4F7FB]">06. Key Findings</h2>
            <ul className="mt-4 space-y-3">
              {project.findings.map((finding) => (
                <li
                  key={finding}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#A7B0C0]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]"
                  />
                  <span>{finding}</span>
                </li>
              ))}
            </ul>

            {project.auditTagTable && (
              <div className="mt-8 overflow-x-auto rounded-lg border border-white/[0.08] bg-[#10131C]">
                <table className="w-full min-w-[560px] text-left text-sm">
                  <thead className="border-b border-white/[0.08] bg-[#171B26] text-xs text-[#A7B0C0]">
                    <tr>
                      <th className="px-4 py-3 font-medium">Recommended Tag</th>
                      <th className="px-4 py-3 font-medium">Audit Finding &amp; Rationale</th>
                      <th className="px-4 py-3 font-medium">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {project.auditTagTable.map((row) => (
                      <tr key={row.tag}>
                        <td className="px-4 py-3.5 font-medium text-[#F4F7FB] whitespace-nowrap">
                          {row.tag}
                        </td>
                        <td className="px-4 py-3.5 text-[#A7B0C0]">{row.whyItMatters}</td>
                        <td
                          className={`px-4 py-3.5 font-[JetBrains_Mono] text-xs font-medium tabular-nums whitespace-nowrap ${
                            row.priority === 'Critical' ? 'text-[#00D4FF]' : 'text-[#8B5CF6]'
                          }`}
                        >
                          {row.priority}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* 7 & 8: Recommended Improvements + Intended Benefits */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-lg font-semibold text-[#F4F7FB]">
                07. Recommended Improvements
              </h2>
              <ul className="mt-4 space-y-3">
                {project.recommendations.map((rec) => (
                  <li
                    key={rec}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#A7B0C0]"
                  >
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
              <h2 className="text-lg font-semibold text-[#F4F7FB]">
                08. Intended Benefits
              </h2>
              <ul className="mt-4 space-y-3">
                {project.intendedBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F4F7FB]/90"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/[0.07] pt-3 text-xs text-[#A7B0C0]">
                Note: These reflect the intended strategic benefits of the deliverable; no
                unverified wishlist or sales percentages are claimed.
              </p>
            </section>
          </div>
        </div>

        {/* Case Study Contact CTA */}
        <CtaBand
          headline={project.ctaLabel}
          description="Send your Steam store link and release goals—I'll prepare a tailored proposal for your game."
          primaryLabel={project.ctaLabel}
          primaryTo="/contact?service=Steam%20Store%20Page%20Audit"
          secondaryLabel="Explore All Projects"
          secondaryTo="/portfolio"
        />
      </article>
    </>
  );
}
