import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/CtaBand';
import { PortraitFrame } from '../components/PortraitFrame';
import { SeoHead } from '../components/SeoHead';

const INDIE_CHALLENGES = [
  {
    title: 'Limited marketing budgets',
    detail:
      'Independent developers rarely have agency-scale budgets, so every effort spent on promotion needs to focus on practical, high-clarity work.',
  },
  {
    title: 'Difficulty reaching the right audience',
    detail:
      'Great mechanics still get overlooked when Steam tags, store descriptions, or social hooks do not match what genre players actively search for.',
  },
  {
    title: 'Competition for player attention',
    detail:
      'Hundreds of games release on Steam every week. Clear positioning and engaging short-form visuals help players grasp your game within seconds.',
  },
  {
    title: 'Preparing for launch & Steam Next Fest',
    detail:
      'Demo windows, announcements, and release dates require coordinated assets and store readiness well before launch day arrives.',
  },
  {
    title: 'Building awareness before release',
    detail:
      'Consistent pre-launch updates keep interested players connected rather than trying to build an audience from zero during launch week.',
  },
  {
    title: 'Creating engaging promotional content',
    detail:
      'Turning raw gameplay builds into crisp short-form videos and social posts takes steady creative effort that pulls solo developers away from coding.',
  },
];

const WHY_CHOOSE_POINTS = [
  'Indie-game-focused approach',
  'Flexible collaboration',
  'Creative and strategic support',
  'Clear communication',
  'Project-specific marketing',
  'Friendly collaboration',
  "Focus on the developer's goals",
];

const COLLABORATION_PILLARS = [
  {
    title: 'Indie-friendly support',
    description:
      'Project scopes structured around real indie team realities rather than rigid agency retainers.',
  },
  {
    title: 'Clear communication',
    description:
      'Direct updates, honest feedback, and straightforward scope agreements before work begins.',
  },
  {
    title: 'Creative marketing',
    description:
      'Promotional assets and store audits grounded in what genuinely makes your gameplay stand out.',
  },
  {
    title: 'Understanding indie game developers',
    description:
      'Working alongside solo creators and small teams with respect for development realities and milestones.',
  },
  {
    title: 'Flexible project collaboration',
    description:
      'Start with a single Steam Store Page Audit or partner through demo beats and launch preparation.',
  },
  {
    title: 'Focus on practical marketing outcomes',
    description:
      'Actionable improvements to store presentation, content consistency, and audience outreach without empty guarantees.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About RockyByte — Indie Game Marketing Freelancer"
        description="Meet RockyByte, a freelance indie game marketing specialist helping Steam developers present their games professionally and connect with players worldwide."
        canonicalPath="/about"
      />

      <section className="border-b border-white/[0.08] bg-subtle-grid">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium text-[#00D4FF]">About RockyByte</p>
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-[#F4F7FB] sm:text-5xl">
                Meet RockyByte — Your Indie Game Marketing Partner
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#A7B0C0] sm:text-lg">
                I&apos;m RockyByte, a freelance marketing specialist focused on helping indie Steam
                developers present their games professionally, build awareness, and connect with
                potential players.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#A7B0C0]">
                Collaborating remotely with indie developers worldwide—including teams across the
                US, UK, Canada, and Europe—I combine creative content production with clear
                storefront strategy so your game puts its best foot forward before and during
                launch.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00D4FF] px-5 py-2.5 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#33DDFF] whitespace-nowrap"
                >
                  <span>Let&apos;s Talk About Your Game</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-[#171B26] px-5 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:border-[#00D4FF]/45 hover:text-[#00D4FF] whitespace-nowrap"
                >
                  See Foxy Dumplings Case Study
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PortraitFrame variant="about" className="h-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Indie Developers Face */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#00D4FF]">Understanding Indie Teams</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB]">
            Real marketing hurdles indie developers navigate
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A7B0C0]">
            Building a great game is already demanding. Marketing often stalls when developers have
            to juggle promotion alongside development.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDIE_CHALLENGES.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6"
            >
              <span className="font-[JetBrains_Mono] text-xs font-medium tabular-nums text-[#8B5CF6]">
                0{idx + 1}
              </span>
              <h3 className="mt-2.5 text-lg font-semibold text-[#F4F7FB]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A7B0C0]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How RockyByte Approaches Collaboration */}
      <section className="border-y border-white/[0.08] bg-[#131722]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#00D4FF]">How I Work</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F4F7FB]">
                Why Developers Choose RockyByte
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A7B0C0]">
                Every game has a different genre, audience, and release timeline. My approach stays
                focused on your specific goals rather than one-size-fits-all templates.
              </p>

              <ul className="mt-6 space-y-3 rounded-xl border border-white/[0.08] bg-[#171B26] p-6">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-sm font-medium text-[#F4F7FB]">
                    <Check className="h-4 w-4 shrink-0 text-[#00D4FF]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {COLLABORATION_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-white/[0.08] bg-[#171B26] p-6"
                >
                  <h3 className="text-base font-semibold text-[#F4F7FB]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A7B0C0]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        headline="Let's Talk About Your Game"
        description="Tell me what you're building, when you plan to share a demo or launch on Steam, and where you'd like marketing support."
        primaryLabel="Let's Talk About Your Game"
        primaryTo="/contact"
        secondaryLabel="Explore Services"
        secondaryTo="/services"
      />
    </>
  );
}
