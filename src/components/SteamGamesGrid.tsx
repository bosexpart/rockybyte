import { useState } from 'react';
import { ArrowUpRight, Gamepad2 } from 'lucide-react';
import { STEAM_GAMES_DIRECTORY, type SteamGameLink } from '../content/steamGames';

function SteamGameCard({ game }: { game: SteamGameLink }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={game.steamUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${game.title} on Steam`}
      className="group flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#171B26] transition-colors duration-150 hover:border-[#00D4FF]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
    >
      <div className="relative aspect-[460/215] w-full overflow-hidden bg-[#10131C]">
        {!imgError ? (
          <img
            src={game.headerImage}
            alt={game.headerAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#171B26] p-6 text-center">
            <Gamepad2 className="h-8 w-8 text-[#00D4FF]" />
            <span className="text-sm font-medium text-[#F4F7FB]">{game.title}</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="truncate text-xs text-[#A7B0C0]">
            <span className="text-[#00D4FF] font-medium">{game.developer}</span>
            <span aria-hidden="true"> · </span>
            <span>{game.genre}</span>
          </p>

          <h3 className="mt-1.5 truncate text-lg font-semibold text-[#F4F7FB] transition-colors group-hover:text-[#00D4FF]">
            {game.title}
          </h3>
        </div>

        <span className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border border-white/12 bg-[#10131C] px-3.5 py-1.5 text-xs font-medium text-[#F4F7FB] transition-colors group-hover:border-[#00D4FF]/45 group-hover:text-[#00D4FF] whitespace-nowrap">
          <span>View on Steam</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}

export function SteamGamesGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {STEAM_GAMES_DIRECTORY.map((game) => (
        <SteamGameCard key={game.appId} game={game} />
      ))}
    </div>
  );
}
