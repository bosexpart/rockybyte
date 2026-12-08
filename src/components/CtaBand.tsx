import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CtaBandProps {
  headline: string;
  description: string;
  primaryLabel: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function CtaBand({
  headline,
  description,
  primaryLabel,
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
}: CtaBandProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-white/10 bg-[#171B26] p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#F4F7FB] sm:text-3xl">
            {headline}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#A7B0C0]">
            {description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
          <Link
            to={primaryTo}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#00D4FF] px-5 py-2.5 text-sm font-semibold text-[#10131C] transition-colors hover:bg-[#33DDFF] whitespace-nowrap shrink-0"
          >
            <span>{primaryLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          {secondaryLabel && secondaryTo && (
            <Link
              to={secondaryTo}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#10131C] px-5 py-2.5 text-sm font-medium text-[#F4F7FB] transition-colors hover:border-[#00D4FF]/45 hover:text-[#00D4FF] whitespace-nowrap shrink-0"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
