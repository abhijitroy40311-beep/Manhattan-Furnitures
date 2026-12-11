import { type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { WhatsAppButton } from './WhatsAppButton';
import { ScrollProgressBar, SmoothScrollController } from './MotionPrimitives';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#242321]">
      <SmoothScrollController />
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#242321] focus:text-[#F7F4EE] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />

      <WhatsAppButton
        variant="floating"
        eventParams={{ placement: 'floating_button', page: pathname }}
      />
    </div>
  );
}
