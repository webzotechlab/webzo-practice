import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Code2,
  Compass,
  FileText,
  Home,
  Layers,
  MessageSquareMore,
  Play,
  RefreshCw,
  Rocket,
} from 'lucide-react';
import { processFaqs, processSteps, sprintCadence } from '../data/process';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/animations/Reveal';
import { MistyLakeBackdrop } from '../components/process/ProcessVisuals';
import { InteractiveLogoParticles } from '../components/home/InteractiveLogoParticles';
import { EditorialCard } from '../components/common/EditorialCard';

const SPRINT_ICONS = [CalendarCheck, RefreshCw, FileText, Play];
const STAGE_ICONS = [Compass, Layers, Code2, Rocket];

export default function Process() {
  // Default to step 04 (Deployment & Scaling) as active
  const [activeIndex, setActiveIndex] = useState(3);
  // Default to first FAQ ("How much does a project cost?") open
  const [openFaqId, setOpenFaqId] = useState(processFaqs[0]?.id || 'cost');
  const prefersReducedMotion = useReducedMotion();
  const stepsListRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: stepsListRef,
    offset: ['start 65%', 'end 78%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    mass: 0.25,
    restDelta: 0.001,
  });

  const logoPathLength = useTransform(smoothProgress, [0, 1], [0.25, 1]);
  const logoRingRotate = useTransform(smoothProgress, [0, 1], [0, 360]);
  const logoDotRotate = useTransform(smoothProgress, [0, 1], [0, 360]);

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

          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="md:col-span-7 lg:col-span-7">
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

      {/* 4-Stage Sticky Scroll-Logo + Vertical Timeline */}
      <section
        id="process-stepper"
        className="relative py-16 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-16 h-80 w-80 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(9, 202, 219, 0.12) 0%, rgba(9, 202, 219, 0) 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 left-0 h-80 w-80 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(50, 229, 242, 0.1) 0%, rgba(9, 202, 219, 0) 70%)',
          }}
        />

        <Container className="relative">
          <div className="grid items-start gap-12 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-12">
            {/* Left Sticky Column: Scroll-Driven Webzo Logo on top + Heading below */}
            <div className="md:sticky md:top-28 lg:sticky lg:top-28 md:col-span-5 lg:col-span-5">
              {/* Scroll-Reactive Webzo Logo Ring + Orbiting Dot */}
              <div className="mb-10 flex items-center justify-center lg:justify-start">
                <div className="relative flex h-60 w-60 items-center justify-center sm:h-64 sm:w-64">
                  {/* Soft radial cyan glow (pure gradient, zero blur filter) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(9, 202, 219, 0.18) 0%, rgba(9, 202, 219, 0) 68%)',
                    }}
                  />
                  <motion.div
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: [0.9, 1.08, 0.9], opacity: [0.2, 0.45, 0.2] }
                    }
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="pointer-events-none absolute inset-10 rounded-full bg-brand-primary/25 blur-2xl"
                  />

                  {/* Scroll-driven Webzo Logo: Step 1 start & Step 4 end match Webzo mark */}
                  <svg
                    viewBox="0 0 240 240"
                    className="h-full w-full overflow-visible will-change-transform"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="process-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#32e5f2" />
                        <stop offset="100%" stopColor="#087f8c" />
                      </linearGradient>
                    </defs>

                    {/* Subtle track ring */}
                    <circle
                      cx="120"
                      cy="120"
                      r="90"
                      fill="none"
                      stroke="var(--border-subtle)"
                      strokeWidth="12"
                      strokeOpacity="0.45"
                    />

                    {/* Outer ring: rotates 0 -> 360 and closes 0.25 -> 1 */}
                    <motion.g
                      style={{
                        originX: '120px',
                        originY: '120px',
                        rotate: prefersReducedMotion ? 0 : logoRingRotate,
                      }}
                    >
                      <motion.circle
                        cx="120"
                        cy="120"
                        r="90"
                        fill="none"
                        stroke="url(#process-logo-grad)"
                        strokeWidth="14"
                        strokeLinecap="round"
                        style={{
                          pathLength: prefersReducedMotion ? 1 : logoPathLength,
                        }}
                      />
                    </motion.g>

                    {/* Inner dot: orbits 0 -> 360 back to upper-left Webzo position */}
                    <motion.g
                      style={{
                        originX: '120px',
                        originY: '120px',
                        rotate: prefersReducedMotion ? 0 : logoDotRotate,
                      }}
                    >
                      <circle
                        cx="86.25"
                        cy="86.25"
                        r="22"
                        fill="url(#process-logo-grad)"
                      />
                    </motion.g>
                  </svg>

                  {/* Active stage pill in bottom-right of ring */}
                  <div className="absolute -bottom-1 right-2 rounded-full border border-border-cyan/60 bg-bg-card/95 px-3 py-1 font-mono text-xs font-semibold text-brand-accessible shadow-sm">
                    Stage {processSteps[activeIndex]?.step} / 04
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-border-cyan/60 bg-bg-card/95 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-brand-accessible shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
                04 • Process
              </span>

              <h2 className="mt-4 text-display-md font-extrabold tracking-tight text-text-primary sm:text-4xl">
                Four stages.
                <span className="block text-gradient-cyan">Clear sign-off.</span>
              </h2>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-text-secondary sm:text-base">
                You see progress every sprint on a live preview link, and sign off each stage before we move on.
              </p>
            </div>

            {/* Right Column: Vertical 4-Step Spine Timeline */}
            <div
              ref={stepsListRef}
              role="tablist"
              aria-label="Process stages"
              className="relative pl-8 sm:pl-10 md:col-span-7 lg:col-span-7"
            >
              {/* Vertical base track + scroll-driven cyan fill */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 left-3 top-6 w-0.5 overflow-hidden bg-border-subtle sm:left-4"
              >
                <motion.div
                  className="h-full w-full origin-top rounded-full bg-gradient-to-b from-brand-bright via-brand-primary to-brand-dark will-change-transform"
                  style={{ scaleY: prefersReducedMotion ? 1 : smoothProgress }}
                />
              </div>

              <div className="space-y-6">
                {processSteps.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx <= activeIndex;
                  const StageIcon = STAGE_ICONS[idx] || Compass;

                  return (
                    <motion.button
                      key={stage.step}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectStage(idx)}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.01 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.995 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeOut' }}
                      onViewportEnter={() => {
                        if (!prefersReducedMotion) setActiveIndex(idx);
                      }}
                      className="group relative block w-full text-left focus:outline-none"
                    >
                      {/* Timeline node dot on the left spine */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-8 z-10 flex h-4 w-4 items-center justify-center sm:-left-[30px]"
                      >
                        <span
                          className={`relative flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                            isActive
                              ? 'scale-125 border-brand-bright bg-[#0b1014] shadow-[0_0_14px_rgba(9,202,219,0.8)]'
                              : isPassed
                              ? 'border-brand-primary bg-brand-primary/35'
                              : 'border-border-subtle bg-bg-card group-hover:border-brand-primary/70'
                          }`}
                        >
                          {isActive && !prefersReducedMotion && (
                            <motion.span
                              aria-hidden="true"
                              animate={{ scale: [0.8, 1.8], opacity: [0.65, 0] }}
                              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                              className="absolute inset-[-4px] rounded-full border border-brand-bright"
                            />
                          )}
                          {isActive && (
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-bright" />
                          )}
                        </span>
                      </span>

                      {/* Stage Card (lightweight GPU compositing for 60fps scroll) */}
                      <div
                        className={`relative overflow-hidden rounded-3xl border p-6 transition-[border-color,background-color,box-shadow] duration-200 sm:p-7 ${
                          isActive
                            ? 'border-border-cyan/80 bg-bg-card/95 shadow-[0_14px_36px_-14px_rgba(9,202,219,0.22)]'
                            : 'border-border-subtle/80 bg-bg-card/75 hover:border-border-cyan/50 hover:bg-bg-card/90'
                        }`}
                      >
                        {isActive && !prefersReducedMotion && (
                          <motion.div
                            aria-hidden="true"
                            animate={{ x: ['-120%', '320%'] }}
                            transition={{
                              duration: 3.2,
                              repeat: Infinity,
                              repeatDelay: 1.6,
                              ease: 'easeInOut',
                            }}
                            className="pointer-events-none absolute inset-y-0 left-0 z-0 w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-brand-primary/[0.08] to-transparent"
                          />
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
                                isActive
                                  ? 'border-brand-primary/80 bg-gradient-to-br from-[#0f2537] to-[#087f8c] text-brand-bright shadow-cyan-glow'
                                  : 'border-border-cyan/40 bg-bg-secondary/80 text-brand-accessible group-hover:border-brand-primary/60'
                              }`}
                            >
                              <StageIcon className="h-5 w-5" aria-hidden="true" />
                            </span>

                            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-accessible">
                              {stage.step} • {stage.durationTag}
                            </span>
                          </div>
                        </div>

                        <h3 className="mt-4 text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                          {stage.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-text-secondary sm:text-base">
                          {stage.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {stage.receives.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle/80 bg-bg-secondary/75 px-3 py-1 text-xs text-text-secondary"
                            >
                              <Check className="h-3 w-3 text-brand-accessible" aria-hidden="true" />
                              <span>{item}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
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

          <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sprintCadence.map((item, idx) => {
              const Icon = SPRINT_ICONS[idx] || CalendarCheck;
              return (
                <Reveal key={item.day} delay={idx * 0.06}>
                  <EditorialCard
                    item={{ ...item, tag: item.day, icon: Icon }}
                    index={idx}
                    numberStyle="gradient"
                  />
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
          <div className="grid gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-12">
            {/* Left heading column */}
            <div className="md:col-span-4 lg:col-span-4">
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
            <div className="space-y-3 md:col-span-8 lg:col-span-8">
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
