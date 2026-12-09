import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceItem } from '../content/services';

interface ServiceCardProps {
  service: ServiceItem;
  showDeliverables?: boolean;
}

export function ServiceCard({ service, showDeliverables = false }: ServiceCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#171B26] p-6 transition-colors duration-150 hover:border-[#00D4FF]/35">
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="font-[JetBrains_Mono] text-xs font-medium tabular-nums text-[#00D4FF]">
            {service.number}
          </span>
          <span className="text-xs text-[#A7B0C0]">Steam Indie Focus</span>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-[#F4F7FB]">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#A7B0C0]">
          {showDeliverables ? service.fullDescription : service.shortDescription}
        </p>

        {showDeliverables && (
          <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[#F4F7FB]/90"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-2">
        <Link
          to={`/contact?service=${encodeURIComponent(service.enquiryServiceValue)}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#00D4FF] transition-colors hover:text-[#66E5FF] whitespace-nowrap"
        >
          <span>Request {service.title}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
}
