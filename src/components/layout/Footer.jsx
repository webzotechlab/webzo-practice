import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail, MessageCircle, Phone, Twitter } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { services } from '../../data/services';
import { selectShowBackToTop } from '../../features/ui/uiSlice';
import { LogoMark } from '../common/LogoMark';
import { Container } from '../ui/Container';

const COMPANY_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Process', to: '/process' },
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const showBackToTop = useSelector(selectShowBackToTop);

  const socialEntries = [
    { key: 'github', label: 'GitHub', url: siteConfig.socialLinks.github, icon: Github },
    { key: 'linkedin', label: 'LinkedIn', url: siteConfig.socialLinks.linkedin, icon: Linkedin },
    { key: 'x', label: 'X (Twitter)', url: siteConfig.socialLinks.x, icon: Twitter },
  ].filter((item) => Boolean(item.url));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-secondary">
      <Container className="pb-24 pt-14 sm:pb-16 lg:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex min-h-[44px] items-center">
              <LogoMark />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
              {siteConfig.footerDescription.text}
            </p>

            {socialEntries.length > 0 && (
              <div className="mt-5 flex items-center gap-3">
                {socialEntries.map(({ key, label, url, icon: Icon }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-border-cyan hover:text-brand-accessible"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[32px] items-center text-sm text-text-secondary transition-colors hover:text-brand-accessible"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex min-h-[32px] items-center text-sm text-text-secondary transition-colors hover:text-brand-accessible"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & hours */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
              Studio
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              <li>{siteConfig.location}</li>
              <li>{siteConfig.workingHours}</li>
              <li className="inline-flex items-center gap-2 text-text-primary">
                <span className="h-2 w-2 rounded-full bg-status-success" aria-hidden="true" />
                <span>{siteConfig.replyTimeText}</span>
              </li>
              {siteConfig.phone && (
                <li>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                    className="inline-flex min-h-[32px] items-center gap-2 hover:text-brand-accessible"
                  >
                    <Phone className="h-4 w-4 text-brand-accessible" aria-hidden="true" />
                    <span>{siteConfig.phone}</span>
                  </a>
                </li>
              )}
              {siteConfig.email && (
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex min-h-[32px] items-center gap-2 hover:text-brand-accessible"
                  >
                    <Mail className="h-4 w-4 text-brand-accessible" aria-hidden="true" />
                    <span>{siteConfig.email}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-border-subtle pt-8 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="py-1 transition-colors hover:text-text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="py-1 transition-colors hover:text-text-primary">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>

      {/* Floating utility buttons */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
        {siteConfig.whatsappNumber && (
          <a
            href={`https://wa.me/${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-status-success text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5"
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
      </div>
    </footer>
  );
}
