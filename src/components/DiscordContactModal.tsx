import { useEffect, useState } from 'react';
import { Check, Copy, Mail, MessageSquare, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../content/siteConfig';

interface DiscordContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function DiscordContactModal({ open, onClose }: DiscordContactModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.discordHandle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="discord-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-xl border border-white/10 bg-[#171B26] p-6 text-[#F4F7FB] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#8B5CF6]/15 text-[#8B5CF6]">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h2 id="discord-modal-title" className="text-lg font-semibold text-[#F4F7FB]">
                Connect on Discord
              </h2>
              <p className="text-xs text-[#A7B0C0]">Direct indie game marketing enquiries</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Discord contact dialog"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#A7B0C0] transition-colors hover:bg-white/5 hover:text-[#F4F7FB]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#A7B0C0]">
          Message RockyByte directly on Discord using the handle below, or submit your Steam page
          details through the enquiry form so everything stays organized.
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#10131C] px-4 py-3">
          <div>
            <span className="block text-xs text-[#A7B0C0]">Discord Username</span>
            <span className="font-[JetBrains_Mono] text-sm font-medium text-[#00D4FF]">
              {SITE_CONFIG.discordHandle}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#00D4FF]/30 bg-[#00D4FF]/10 px-3.5 py-2 text-xs font-medium text-[#00D4FF] transition-colors hover:bg-[#00D4FF]/20 whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Handle
              </>
            )}
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-4">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-[#F4F7FB] transition-colors hover:bg-white/5 whitespace-nowrap shrink-0"
          >
            <Mail className="h-4 w-4 text-[#A7B0C0]" />
            Email Instead
          </a>
          <Link
            to="/contact"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#00D4FF] px-4 py-2 text-xs font-semibold text-[#10131C] transition-colors hover:bg-[#33DDFF] whitespace-nowrap shrink-0"
          >
            Open Enquiry Form
          </Link>
        </div>
      </div>
    </div>
  );
}
