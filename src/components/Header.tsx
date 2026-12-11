import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, MAIN_NAV_ITEMS } from '../data/business';
import { LUXURY_EASE } from './MotionPrimitives';
import { WhatsAppButton } from './WhatsAppButton';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidHeader = !isHome || scrolled || mobileMenuOpen;

  return (
    <>
      <div className="bg-[#242321] text-[#F7F4EE] text-[11px] sm:text-xs tracking-wide py-2 px-3 text-center">
        <p className="max-w-7xl mx-auto leading-snug">
          Explore Our Furniture Collections
          <span className="mx-1.5 sm:mx-2 text-[#A8957C]" aria-hidden="true">
            |
          </span>
          Visit Our Ahmedabad Showroom
        </p>
      </div>

      <header
        className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
          solidHeader
            ? 'bg-[#F7F4EE]/95 backdrop-blur-md border-[#242321]/10 text-[#242321]'
            : 'bg-[#F7F4EE]/90 backdrop-blur-sm border-transparent text-[#242321]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-[#242321] whitespace-nowrap shrink-0"
          >
            {BUSINESS_INFO.name}
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#242321]/80"
          >
            {MAIN_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1.5 transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#242321]' : 'hover:text-[#242321]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="header-active-nav"
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#967653]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="primary"
                size="sm"
                eventParams={{ placement: 'header' }}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#242321] hover:bg-[#EAE3D8] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="lg:hidden bg-[#F7F4EE] border-t border-[#242321]/10 px-4 pt-3 pb-6"
            >
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col divide-y divide-[#242321]/10"
              >
                {MAIN_NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-3.5 text-base font-medium transition-colors ${
                        isActive ? 'text-[#967653]' : 'text-[#242321]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-5 pt-4 border-t border-[#242321]/10 flex flex-col gap-3">
                <WhatsAppButton
                  label="WhatsApp Enquiry"
                  variant="primary"
                  size="md"
                  eventParams={{ placement: 'mobile_menu' }}
                  className="w-full"
                />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="w-full text-center py-2.5 px-4 text-sm font-medium border border-[#242321]/25 text-[#242321] hover:bg-[#EAE3D8] transition-colors tabular-nums"
                >
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
