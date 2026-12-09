import { useState } from 'react';
import { CtaBand } from '../components/CtaBand';
import { PortfolioCard } from '../components/PortfolioCard';
import { SeoHead } from '../components/SeoHead';
import { SteamGamesGrid } from '../components/SteamGamesGrid';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
} from '../content/portfolio';

export function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) =>
          project.categories.includes(selectedCategory)
        );

  return (
    <>
      <SeoHead
        title="Portfolio & Case Studies — RockyByte Indie Game Marketing"
        description="Explore RockyByte's Steam Store Page Audit for Foxy Dumplings, release announcement promotion, and indie game marketing case studies."
        canonicalPath="/portfolio"
      />

      <section className="border-b border-white/[0.08] bg-subtle-grid">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#00D4FF]">Portfolio &amp; Case Studies</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F4F7FB] sm:text-5xl">
              Steam Audits, Feature Positioning &amp; Launch Assets
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#A7B0C0] sm:text-lg">
              Every project shown here reflects real deliverables and game analysis—presented
              accurately without inflated metrics or invented results. Click any project card to
              inspect the full case study.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            className="mt-8 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter portfolio projects by category"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#00D4FF] text-[#10131C] font-semibold'
                      : 'border border-white/10 bg-[#171B26] text-[#A7B0C0] hover:border-[#00D4FF]/40 hover:text-[#F4F7FB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filtered Project Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <PortfolioCard
              key={project.slug}
              project={project}
              featuredSpan={selectedCategory === 'All' && index === 0}
            />
          ))}
        </div>
      </section>

      {/* Clickable Featured Steam Games */}
      <section className="border-t border-white/[0.08] bg-[#131722]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#00D4FF]">Featured Steam Games</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F4F7FB] sm:text-3xl">
              Indie games showcase
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#A7B0C0]">
              Select any game card below to open its Steam store page in a new tab.
            </p>
          </div>

          <div className="mt-8">
            <SteamGamesGrid />
          </div>
        </div>
      </section>

      <CtaBand
        headline="Want a Similar Audit for Your Game?"
        description="Send your Steam store link and current launch timeline—I'll review how we can sharpen your store page, tags, and promotional assets."
        primaryLabel="Request a Steam Store Audit"
        primaryTo="/contact?service=Steam%20Store%20Page%20Audit"
        secondaryLabel="View Services"
        secondaryTo="/services"
      />
    </>
  );
}
