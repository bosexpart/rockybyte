interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="9" fill="#171B26" />
        <rect
          x="0.75"
          y="0.75"
          width="38.5"
          height="38.5"
          rx="8.25"
          stroke="#00D4FF"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <rect x="9" y="25" width="5" height="6" rx="1" fill="#8B5CF6" />
        <rect x="16" y="19" width="5" height="12" rx="1" fill="#00D4FF" fillOpacity="0.75" />
        <path
          d="M23 27V13L19.5 16.5L17 14L25.5 5.5L34 14L31.5 16.5L28 13V27H23Z"
          fill="#00D4FF"
        />
        <rect x="9" y="10" width="4" height="4" rx="0.8" fill="#00D4FF" />
      </svg>
      <span className="font-[Outfit] text-lg font-bold tracking-tight text-[#F4F7FB]">
        Rocky<span className="text-[#00D4FF]">Byte</span>
      </span>
    </span>
  );
}
