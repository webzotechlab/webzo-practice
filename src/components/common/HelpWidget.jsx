import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  Compass,
  HelpCircle,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  X,
} from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { selectShowBackToTop } from '../../features/ui/uiSlice';

const QUICK_HELP_LINKS = [
  {
    title: 'Start a project',
    description: 'Share your scope, timeline & goals',
    to: '/start-project',
    icon: Rocket,
  },
  {
    title: 'Explore services',
    description: 'Web, mobile, AI & cloud engineering',
    to: '/services',
    icon: Briefcase,
  },
  {
    title: 'How we work',
    description: 'Weekly milestones & transparent delivery',
    to: '/process',
    icon: Compass,
  },
  {
    title: 'Ask a question',
    description: 'Send us a quick note on our contact page',
    to: '/contact',
    icon: MessageCircle,
  },
];

export function HelpWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const showBackToTop = useSelector(selectShowBackToTop);
  const location = useLocation();
  const containerRef = useRef(null);

  // Close panel on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  // Close panel on Escape or outside click
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isOpen]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3"
    >
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="may-i-help-you-panel"
            aria-label="May I help you?"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-[calc(100vw-2.5rem)] max-w-xs overflow-hidden rounded-2xl border border-border-cyan bg-bg-card/95 shadow-card-elevated backdrop-blur-md sm:max-w-sm"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-border-subtle bg-bg-secondary/80 px-4 py-3.5">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 rounded-full bg-status-success"
                    aria-hidden="true"
                  />
                  <h2 className="text-sm font-semibold text-text-primary">
                    May I help you?
                  </h2>
                </div>
                <p className="mt-0.5 text-xs text-text-secondary">
                  {siteConfig.replyTimeText}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close help panel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-bg-elevated hover:text-text-primary"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Quick actions */}
            <div className="p-3">
              <p className="px-1.5 pb-2 text-xs text-text-secondary">
                Choose where you&apos;d like to go or reach out directly:
              </p>
              <ul className="space-y-1.5">
                {QUICK_HELP_LINKS.map(({ title, description, to, icon: Icon }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      onClick={() => setIsOpen(false)}
                      className="group flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-transparent px-2.5 py-2 transition-all duration-150 hover:border-border-cyan hover:bg-bg-elevated/80"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-primary/15 text-brand-accessible">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="text-sm font-medium text-text-primary group-hover:text-brand-accessible">
                            {title}
                          </div>
                          <div className="text-xs text-text-muted">
                            {description}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-brand-accessible"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>

              {(siteConfig.phone || siteConfig.email) && (
                <div className="mt-2.5 flex flex-wrap gap-2 border-t border-border-subtle px-1.5 pt-2.5 text-xs text-text-secondary">
                  {siteConfig.phone && (
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 rounded-md py-1 hover:text-brand-accessible"
                    >
                      <Phone className="h-3.5 w-3.5 text-brand-accessible" aria-hidden="true" />
                      <span>{siteConfig.phone}</span>
                    </a>
                  )}
                  {siteConfig.email && (
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="inline-flex items-center gap-1.5 rounded-md py-1 hover:text-brand-accessible"
                    >
                      <Mail className="h-3.5 w-3.5 text-brand-accessible" aria-hidden="true" />
                      <span>{siteConfig.email}</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-border-subtle bg-bg-secondary/60 px-4 py-2 text-[11px] text-text-muted">
              {siteConfig.workingHours}
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Utility buttons stack */}
      <div className="flex items-center gap-2.5">
        {siteConfig.whatsappNumber && (
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-status-success text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          </a>
        )}

        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-cyan bg-bg-card/95 text-brand-accessible shadow-lg backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-bg-elevated"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <div className="group relative flex items-center">
          {!isOpen && (
            <span
              role="tooltip"
              className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-lg border border-border-cyan bg-bg-card/95 px-3 py-1.5 text-xs font-medium text-text-primary opacity-0 shadow-card-elevated backdrop-blur-md transition-all duration-200 translate-x-1 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:translate-x-0 group-focus-within:opacity-100"
            >
              May I help you?
            </span>
          )}

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="may-i-help-you-panel"
            aria-label={isOpen ? 'Close May I help you menu' : 'May I help you?'}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-brand-primary to-brand-bright text-[#111419] shadow-cyan-glow transition-all duration-200 hover:-translate-y-0.5 focus-visible:shadow-cyan-focus"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
