import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Phone, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { closeOverlay, selectIsOverlayOpen } from '../../features/navigation/navigationSlice';
import { LogoMark } from '../common/LogoMark';
import { Button } from '../ui/Button';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function NavigationOverlay({ triggerRef }) {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsOverlayOpen);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const overlayRef = useRef(null);
  const closeButtonRef = useRef(null);
  const navLinksRef = useRef([]);
  const wasOpenRef = useRef(false);

  const handleClose = () => {
    dispatch(closeOverlay());
  };

  // Lock body scroll and manage focus on open/close
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const timer = window.setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 20);

      return () => {
        window.clearTimeout(timer);
        document.body.style.overflow = prevOverflow;
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [isOpen, triggerRef]);

  // Escape key and focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        dispatch(closeOverlay());
        return;
      }

      if (e.key === 'Tab' && overlayRef.current) {
        const focusable = overlayRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, dispatch]);

  const handleLinkKeyDown = (e, index) => {
    const links = navLinksRef.current.filter(Boolean);
    if (!links.length) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      links[(index + 1) % links.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      links[(index - 1 + links.length) % links.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      links[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      links[links.length - 1]?.focus();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          id="nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-bg-main/95 backdrop-blur-xl"
        >
          {/* Top bar */}
          <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:h-20 md:px-6 lg:h-20 lg:px-8">
            <Link
              to="/"
              onClick={handleClose}
              className="inline-flex min-h-[44px] items-center rounded-lg px-2"
            >
              <LogoMark />
            </Link>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 min-w-[44px] items-center gap-2 rounded-lg border border-border-subtle bg-bg-card px-3.5 text-sm font-medium text-text-primary transition-colors hover:border-border-cyan hover:text-brand-accessible"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Center navigation links */}
          <nav
            aria-label="Primary"
            className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 py-8 md:px-6 lg:px-8"
          >
            <ul className="grid gap-2 sm:gap-3">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);

                return (
                  <motion.li
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: -8 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      delay: prefersReducedMotion ? 0 : idx * 0.04,
                    }}
                  >
                    <Link
                      ref={(el) => {
                        navLinksRef.current[idx] = el;
                      }}
                      to={item.to}
                      onClick={handleClose}
                      onKeyDown={(e) => handleLinkKeyDown(e, idx)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group relative inline-flex min-h-[48px] items-center gap-4 rounded-2xl border px-3 py-2 text-3xl font-bold tracking-tight transition-[color,background-color,border-color,box-shadow] duration-200 sm:text-5xl ${
                        isActive
                          ? 'nav-link-glass text-brand-accessible'
                          : 'border-transparent text-text-primary hover:text-brand-accessible'
                      }`}
                    >
                      <span className="font-mono text-sm font-normal text-text-muted">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="active-nav-indicator"
                          className="h-2.5 w-2.5 rounded-full bg-brand-primary"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8 sm:mt-10">
              <Button
                to="/start-project"
                size="lg"
                onClick={handleClose}
                className="w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </nav>

          {/* Bottom studio metadata */}
          <div className="border-t border-border-subtle bg-bg-secondary/60">
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden="true" />
                  <span>{siteConfig.replyTimeText}</span>
                </span>
                <span>{siteConfig.workingHours}</span>
                <span>{siteConfig.location}</span>
              </div>

              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  className="inline-flex min-h-[44px] items-center gap-2 font-medium text-text-primary hover:text-brand-accessible"
                >
                  <Phone className="h-4 w-4 text-brand-accessible" aria-hidden="true" />
                  <span>{siteConfig.phone}</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
