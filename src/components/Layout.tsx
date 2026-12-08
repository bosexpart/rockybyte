import { ReactNode, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { DiscordContactModal } from './DiscordContactModal';
import { Footer } from './Footer';
import { Header } from './Header';

interface LayoutProps {
  children: ReactNode;
  discordModalOpen: boolean;
  onOpenDiscord: () => void;
  onCloseDiscord: () => void;
}

export function Layout({
  children,
  discordModalOpen,
  onOpenDiscord,
  onCloseDiscord,
}: LayoutProps) {
  const { pathname } = useLocation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div
      className={`min-h-screen flex flex-col bg-[#10131C] text-[#F4F7FB] ${
        mounted ? 'opacity-100' : 'opacity-100'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#00D4FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#10131C]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer onOpenDiscord={onOpenDiscord} />

      <DiscordContactModal open={discordModalOpen} onClose={onCloseDiscord} />
    </div>
  );
}
