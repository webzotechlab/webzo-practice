import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calculator,
  Clock,
  Code2,
  Eye,
  Home,
  Mail,
  MapPin,
  MessageSquareMore,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/animations/Reveal';
import { MistyLakeBackdrop } from '../components/process/ProcessVisuals';
import { InteractiveLogoParticles } from '../components/home/InteractiveLogoParticles';
import { PrincipleCard } from '../components/about/PrinciplesStoryCard';

const PRINCIPLES = [
  {
    icon: Calculator,
    title: 'Honest estimates',
    description: 'What it really takes, nothing hidden.',
    tag: 'Clarity',
    metricValue: 100,
    metricSuffix: '%',
    metricHeadline: 'upfront scope & timeline clarity',
    metricDetail: 'Every milestone is broken down before we write a single line of code, with zero surprise retainers.',
    highlights: ['Fixed-scope milestones', 'Zero hidden fees'],
    lightBackdrop:
      'radial-gradient(120% 90% at 15% 10%, rgba(9, 202, 219, 0.18) 0%, rgba(255, 255, 255, 0.92) 60%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 15% 10%, rgba(9, 202, 219, 0.38) 0%, rgba(13, 22, 36, 0.92) 58%, #070d16 100%)',
  },
  {
    icon: Code2,
    title: 'Code you can own',
    description: 'Tested, documented and fully yours.',
    tag: 'Ownership',
    metricValue: 100,
    metricSuffix: '%',
    metricHeadline: 'clean IP & repository handover',
    metricDetail: 'Full Git history, deployment pipelines, and clear documentation belong to your team from day one.',
    highlights: ['Full Git history', 'Clean handoff docs'],
    lightBackdrop:
      'radial-gradient(120% 90% at 85% 15%, rgba(50, 229, 242, 0.16) 0%, rgba(246, 249, 251, 0.94) 58%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 85% 15%, rgba(50, 229, 242, 0.34) 0%, rgba(14, 30, 46, 0.94) 55%, #070d16 100%)',
  },
  {
    icon: Eye,
    title: 'Radical transparency',
    description: 'Weekly reports and live demos.',
    tag: 'Cadence',
    metricValue: 2,
    metricSuffix: 'h',
    metricHeadline: 'max reply time during business hours',
    metricDetail: 'Async status updates, staging links every Friday, and direct access to the engineers building your product.',
    highlights: ['Weekly live demos', 'Direct engineer access'],
    lightBackdrop:
      'radial-gradient(120% 90% at 20% 80%, rgba(8, 127, 140, 0.16) 0%, rgba(246, 249, 251, 0.94) 60%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 20% 80%, rgba(8, 127, 140, 0.48) 0%, rgba(13, 22, 36, 0.92) 58%, #070d16 100%)',
  },
  {
    icon: Zap,
    title: 'Speed by default',
    description: 'Fast pages, builds and replies.',
    tag: 'Performance',
    metricValue: 98,
    metricSuffix: '+',
    metricHeadline: 'target Lighthouse performance score',
    metricDetail: 'Lean bundles, accessible semantics, and snappy interactions engineered in from the first commit.',
    highlights: ['Sub-second loads', 'Lean bundle budget'],
    lightBackdrop:
      'radial-gradient(120% 90% at 80% 85%, rgba(9, 202, 219, 0.18) 0%, rgba(246, 249, 251, 0.94) 58%, #ffffff 100%)',
    backdrop:
      'radial-gradient(120% 90% at 80% 85%, rgba(9, 202, 219, 0.36) 0%, rgba(16, 28, 44, 0.94) 56%, #070d16 100%)',
  },
];

const GLANCE_ITEMS = [
  { icon: Building2, label: 'Legal name', value: 'Webzo Tech Lab' },
  { icon: MapPin, label: 'Based in', value: 'India, fully remote' },
  { icon: Clock, label: 'Working hours', value: 'Monday to Saturday, 9 AM to 6 PM IST' },
  { icon: MessageSquareMore, label: 'Reply time', value: 'Within 2 business hours' },
  {
    icon: Mail,
    label: 'Contact',
    value: 'contact@webzo.co.in',
    href: 'mailto:contact@webzo.co.in',
  },
];

export default function About() {
  const [activePrinciple, setActivePrinciple] = useState(0);

  return (
    <PageTransition>
      <Seo
        title="About"
        path="/about"
        description={`Learn about ${siteConfig.companyName}, a remote-first software engineering studio from India.`}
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
            <span className="font-medium text-text-primary">About</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h1 className="text-display-xl font-extrabold tracking-tight text-text-primary">
                A remote-first
                <span className="block">
                  studio from <span className="text-gradient-cyan">India</span>
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                Senior-level engineering, without the agency overhead.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button to="/start-project" size="lg">
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/process" variant="secondary" size="lg">
                  <span>See Our Process</span>
                </Button>
              </div>
            </div>

            {/* Webzo crystal particle logo */}
            <div className="flex items-center justify-center lg:col-span-5">
              <InteractiveLogoParticles />
            </div>
          </div>
        </Container>
      </section>

      {/* Why we started WEBZO */}
      <Section className="pb-8 sm:pb-12">
        <Reveal>
          <div className="rounded-2xl border border-border-subtle bg-bg-card p-7 shadow-card-elevated sm:p-10">
            <div className="grid items-center gap-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-4">
                <span className="inline-block h-1 w-8 rounded-full bg-brand-primary" aria-hidden="true" />
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-text-primary sm:text-3xl">
                  Why we started WEBZO
                </h2>
              </div>
              <div className="space-y-3 border-t border-border-subtle pt-5 text-base leading-relaxed text-text-secondary md:col-span-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <p>Too much software is slow, fragile and impossible to hand over.</p>
                <p>
                  We do the opposite:{' '}
                  <strong className="font-semibold text-text-primary">
                    clean code, clear estimates, weekly progress, and everything handed over to you.
                  </strong>
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* What we stand for */}
      <Section className="py-10 sm:py-14">
        <Reveal>
          <div className="max-w-xl">
            <span className="inline-block h-1 w-8 rounded-full bg-brand-primary" aria-hidden="true" />
            <h2 className="mt-3 text-display-md font-extrabold tracking-tight text-text-primary">
              What we stand for
            </h2>
            <p className="mt-2 text-base text-text-secondary">
              Four principles, every project.
            </p>
          </div>
        </Reveal>

        <div
          aria-label="Webzo principles"
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PRINCIPLES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06} className="h-full">
              <PrincipleCard
                item={item}
                index={idx}
                isActive={activePrinciple === idx}
                onSelect={() => setActivePrinciple(idx)}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* WEBZO at a glance */}
      <Section className="py-10 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Visual Showcase Card */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-border-cyan/40 bg-[#0d1624] p-8 text-white shadow-card-elevated">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-primary/25 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-brand-bright/15 blur-2xl"
              />

              {/* Floating badge */}
              <div className="relative z-10 flex justify-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/40 bg-brand-primary/15 px-3 py-1 font-mono text-xs font-semibold text-brand-soft backdrop-blur-md">
                  <Zap className="h-3.5 w-3.5 text-brand-bright" aria-hidden="true" />
                  Build Faster
                </span>
              </div>

              {/* Stylized Studio Emblem */}
              <div className="relative z-10 my-8 flex flex-col items-center justify-center">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-3xl border border-white/10 bg-white/5 shadow-cyan-glow backdrop-blur-md">
                  <svg viewBox="0 0 120 120" className="h-24 w-24" aria-hidden="true">
                    <defs>
                      <linearGradient id="aboutRingGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#32e5f2" />
                        <stop offset="100%" stopColor="#09cadb" />
                      </linearGradient>
                    </defs>
                    <circle
                      cx="60"
                      cy="60"
                      r="42"
                      fill="none"
                      stroke="url(#aboutRingGrad)"
                      strokeWidth="6"
                    />
                    <circle cx="46" cy="46" r="10" fill="#32e5f2" />
                    <circle cx="96" cy="24" r="3.5" fill="#75f0f5" />
                  </svg>
                </div>
              </div>

              <div className="relative z-10 border-t border-white/10 pt-5 text-center">
                <p className="font-mono text-xs uppercase tracking-widest text-brand-soft">
                  Webzo Tech Lab
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Remote-first engineering studio built for speed &amp; ownership.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Key-Value Table */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <span className="inline-block h-1 w-8 rounded-full bg-brand-primary" aria-hidden="true" />
            <h2 className="mt-3 text-display-md font-extrabold tracking-tight text-text-primary">
              WEBZO at a glance
            </h2>

            <dl className="mt-6 divide-y divide-border-subtle border-y border-border-subtle">
              {GLANCE_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <dt className="flex items-center gap-2.5 text-sm font-medium text-text-muted sm:col-span-5">
                      <Icon className="h-4 w-4 text-brand-accessible" aria-hidden="true" />
                      <span>{item.label}</span>
                    </dt>
                    <dd className="text-sm font-semibold text-text-primary sm:col-span-7">
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-brand-accessible underline decoration-brand-primary/40 underline-offset-4 transition-colors hover:text-brand-bright"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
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
              <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                Have a product in mind?
              </h2>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                We reply within 2 business hours.
              </p>
            </div>

            <div className="relative z-10 mt-6 shrink-0 sm:mt-0">
              <Button to="/start-project" size="lg">
                <span>Let&apos;s talk</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>
    </PageTransition>
  );
}
