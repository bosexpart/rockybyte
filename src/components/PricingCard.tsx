import { Check } from 'lucide-react';
import type { ServicePackage } from '../content/services';

interface PricingCardProps {
  pkg: ServicePackage;
}

export function PricingCard({ pkg }: PricingCardProps) {
  return (
    <article
      className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 ${
        pkg.featured
          ? 'border-[#00D4FF]/50 bg-[#171B26]'
          : 'border-white/[0.08] bg-[#171B26]'
      }`}
    >
      <div>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-semibold text-[#F4F7FB]">{pkg.name}</h3>
          {pkg.featured && (
            <span className="text-xs font-medium text-[#00D4FF]">
              Popular Scope
            </span>
          )}
        </div>

        <p className="mt-2 text-xs font-medium text-[#A7B0C0]">
          {pkg.scopeLabel}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-[#A7B0C0]">
          {pkg.subtitle}
        </p>

        <ul className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
          {pkg.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-[#F4F7FB]/90">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
