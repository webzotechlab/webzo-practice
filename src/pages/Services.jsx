import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Box,
  Check,
  ChevronDown,
  Cloud,
  Globe,
  Home,
  Layers,
  MessageSquareMore,
  ShieldCheck,
  Smartphone,
  Users,
  Wrench,
} from 'lucide-react';
import { services } from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/animations/Reveal';
import { CountUp } from '../components/animations/CountUp';
import { InteractiveLogoParticles } from '../components/home/InteractiveLogoParticles';
import { Service3DIllustration } from '../components/services/Service3DIllustration';

const SERVICE_NAV_ICONS = {
  Globe,
  Smartphone,
  Bot,
  Cloud,
  Layers,
  ShieldCheck,
};

const ENGAGEMENT_MODELS = [
  {
    title: 'Fixed-scope project',
    description: 'Fixed price and milestones. Best for MVPs and websites.',
    icon: Box,
  },
  {
    title: 'Dedicated team',
    description: 'Engineers and a designer on your roadmap, month to month.',
    icon: Users,
  },
  {
    title: 'Annual maintenance',
    description: 'Monitoring, patches and small improvements for live products.',
    icon: Wrench,
  },
];

export default function Services() {
  const [expandedId, setExpandedId] = useState(null);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const scrollToService = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  // Support deep links like /services#ai-automation with smooth scroll + auto-expand
  useEffect(() => {
    const hashId = location.hash.replace('#', '');
    if (!hashId) return;

    const matchingService = services.find((s) => s.id === hashId);
    if (matchingService) {
      setExpandedId(hashId);
      const timer = window.setTimeout(() => {
        scrollToService(hashId);
      }, 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [location.hash]);

  return (
    <PageTransition>
      <Seo
        title="Services"
        path="/services"
        description="Explore our 6 software engineering services: Web & SaaS, Mobile Apps, AI Automation, Cloud & DevOps, UI/UX Design, and Security & Performance."
      />

      {/* Hero with Webzo Interactive Particle Logo */}
      <section className="relative overflow-hidden border-b border-border-subtle pb-12 pt-10 sm:pb-16 sm:pt-14">
        <div
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-28 left-1/3 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(9, 202, 219, 0.35) 0%, rgba(9, 202, 219, 0) 70%)',
          }}
          aria-hidden="true"
        />

        <Container className="relative">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-text-muted">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-accessible"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-text-primary">Services</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h1 className="text-display-xl font-extrabold tracking-tight text-text-primary">
                Six services,
                <span className="block text-gradient-cyan">one team</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                One piece or the whole product. Same team start to finish.
              </p>

              {/* Smooth-scroll quick jump pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {services.map((service) => {
                  const NavIcon = SERVICE_NAV_ICONS[service.iconName] || Globe;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setExpandedId(service.id);
                        scrollToService(service.id);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-cyan/50 bg-bg-card/75 px-3 py-1.5 text-xs font-medium text-text-secondary shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-accessible"
                    >
                      <NavIcon className="h-3.5 w-3.5 text-brand-accessible" aria-hidden="true" />
                      <span>{service.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Webzo interactive logo matching Home hero */}
            <div className="flex items-center justify-center lg:col-span-5">
              <InteractiveLogoParticles />
            </div>
          </div>
        </Container>
      </section>

      {/* 6 Services Frosted-Glass Cards Grid */}
      {/* 6 Services – one per row, alternating layout */}
<section className="relative py-14 sm:py-20">
  <div
    className="pointer-events-none absolute inset-x-0 top-24 mx-auto h-[520px] max-w-5xl rounded-full opacity-15 blur-3xl"
    style={{
      background:
        'radial-gradient(circle, rgba(9, 202, 219, 0.3) 0%, rgba(9, 202, 219, 0) 70%)',
    }}
    aria-hidden="true"
  />

  <Container className="relative">
    <div className="mx-auto flex max-w-6xl flex-col gap-8">
      {services.map((service, index) => {
        const isExpanded = expandedId === service.id;
        const isEven = index % 2 === 0;
        const CardIcon = SERVICE_NAV_ICONS[service.iconName] || Globe;

        return (
          <Reveal key={service.id} delay={index * 0.05}>
            <article
              id={service.id}
              aria-labelledby={`heading-${service.id}`}
              className={`group relative overflow-hidden rounded-[2rem] border bg-bg-card/80 p-6 shadow-sm ring-1 ring-inset ring-white/10 backdrop-blur-xl transition-all duration-300 sm:p-8 lg:p-10 ${
                isExpanded
                  ? 'border-brand-primary shadow-[0_16px_40px_-12px_rgba(9,202,219,0.3)]'
                  : 'border-border-cyan/40 hover:-translate-y-1 hover:border-brand-primary/70 hover:shadow-[0_16px_40px_-12px_rgba(9,202,219,0.25)]'
              }`}
            >
              {/* Left/right accent bar */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-8 bottom-8 w-1 rounded-full bg-gradient-to-b from-brand-primary via-brand-bright to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100 ${
                  isEven ? 'left-0' : 'right-0'
                }`}
              />

              {/* Top accent line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-brand-bright/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Frosted sheen */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  isEven
                    ? 'bg-gradient-to-br from-brand-primary/[0.07] via-transparent to-brand-bright/[0.04]'
                    : 'bg-gradient-to-bl from-brand-primary/[0.07] via-transparent to-brand-bright/[0.04]'
                }`}
              />

              {/* Corner glow */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-16 h-56 w-56 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-40 ${
                  isEven ? '-right-16' : '-left-16'
                }`}
                style={{
                  background:
                    'radial-gradient(circle, rgba(9, 202, 219, 0.5) 0%, rgba(9, 202, 219, 0) 70%)',
                }}
              />

              {/* Big watermark number */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-2 select-none font-mono text-[9rem] font-black leading-none tracking-tighter text-text-primary opacity-[0.035] transition-all duration-300 group-hover:text-brand-primary group-hover:opacity-[0.08] sm:text-[11rem] ${
                  isEven ? 'right-6' : 'left-6'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>

              {/* Main row */}
              <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                {/* Text side */}
                <div
                  className={`flex flex-col lg:col-span-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-cyan/50 bg-brand-primary/10 px-3.5 py-1.5 text-xs font-semibold text-brand-accessible">
                    <CardIcon className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono">
                      Service{' '}
                      <CountUp end={index + 1} duration={800} delay={100 + index * 70} padZero />
                    </span>
                  </div>

                  <h2
                    id={`heading-${service.id}`}
                    className="mt-4 text-2xl font-extrabold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-brand-accessible sm:text-3xl lg:text-4xl"
                  >
                    {service.title}
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                    {service.shortDescription}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border-subtle bg-bg-elevated/85 px-3 py-1 font-mono text-xs text-text-secondary transition-colors duration-200 group-hover:border-border-cyan/60 group-hover:text-text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedId((prev) => (prev === service.id ? null : service.id))
                      }
                      aria-expanded={isExpanded}
                      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                        isExpanded
                          ? 'border-brand-primary bg-brand-primary text-[#111419] shadow-[0_6px_20px_-6px_rgba(9,202,219,0.6)]'
                          : 'border-border-cyan/60 bg-gradient-to-r from-brand-primary/15 to-brand-bright/10 text-text-primary hover:border-brand-primary hover:from-brand-primary hover:to-brand-bright hover:text-[#111419]'
                      }`}
                    >
                      <span>{isExpanded ? 'Hide details' : 'What we build'}</span>
                      {isExpanded ? (
                        <ChevronDown className="h-4 w-4 rotate-180 transition-transform" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Illustration side */}
                <div
                  className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div className="relative mx-auto w-full max-w-sm">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-6 rounded-full bg-brand-primary/20 blur-3xl transition-opacity duration-300 group-hover:bg-brand-primary/30"
                    />
                    <div className="relative rounded-3xl border border-border-cyan/30 bg-gradient-to-br from-brand-primary/[0.1] via-bg-elevated/40 to-brand-bright/[0.06] p-4 shadow-inner transition-transform duration-500 group-hover:scale-[1.04] group-hover:-rotate-1">
                      <Service3DIllustration type={service.illustrationType} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Expandable details */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={
                      prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                    }
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={
                      prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
                    }
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="mt-8 border-t border-border-subtle pt-7">
                      <div className="grid gap-8 lg:grid-cols-3">
                        <div>
                          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                            Overview
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                            {service.fullDescription}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                            What&apos;s Included
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {service.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-accessible"
                                  aria-hidden="true"
                                />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                            Deliverables
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                              >
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8">
                        <Button to="/start-project" size="md">
                          <span>Discuss {service.title}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          </Reveal>
        );
      })}
    </div>
  </Container>
</section>

      {/* Ways to Work With Us */}
      <section className="border-t border-border-subtle bg-bg-secondary/60 py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
                <span className="h-px w-6 bg-brand-primary" aria-hidden="true" />
                Ways to Work With Us
              </p>
              <h2 className="mt-2 text-display-md font-bold text-text-primary">
                Switch any time as you grow.
              </h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {ENGAGEMENT_MODELS.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="h-full rounded-2xl border border-border-cyan/40 bg-bg-card/75 p-6 shadow-sm backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-border-cyan hover:shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-cyan/50 bg-gradient-to-br from-brand-primary/20 to-brand-bright/10 text-brand-accessible shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-text-primary">{title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                        {description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Frosted-Glass Gradient Banner */}
            <div className="relative mt-10 overflow-hidden rounded-3xl border border-border-cyan/60 bg-gradient-to-r from-brand-primary/15 via-bg-card/85 to-brand-bright/20 p-7 shadow-sm backdrop-blur-xl sm:p-9">
              <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold text-text-primary sm:text-2xl">
                    Have a product in mind?
                  </h2>
                  <p className="mt-1 text-sm text-text-secondary">
                    {siteConfig.replyTimeText}.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Button to="/start-project" size="lg">
                    <span>Let&apos;s talk</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <span
                    aria-hidden="true"
                    className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-border-cyan/60 bg-bg-card/80 text-brand-accessible shadow-sm sm:inline-flex"
                  >
                    <MessageSquareMore className="h-6 w-6" />
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </PageTransition>
  );
}
