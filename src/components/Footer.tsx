import { Mail, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE_CONFIG } from '../content/siteConfig';
import { Logo } from './Logo';

interface FooterProps {
  onOpenDiscord: () => void;
}

export function Footer({ onOpenDiscord }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#10131C]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-block">
              <Logo />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A7B0C0]">
              Indie game marketing freelancer helping Steam developers improve store presentation,
              build pre-launch visibility, and connect with players worldwide.
            </p>
            <p className="text-xs text-[#A7B0C0]">
              Remote Collaboration <span aria-hidden="true">·</span> Serving Indie Studios
              Worldwide
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#F4F7FB]">Navigation</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-[#A7B0C0] transition-colors hover:text-[#00D4FF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-[#F4F7FB]">Direct Contact</h2>
            <div className="mt-4 flex flex-col gap-3">
              {SITE_CONFIG.discordUrl ? (
                <a
                  href={SITE_CONFIG.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2.5 text-sm text-[#A7B0C0] transition-colors hover:text-[#00D4FF]"
                >
                  <MessageSquare className="h-4 w-4 text-[#8B5CF6] shrink-0" />
                  <span>Discord: {SITE_CONFIG.discordHandle}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onOpenDiscord}
                  className="inline-flex min-h-[40px] items-center gap-2.5 text-left text-sm text-[#A7B0C0] transition-colors hover:text-[#00D4FF]"
                >
                  <MessageSquare className="h-4 w-4 text-[#8B5CF6] shrink-0" />
                  <span>Discord: {SITE_CONFIG.discordHandle}</span>
                </button>
              )}

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-[40px] items-center gap-2.5 text-sm text-[#A7B0C0] transition-colors hover:text-[#00D4FF]"
              >
                <Mail className="h-4 w-4 text-[#00D4FF] shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </a>

              {SITE_CONFIG.xUrl && (
                <a
                  href={SITE_CONFIG.xUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#A7B0C0] transition-colors hover:text-[#00D4FF]"
                >
                  X / Twitter
                </a>
              )}

              {SITE_CONFIG.facebookUrl && (
                <a
                  href={SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm text-[#A7B0C0] transition-colors hover:text-[#00D4FF]"
                >
                  Facebook
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#A7B0C0] sm:flex-row sm:items-center">
          <p>© {year} RockyByte. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-[#F4F7FB]">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-[#F4F7FB]">
              Project Enquiry
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
