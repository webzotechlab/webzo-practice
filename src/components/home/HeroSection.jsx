import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  GitBranch,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { services } from '../../data/services';
import { siteConfig } from '../../data/siteConfig';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { CountUp } from '../animations/CountUp';

const ROTATING_WORDS = ['websites', 'mobile apps', 'SaaS platforms', 'AI tools'];

const HERO_STATS = [
  {
    label: 'Services',
    value: services.length,
    suffix: '',
    detail: 'Web, mobile, SaaS & AI',
    icon: Layers,
    duration: 1300,
    highlight: false,
  },
  {
    label: 'Reply time',
    value: siteConfig.replyTimeHours,
    suffix: ' hrs',
    detail: 'Mon–Sat, 9 AM–6 PM IST',
    icon: Clock,
    duration: 1400,
    highlight: false,
  },
  {
    label: 'Free bug fixes',
    value: siteConfig.bugFixDays,
    suffix: ' days',
    detail: 'Included after launch',
    icon: ShieldCheck,
    duration: 1550,
    highlight: false,
  },
  {
    label: 'Code ownership',
    value: 100,
    suffix: '%',
    detail: 'Yours to own & scale',
    icon: Code2,
    duration: 1700,
    highlight: true,
  },
];

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(ROTATING_WORDS[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentWord = ROTATING_WORDS[wordIndex];
    let delay = isDeleting ? 45 : 75;

    if (!isDeleting && charCount === currentWord.length) {
      delay = 1800;
    } else if (isDeleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentWord.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentWord.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [wordIndex, charCount, isDeleting, prefersReducedMotion]);

  const typedWord = ROTATING_WORDS[wordIndex].slice(0, charCount);

  return (
    <section className="relative overflow-hidden pb-16 pt-12 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
      {/* Subtle radial glow & technical grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-36 left-1/3 h-[480px] w-[760px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(9, 202, 219, 0.35) 0%, rgba(9, 202, 219, 0) 70%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-24 hidden h-[360px] w-[420px] rounded-full opacity-20 blur-3xl lg:block"
        style={{
          background:
            'radial-gradient(circle, rgba(50, 229, 242, 0.28) 0%, rgba(9, 202, 219, 0) 70%)',
        }}
        aria-hidden="true"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & CTAs */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border-cyan bg-bg-card/85 px-3.5 py-1.5 font-mono text-xs text-brand-accessible shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-brand-accessible" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </div>

            <h1 className="text-display-xl font-extrabold text-text-primary">
              <span className="sr-only">
                We build websites, mobile apps, SaaS platforms, and AI tools, engineered to last.
              </span>
              <span aria-hidden="true">
                We build
                <span className="block">
                  {prefersReducedMotion ? (
                    <span className="text-gradient-cyan">websites</span>
                  ) : (
                    <span aria-live="off" className="text-gradient-cyan">
                      {typedWord}
                      <span
                        className="ml-0.5 inline-block h-[0.85em] w-[3px] translate-y-[0.06em] animate-pulse bg-brand-accessible"
                        aria-hidden="true"
                      />
                    </span>
                  )}
                  <span>,</span>
                </span>
                engineered to last.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              Web platforms, SaaS, mobile apps and AI automation. Fast, reliable and yours to own.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button to="/start-project" size="lg">
                <span>Get a Free Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/work" variant="secondary" size="lg">
                Explore Our Work
              </Button>
            </div>
          </div>

          {/* Right column: Floating engineering showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md rounded-2xl bg-gradient-to-b from-border-cyan via-border-subtle to-border-subtle p-px shadow-card-elevated">
              <div className="rounded-[15px] bg-bg-card/95 p-5 backdrop-blur sm:p-6">
                {/* Top window bar */}
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-accessible">
                      <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-medium text-text-secondary">
                      production-pipeline.yml
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-status-success/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-status-success">
                    <span className="h-1.5 w-1.5 rounded-full bg-status-success" aria-hidden="true" />
                    Ready
                  </span>
                </div>

                {/* Code/Pipeline preview lines */}
                <div className="mt-4 space-y-2.5 font-mono text-xs text-text-secondary">
                  <div className="flex items-center justify-between rounded-xl border border-border-subtle/70 bg-bg-secondary px-3.5 py-2.5">
                    <span>01. lint &amp; typecheck</span>
                    <span className="text-status-success">0 errors</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border-subtle/70 bg-bg-secondary px-3.5 py-2.5">
                    <span>02. accessibility audit</span>
                    <span className="text-brand-accessible">WCAG AA</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-border-subtle/70 bg-bg-secondary px-3.5 py-2.5">
                    <span>03. bundle &amp; edge deploy</span>
                    <span className="text-text-primary">verified</span>
                  </div>
                </div>

                {/* Floating cards: stacked cleanly on mobile, side-by-side on sm+ */}
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:mt-6">
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-xl border border-border-cyan bg-bg-elevated p-3.5 shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-status-success" aria-hidden="true" />
                      <span className="text-xs font-semibold text-text-primary">Build passed</span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-text-muted">
                      main &bull; all checks green
                    </p>
                  </motion.div>

                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="rounded-xl border border-border-subtle bg-bg-elevated p-3.5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-primary">
                        <GitBranch className="h-3.5 w-3.5 text-brand-accessible" aria-hidden="true" />
                        Sprint 06
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-brand-accessible">
                        85%
                      </span>
                    </div>
                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-bg-secondary">
                      <motion.div
                        initial={{ width: prefersReducedMotion ? '85%' : '15%' }}
                        animate={{ width: '85%' }}
                        transition={{ duration: prefersReducedMotion ? 0 : 1.1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-bright"
                      />
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-card stats strip */}
        <dl className="mt-14 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {HERO_STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.4,
                  delay: prefersReducedMotion ? 0 : idx * 0.08,
                }}
                className="group relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-card/85 p-4 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-border-cyan hover:shadow-card-elevated sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-xs font-medium text-text-muted sm:text-sm">
                    {stat.label}
                  </dt>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-brand-accessible transition-colors group-hover:border-border-cyan group-hover:bg-brand-primary/10">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <dd
                  className={`mt-3 font-mono text-2xl font-extrabold sm:text-3xl ${
                    stat.highlight ? 'text-gradient-cyan' : 'text-text-primary'
                  }`}
                >
                  <CountUp
                    end={stat.value}
                    duration={stat.duration}
                    delay={200 + idx * 160}
                    suffix={stat.suffix}
                    triggerOnMount
                  />
                </dd>

                <p className="mt-1.5 text-xs text-text-secondary">{stat.detail}</p>
              </motion.div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}
