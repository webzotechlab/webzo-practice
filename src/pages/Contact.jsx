import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  Github,
  Home,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/animations/Reveal';
import { ContactForm } from '../components/common/ContactForm';
import { MistyLakeBackdrop } from '../components/process/ProcessVisuals';
import { InteractiveLogoParticles } from '../components/home/InteractiveLogoParticles';
import { PrincipleCard } from '../components/about/PrinciplesStoryCard';

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: 'Email',
    value: siteConfig.email || 'contact@webzo.co.in',
    href: `mailto:${siteConfig.email || 'contact@webzo.co.in'}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: siteConfig.phone || '+91 63530 02399',
    href: `tel:${(siteConfig.phone || '+916353002399').replace(/\s+/g, '')}`,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: siteConfig.phone || '+91 63530 02399',
    href: `https://wa.me/${siteConfig.whatsappNumber || '916353002399'}`,
    external: true,
  },
];

const NEXT_STEPS = [
  {
    icon: Clock,
    step: '01',
    title: 'We reply',
    description: 'Within 2 business hours.',
    tag: 'Response',
    metricValue: 2,
    metricSuffix: 'h',
    highlights: ['Direct engineer reply', 'Mon-Sat, 9 AM-6 PM'],
    lightBackdrop:
      'radial-gradient(120% 90% at 15% 10%, rgba(9, 202, 219, 0.18) 0%, rgba(255, 255, 255, 0.92) 60%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 15% 10%, rgba(9, 202, 219, 0.38) 0%, rgba(13, 22, 36, 0.92) 58%, #070d16 100%)',
  },
  {
    icon: MessageCircle,
    step: '02',
    title: 'Discovery call',
    description: '30 minutes on video.',
    tag: 'Discovery',
    metricValue: 30,
    metricSuffix: 'm',
    highlights: ['Goals & constraints', 'Best-fit approach'],
    lightBackdrop:
      'radial-gradient(120% 90% at 85% 15%, rgba(50, 229, 242, 0.16) 0%, rgba(246, 249, 251, 0.94) 58%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 85% 15%, rgba(50, 229, 242, 0.34) 0%, rgba(14, 30, 46, 0.94) 55%, #070d16 100%)',
  },
  {
    icon: ArrowRight,
    step: '03',
    title: 'Proposal',
    description: 'Scope and fixed estimate in 3 days.',
    tag: 'Proposal',
    metricValue: 3,
    metricSuffix: 'd',
    highlights: ['Clear scope', 'Fixed estimate'],
    lightBackdrop:
      'radial-gradient(120% 90% at 20% 80%, rgba(8, 127, 140, 0.16) 0%, rgba(246, 249, 251, 0.94) 60%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 20% 80%, rgba(8, 127, 140, 0.48) 0%, rgba(13, 22, 36, 0.92) 58%, #070d16 100%)',
  },
  {
    icon: Phone,
    step: '04',
    title: 'Kick-off',
    description: 'The first sprint begins.',
    tag: 'Delivery',
    metricValue: 1,
    metricSuffix: 'st',
    highlights: ['Sprint plan', 'Live progress'],
    lightBackdrop:
      'radial-gradient(120% 90% at 82% 18%, rgba(9, 202, 219, 0.14) 0%, rgba(246, 249, 251, 0.94) 58%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 82% 18%, rgba(9, 202, 219, 0.34) 0%, rgba(12, 26, 42, 0.94) 58%, #070d16 100%)',
  },
];

export default function Contact() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <PageTransition>
      <Seo
        title="Contact"
        path="/contact"
        description={`Contact ${siteConfig.companyName}. ${siteConfig.replyTimeText}.`}
      />

      {/* Hero: Process-style tech grid + misty lake + crystal particle logo */}
      <section className="relative overflow-hidden border-b border-border-subtle pb-16 pt-10 sm:pb-20 sm:pt-14">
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
        <MistyLakeBackdrop />

        <Container className="relative z-10">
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
            <span className="font-medium text-text-primary">Contact</span>
          </nav>

          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="md:col-span-1 lg:col-span-7">
              <h1 className="text-display-xl font-extrabold tracking-tight text-text-primary">
                Let&apos;s build
                <span className="block">
                  something <span className="text-gradient-cyan">great</span>
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                Have a project in mind? Get in touch with our team. We&apos;d love to hear from you.
              </p>
            </div>

            {/* Webzo crystal particle logo */}
            <div className="particle-logo-column flex items-center justify-center lg:col-span-5">
              <InteractiveLogoParticles />
            </div>
          </div>
        </Container>
      </section>

      {/* Main Contact Split Section */}
      <Section className="pb-10 sm:pb-14">
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Info & Direct Contact Cards */}
          <div className="md:col-span-1 lg:col-span-5">
            <Reveal>
              <h2 className="text-display-md font-extrabold tracking-tight text-text-primary">
                Tell us what you are building
              </h2>
              <p className="mt-2.5 text-base text-text-secondary">
                A senior engineer replies within 2 business hours.
              </p>

              {/* Interactive Contact Channel Cards */}
              <div className="mt-7 space-y-3.5">
                {CONTACT_CHANNELS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-card p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border-cyan hover:shadow-card-elevated"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-cyan/60 bg-brand-primary/10 text-brand-accessible transition-colors group-hover:bg-brand-primary/20">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-xs font-medium text-text-muted">{item.label}</p>
                          <p className="mt-0.5 text-sm font-bold text-text-primary sm:text-base">
                            {item.value}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-brand-accessible"
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>

              {/* Working Hours & Socials */}
              <div className="mt-7 space-y-4 border-t border-border-subtle pt-6">
                <div className="flex items-center gap-2.5 text-sm font-medium text-text-primary">
                  <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
                  <span>{siteConfig.workingHours}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-medium text-text-muted">Follow us</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={siteConfig.socialLinks.linkedin || '#'}
                      aria-label="LinkedIn"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-cyan hover:text-brand-accessible"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.socialLinks.github || '#'}
                      aria-label="GitHub"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-cyan hover:text-brand-accessible"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.socialLinks.x || '#'}
                      aria-label="X"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-cyan hover:text-brand-accessible"
                    >
                      <Twitter className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Elevated Form Card */}
          <div className="md:col-span-1 lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-card-elevated sm:p-8">
                <ContactForm compact showExtendedFields showBudgetRange={false} />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* What happens next (4-step horizontal cards) */}
      <Section className="py-10 sm:py-14">
        <Reveal>
          <div>
            <span className="inline-block h-1 w-8 rounded-full bg-brand-primary" aria-hidden="true" />
            <h2 className="mt-3 text-display-md font-extrabold tracking-tight text-text-primary">
              What happens next
            </h2>
          </div>
        </Reveal>

        <div
          aria-label="Project process steps"
          className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        >
          {NEXT_STEPS.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.06} className="h-full">
              <PrincipleCard
                item={item}
                index={idx}
                numberStyle="outline"
                isActive={activeStep === idx}
                onSelect={() => setActiveStep(idx)}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Our Office / Remote Studio Card */}
      <Section className="py-10 sm:py-14">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-12">
          <Reveal className="md:col-span-1 lg:col-span-5">
            <span className="inline-block h-1 w-8 rounded-full bg-brand-primary" aria-hidden="true" />
            <h2 className="mt-3 text-display-md font-extrabold tracking-tight text-text-primary">
              Our Office
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
              Reach out anytime from anywhere. We operate as a remote-first engineering team in India.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-cyan/60 bg-brand-primary/10 text-brand-accessible">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">Webzo Tech Lab</p>
                  <p className="text-xs text-text-secondary">India, fully remote</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-cyan/60 bg-brand-primary/10 text-brand-accessible">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-text-primary">Working hours</p>
                  <p className="text-xs text-text-secondary">{siteConfig.workingHours}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="md:col-span-1 lg:col-span-7">
            <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-border-subtle bg-bg-secondary p-6 shadow-card-elevated">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-tech-grid opacity-80"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-48 w-48 rounded-full bg-brand-primary/20 blur-3xl"
              />

              <div className="relative z-10 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-border-cyan bg-brand-primary/15 text-brand-accessible shadow-cyan-glow">
                  <MapPin className="h-8 w-8" aria-hidden="true" />
                </div>
                <div className="rounded-xl border border-border-subtle bg-bg-card/95 px-5 py-3.5 shadow-sm backdrop-blur-md">
                  <p className="text-sm font-bold text-text-primary">Webzo Tech Lab</p>
                  <p className="mt-0.5 text-xs text-text-secondary">India, fully remote</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Bottom High-Contrast CTA Banner */}
      <Section className="pt-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-brand-primary/30 bg-[#0d1624] px-7 py-9 text-white shadow-card-elevated sm:flex sm:items-center sm:justify-between sm:gap-8 sm:px-10 sm:py-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-brand-primary/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 right-12 h-48 w-48 rounded-full bg-brand-bright/20 blur-3xl"
            />

            <div className="relative z-10">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-soft">
                Ready to start?
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Have a project <span className="text-brand-bright">in mind?</span>
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                Let&apos;s turn your ideas into reality together.
              </p>
            </div>

            <div className="relative z-10 mt-6 shrink-0 sm:mt-0">
              <Button to="/start-project" size="lg">
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
