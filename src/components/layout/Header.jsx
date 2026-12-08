import { forwardRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Phone, Sun } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { selectThemeMode, toggleTheme } from '../../features/theme/themeSlice';
import { openOverlay, selectIsOverlayOpen } from '../../features/navigation/navigationSlice';
import { selectIsHeaderScrolled } from '../../features/ui/uiSlice';
import { LogoMark } from '../common/LogoMark';

const HEADER_LINKS = [
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const Header = forwardRef(function Header(_, menuButtonRef) {
  const dispatch = useDispatch();
  const theme = useSelector(selectThemeMode);
  const isOverlayOpen = useSelector(selectIsOverlayOpen);
  const isScrolled = useSelector(selectIsHeaderScrolled);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-border-subtle bg-[var(--header-scrolled-bg)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Left: Logo linking to Home */}
        <Link
          to="/"
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl px-1 py-1.5 transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <LogoMark />
        </Link>

        {/* Center: Clean horizontal nav links (desktop) */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex lg:gap-2">
          {HEADER_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:px-3.5 ${
                  isActive
                    ? 'text-brand-accessible'
                    : 'text-text-secondary hover:text-text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-1.5 left-3 right-3 h-0.5 rounded-full bg-brand-primary"
                      aria-hidden="true"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Phone pill (if set), Theme toggle, Start a Project pill, Mobile menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {siteConfig.phone ? (
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
              className="hidden min-h-[44px] items-center gap-2 rounded-full border border-border-subtle bg-bg-card/90 px-4 py-2 text-sm font-medium text-text-primary shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border-cyan lg:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-brand-accessible" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          ) : (
            <div
              className="hidden items-center gap-2 rounded-full border border-border-subtle bg-bg-card/90 px-3.5 py-2 text-xs font-medium text-text-secondary lg:inline-flex"
              aria-label={siteConfig.replyTimeText}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-status-success" />
              </span>
              <span>{siteConfig.replyTimeText}</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-bg-card/90 text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-cyan hover:text-text-primary"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            to="/start-project"
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-brand-primary to-brand-bright px-4 py-2 text-sm font-semibold text-[#111419] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-glow focus-visible:shadow-cyan-focus sm:px-5"
          >
            <span className="hidden sm:inline">Start a Project</span>
            <span className="sm:hidden">Start</span>
          </Link>

          {/* Mobile menu button */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => dispatch(openOverlay())}
            aria-expanded={isOverlayOpen}
            aria-controls="nav-overlay"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-bg-card/90 text-text-primary transition-colors hover:border-border-cyan md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
});
