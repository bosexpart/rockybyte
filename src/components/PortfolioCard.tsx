import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PortfolioProject } from '../content/portfolio';

interface PortfolioCardProps {
  project: PortfolioProject;
  featuredSpan?: boolean;
}

export function PortfolioCard({ project, featuredSpan = false }: PortfolioCardProps) {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className={`group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#171B26] p-6 sm:p-7 transition-colors duration-150 hover:border-[#00D4FF]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] ${
        featuredSpan ? 'lg:col-span-2' : ''
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#A7B0C0]">
          <span className="font-medium text-[#00D4FF]">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.client}</span>
          <span aria-hidden="true">·</span>
          <span>Prepared by {project.preparedBy}</span>
        </div>

        <h3 className="mt-3 text-xl font-semibold text-[#F4F7FB] transition-colors group-hover:text-[#00D4FF] sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#A7B0C0]">
          {project.summary}
        </p>

        <div className="mt-5 border-t border-white/[0.07] pt-4">
          <span className="block text-xs text-[#A7B0C0]">Scope Covered</span>
          <p className="mt-1 text-sm font-medium text-[#F4F7FB]/90">
            {project.scope.join(' · ')}
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-sm font-medium text-[#F4F7FB]">
        <span>{project.workTypeLabel}</span>
        <span className="inline-flex items-center gap-1 text-[#00D4FF] whitespace-nowrap shrink-0">
          View Case Study
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
