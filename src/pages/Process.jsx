import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock,
  FileText,
  Home,
  MessageSquareMore,
  Play,
  RefreshCw,
} from 'lucide-react';
import { processFaqs, processSteps, sprintCadence } from '../data/process';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
// import { Button } from '../components/ui/Button';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/animations/Reveal';
import {
  MistyLakeBackdrop,
  Stage3DIllustration,
} from '../components/process/ProcessVisuals';
import { InteractiveLogoParticles } from '../components/home/InteractiveLogoParticles';

const SPRINT_ICONS = [CalendarCheck, RefreshCw, FileText, Play];

export default function Process() {
  // Default to step 04 (Deployment & Scaling) as active
  const [activeIndex, setActiveIndex] = useState(3);
  // Default to first FAQ ("How much does a project cost?") open
  const [openFaqId, setOpenFaqId] = useState(processFaqs[0]?.id || 'cost');
  const prefersReducedMotion = useReducedMotion();

  const activeStage = processSteps[activeIndex] || processSteps[3];
  const progressPercent = (activeIndex / (processSteps.length - 1)) * 100;

  const handleSelectStage = (idx) => {
    setActiveIndex(idx);
  };

  const scrollToStepper = (idx) => {
    setActiveIndex(idx);
    const el = document.getElementById('process-stepper');
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <PageTransition>
      <Seo
        title="Process"
        path="/process"
        description="From idea to production in four stages: Discovery & Architecture, UI/UX Prototyping, Agile Engineering, and Deployment & Scaling."
      />

      {/* Hero: Misty lake backdrop + tech grid + circular orbit graphic */}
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
            <span className="font-medium text-text-primary">Process</span>
          </nav>

          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h1 className="text-display-xl font-extrabold tracking-tight text-text-primary">
                From idea to
                <span className="block text-gradient-cyan">production</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                Four stages. You sign off each one before we move on.
              </p>

              {/* Quick stage pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {processSteps.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => scrollToStepper(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-brand-primary bg-brand-primary/15 text-brand-accessible shadow-sm'
                          : 'border-border-cyan/50 bg-bg-card/75 text-text-secondary shadow-sm hover:border-brand-primary hover:text-brand-accessible'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-bold text-brand-accessible">
                        {stage.step}
                      </span>
                      <span>{stage.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Webzo interactive particle logo matching Home & Services hero */}
            <div className="flex items-center justify-center lg:col-span-5">
              <InteractiveLogoParticles />
            </div>
          </div>
        </Container>
      </section>

      {/* Process Stepper + Stage Detail Card */}
      <section id="process-stepper" className="relative py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-brand-primary/10 blur-[100px]"
        />

        <Container className="relative">
          {/* 4-Step Connected Stepper */}
          <div className="relative mx-auto max-w-4xl">
            {/* Desktop connecting track */}
            <div
              aria-hidden="true"
              className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-0.5 bg-border-subtle sm:block"
            >
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-brand-dark via-brand-primary to-brand-bright"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeOut' }}
              />
            </div>

            <div
              role="tablist"
              aria-label="Process stages"
              className="relative grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-2"
            >
              {processSteps.map((stage, idx) => {
                const isActive = idx === activeIndex;
                const isCompleted = idx < activeIndex;

                return (
                  <button
                    key={stage.step}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`stage-panel-${stage.step}`}
                    onClick={() => handleSelectStage(idx)}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    <div className="relative flex h-12 w-12 items-center justify-center">
                      {isActive && !prefersReducedMotion && (
                        <motion.span
                          layoutId="stepper-active-halo"
                          className="absolute -inset-1.5 rounded-full bg-brand-primary/25 blur-sm"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        />
                      )}
                      <span
                        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border font-mono text-sm font-bold transition-all duration-200 ${
                          isActive
                            ? 'border-brand-primary bg-gradient-to-br from-brand-bright to-brand-primary text-[#0b1014] shadow-cyan-glow'
                            : isCompleted
                              ? 'border-brand-primary/70 bg-bg-card text-brand-accessible shadow-sm group-hover:border-brand-primary'
                              : 'border-border-cyan/50 bg-bg-card/80 text-text-secondary backdrop-blur-md group-hover:border-brand-primary group-hover:text-brand-accessible'
                        }`}
                      >
                        {stage.step}
                      </span>
                    </div>

                    <span
                      className={`mt-3 text-xs font-semibold leading-snug transition-colors sm:text-sm ${
                        isActive
                          ? 'text-text-primary'
                          : 'text-text-secondary group-hover:text-text-primary'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage Detail Card */}
          <div className="mx-auto mt-10 max-w-5xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.step}
                id={`stage-panel-${activeStage.step}`}
                role="tabpanel"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: 'easeOut' }}
                className="relative overflow-hidden rounded-3xl border border-border-cyan/60 bg-bg-card/80 p-6 shadow-card-elevated backdrop-blur-xl sm:p-9"
              >
                {/* Top specular glass highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-bright/60 to-transparent"
                />

                <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Left: Stage description + 3D visual */}
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-6">
                    <Stage3DIllustration step={activeStage.step} />

                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border-cyan/60 bg-brand-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-accessible">
                        Stage {activeStage.step}
                      </span>
                      <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-text-primary sm:text-[1.65rem]">
                        {activeStage.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                        {activeStage.description}
                      </p>
                    </div>
                  </div>

                  {/* Right: "You receive" checklist + duration tag */}
                  <div className="rounded-2xl border border-border-cyan/40 bg-bg-secondary/70 p-5 backdrop-blur-md sm:p-6 lg:col-span-6">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
                      You receive
                    </p>

                    <ul className="mt-4 space-y-3">
                      {activeStage.receives.map((item, idx) => (
                        <motion.li
                          key={item}
                          initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.22,
                            delay: prefersReducedMotion ? 0 : idx * 0.05,
                          }}
                          className="flex items-start gap-3 text-sm font-medium text-text-primary sm:text-[15px]"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border-cyan bg-brand-primary/15 text-brand-accessible">
                            <Check className="h-3 w-3" aria-hidden="true" />
                          </span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle/80 pt-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border-cyan/60 bg-bg-card/85 px-3 py-1 font-mono text-xs font-medium text-brand-accessible shadow-sm">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{activeStage.durationTag}</span>
                      </span>

                      <Link
                        to="/start-project"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accessible transition-colors hover:text-brand-primary"
                      >
                        <span>Start with discovery</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Container>
      </section>

      {/* A Typical Sprint */}
      <section className="relative overflow-hidden border-t border-border-subtle bg-bg-secondary/60 py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-brand-primary/10 blur-[110px]"
        />

        <Container className="relative">
          <Reveal>
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
                <span className="h-px w-6 bg-brand-primary" aria-hidden="true" />
                Sprint Cadence
              </p>
              <h2 className="mt-2 text-display-md font-bold text-text-primary">
                A typical sprint
              </h2>
              <p className="mt-2 text-sm text-text-secondary sm:text-base">
                Rhythmic, never hard to reach.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sprintCadence.map((item, idx) => {
              const Icon = SPRINT_ICONS[idx] || CalendarCheck;
              return (
                <Reveal key={item.day} delay={idx * 0.06}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border-cyan/45 bg-bg-card/80 p-6 shadow-sm backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/80 hover:shadow-cyan-glow">
                    {/* Top cyan accent bar */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-primary/80 via-brand-bright to-brand-dark/60 opacity-75 transition-opacity group-hover:opacity-100"
                    />

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-brand-accessible">
                        {item.day}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-cyan/50 bg-brand-primary/10 text-brand-accessible transition-transform duration-200 group-hover:scale-105">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Common Questions (FAQ Accordion) */}
      <section className="relative overflow-hidden border-t border-border-subtle py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-brand-primary/10 blur-[110px]"
        />

        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left heading column */}
            <div className="lg:col-span-4">
              <Reveal>
                <h2 className="text-display-md font-bold tracking-tight text-text-primary">
                  Common questions
                </h2>
                <div className="mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-brand-primary to-brand-bright" />
                <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                  Everything you need to know about pricing, timelines, ownership, and how we collaborate.
                </p>
                <div className="mt-6">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accessible transition-colors hover:text-brand-primary"
                  >
                    <span>Ask a specific question</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right FAQ accordion */}
            <div className="space-y-3 lg:col-span-8">
              {processFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const btnId = `process-faq-btn-${faq.id}`;
                const panelId = `process-faq-panel-${faq.id}`;

                return (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border backdrop-blur-xl transition-all duration-200 ${
                      isOpen
                        ? 'border-border-cyan/80 bg-bg-card/85 shadow-sm'
                        : 'border-border-subtle/80 bg-bg-card/55 hover:border-border-cyan/50 hover:bg-bg-card/75'
                    }`}
                  >
                    <h3>
                      <button
                        id={btnId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        className="flex min-h-[58px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-text-primary transition-colors hover:text-brand-accessible sm:px-6 sm:text-base"
                      >
                        <span>{faq.question}</span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                            isOpen
                              ? 'border-border-cyan bg-brand-primary/15 text-brand-accessible'
                              : 'border-border-subtle bg-bg-secondary/60 text-text-secondary'
                          }`}
                          aria-hidden="true"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={btnId}
                          initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary sm:px-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Bottom Frosted-Glass CTA Banner */}
      <section className="border-t border-border-subtle bg-bg-secondary/60 py-14 sm:py-16">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border-cyan/60 bg-gradient-to-r from-brand-primary/15 via-bg-card/85 to-brand-bright/20 p-7 shadow-sm backdrop-blur-xl sm:p-10">
              {/* Subtle wave accent */}
              <svg
                viewBox="0 0 1200 240"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
              >
                <path
                  d="M0,160 C320,230 620,90 960,150 C1080,170 1150,140 1200,120 L1200,240 L0,240 Z"
                  fill="#09cadb"
                  fillOpacity="0.22"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold text-text-primary sm:text-2xl">
                    Have a product in mind?
                  </h2>
                  <p className="mt-1 text-sm text-text-secondary sm:text-base">
                    We reply within 2 business hours.
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <Button to="/start-project" size="lg">
                    <span>Let&apos;s talk</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <span
                    aria-hidden="true"
                    className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-border-cyan/60 bg-bg-card/85 text-brand-accessible shadow-sm sm:inline-flex"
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
