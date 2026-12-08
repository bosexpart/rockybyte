interface PortraitFrameProps {
  variant?: 'hero' | 'about';
  className?: string;
}

export function PortraitFrame({ variant = 'hero', className = '' }: PortraitFrameProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#171B26] ${className}`}
    >
      <div className="flex h-full min-h-[320px] flex-col justify-between bg-gradient-to-br from-[#171B26] via-[#131722] to-[#10131C] p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[#A7B0C0]">
            Indie Game Marketing Partner
          </span>
          <span className="font-[JetBrains_Mono] text-xs text-[#00D4FF]">
            Steam Focus
          </span>
        </div>

        <div className="my-6 flex flex-col items-center justify-center text-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl border border-[#00D4FF]/25 bg-[#10131C]">
            <svg
              width="60"
              height="60"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <rect x="7" y="25" width="5" height="6" rx="1" fill="#8B5CF6" />
              <rect x="14" y="19" width="5" height="12" rx="1" fill="#00D4FF" fillOpacity="0.75" />
              <path
                d="M21 27V13L17.5 16.5L15 14L23.5 5.5L32 14L29.5 16.5L26 13V27H21Z"
                fill="#00D4FF"
              />
              <rect x="7" y="10" width="4" height="4" rx="0.8" fill="#00D4FF" />
            </svg>
          </div>
          <p className="mt-5 font-[Outfit] text-xl font-semibold text-[#F4F7FB]">
            RockyByte
          </p>
          <p className="mt-1 text-sm text-[#A7B0C0]">
            Steam Marketing <span aria-hidden="true">·</span> Store Audits{' '}
            <span aria-hidden="true">·</span> Launch Support
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4 text-xs">
          <div>
            <span className="block text-[#A7B0C0]">Collaboration</span>
            <span className="mt-0.5 block font-medium text-[#F4F7FB]">
              Direct Freelance Support
            </span>
          </div>
          <div>
            <span className="block text-[#A7B0C0]">Availability</span>
            <span className="mt-0.5 block font-medium text-[#F4F7FB]">
              {variant === 'hero' ? 'Worldwide Clients' : 'Remote Worldwide'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
