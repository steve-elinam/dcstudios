import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/', type: 'route', end: true },
  { label: 'About', to: '/about', type: 'route', end: false },
  { label: 'Services', to: '/#services', type: 'section' },
  { label: 'Live Stream', to: '/#livestream', type: 'section' },
  { label: 'Portfolio', to: '/portfolio', type: 'route', end: false },
];

/**
 * Sticky navigation header with restrained typography, active gold underline, and mobile drawer.
 */
export default function Navbar() {
  const [logoFailed, setLogoFailed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const closeMenu = () => setMobileMenuOpen(false);

  const handleHashNavClick = (targetPath) => {
    closeMenu();
    const hashIndex = targetPath.indexOf('#');
    if (hashIndex === -1) return;
    const targetId = targetPath.slice(hashIndex + 1);
    if (location.pathname === '/') {
      const element = document.getElementById(targetId);
      if (element && typeof element.scrollIntoView === 'function') {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 h-[72px] w-full bg-obsidian/85 backdrop-blur-md border-b transition-colors duration-200 ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <div className="container-page flex h-full items-center justify-between">
        <Link
          to="/"
          aria-label="DCREATIVE STUDIOS Home"
          className="flex items-center gap-3 py-1"
        >
          {!logoFailed ? (
            <>
              <img
                src="/images/logo.png"
                alt="DCREATIVE STUDIOS"
                onError={() => setLogoFailed(true)}
                className="h-9 w-auto object-contain"
              />
              <span className="hidden flex-col leading-tight sm:flex">
                <span className="font-display text-[15px] font-bold tracking-[-0.01em] text-ivory">
                  DCreative
                </span>
                <span className="text-[12px] font-normal text-muted">
                  Studios
                </span>
              </span>
            </>
          ) : (
            <span
              data-testid="navbar-fallback-wordmark"
              className="flex items-center gap-2.5"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-gold/60 bg-card font-display text-xs font-bold text-gold">
                DC
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-[15px] font-bold tracking-[-0.01em] text-ivory">
                  DCREATIVE
                </span>
                <span className="text-[11px] font-medium text-muted">
                  STUDIOS
                </span>
              </span>
            </span>
          )}
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            if (item.type === 'route') {
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-ivory after:absolute after:right-0 after:-bottom-1.5 after:left-0 after:h-[1px] after:bg-gold'
                        : 'text-muted hover:text-ivory'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            const hashTarget = item.to.replace('/', '');
            const isSectionActive =
              location.pathname === '/' && location.hash === hashTarget;

            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => handleHashNavClick(item.to)}
                className={`relative text-sm font-medium transition-colors duration-200 ${
                  isSectionActive
                    ? 'text-ivory after:absolute after:right-0 after:-bottom-1.5 after:left-0 after:h-[1px] after:bg-gold'
                    : 'text-muted hover:text-ivory'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/#booking"
            onClick={() => handleHashNavClick('/#booking')}
            className="btn-primary hidden h-10 px-5 text-sm md:inline-flex"
          >
            Book Now
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex h-10 w-10 items-center justify-center text-ivory transition-colors hover:text-gold md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.18, ease: 'easeOut' }}
            className="w-full border-b border-line bg-obsidian px-5 pb-6 pt-2 md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) =>
                item.type === 'route' ? (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `border-b border-line py-4 font-display text-lg font-medium transition-colors ${
                        isActive
                          ? 'text-gold'
                          : 'text-ivory hover:text-gold-hover'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => handleHashNavClick(item.to)}
                    className="border-b border-line py-4 font-display text-lg font-medium text-ivory transition-colors hover:text-gold-hover"
                  >
                    {item.label}
                  </Link>
                )
              )}

              <Link
                to="/#booking"
                onClick={() => handleHashNavClick('/#booking')}
                className="btn-primary mt-5 w-full justify-center"
              >
                Book Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
