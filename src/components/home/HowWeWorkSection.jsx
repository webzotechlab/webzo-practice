import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, Gauge, Layers, TrendingUp } from 'lucide-react';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';

const TABS = [
  {
    id: 'speed',
    label: 'Speed',
    step: '01',
    visualTag: 'Core Web Vitals',
    icon: Gauge,
    heading: 'Fast by default, from first byte to interaction',
    description:
      'We keep bundles lean, optimize critical rendering paths, and ship clean architecture so pages respond immediately.',
    bullets: [
      'Code-split routes and lazy-loaded heavy sections',
      'Lean dependencies with zero bloated UI frameworks',
      'Core Web Vitals verified before every release',
    ],
    visual: 'gauge',
  },
  {
    id: 'scale',
    label: 'Built to Scale',
    step: '02',
    visualTag: 'System Architecture',
    icon: TrendingUp,
    heading: 'Structured codebases that grow with your roadmap',
    description:
      'Modular components, typed APIs, and automated CI checks mean new features never break existing workflows.',
    bullets: [
      'Clear separation between data, UI, and business logic',
      'Stateless services and caching ready for traffic spikes',
      'Clean repositories with handover documentation',
    ],
    visual: 'bars',
  },
  {
    id: 'weekly',
    label: 'Weekly Progress',
    step: '03',
    visualTag: 'Sprint Cadence',
    icon: Layers,
    heading: 'Visible momentum every single week',
    description:
      'No disappearing for months. You get weekly staging links, concise sprint notes, and direct access to the builders.',
    bullets: [
      'Weekly staging deployments you can test live',
      'Async updates and clear milestone tracking',
      'Early course-corrections without surprise costs',
    ],
    visual: 'sprint',
  },
  {
    id: 'support',
    label: 'Support',
    step: '04',
    visualTag: 'SLA & Care',
    icon: Clock,
    heading: 'Responsive communication and post-launch care',
    description:
      'We reply within 2 business hours during working days and stand behind every launch with 30 days of free bug fixes.',
    bullets: [
      'Replies within 2 business hours (Mon–Sat, 9 AM–6 PM IST)',
      '30 days of free bug fixes included after launch',
      'Smooth handover or ongoing retainer options',
    ],
    visual: 'clock',
  },
];

const AUTO_ROTATE_MS = 5000;

function VisualFrame({ tag, children }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-gradient-to-br from-bg-secondary via-bg-secondary to-brand-primary/5 p-5 shadow-inner sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          {tag}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-brand-accessible">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-primary" />
          Active
        </span>
      </div>
      {children}
    </div>
  );
}

function TabVisual({ type, tag, reducedMotion }) {
  if (type === 'gauge') {
    return (
      <VisualFrame tag={tag}>
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 160 100" className="w-44 drop-shadow-sm" aria-hidden="true">
            <defs>
              <linearGradient id="howWeWorkGauge" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--brand-dark)" />
                <stop offset="100%" stopColor="var(--brand-primary)" />
              </linearGradient>
            </defs>
            <path
              d="M 20 85 A 60 60 0 0 1 140 85"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <motion.path
              d="M 20 85 A 60 60 0 0 1 140 85"
              fill="none"
              stroke="url(#howWeWorkGauge)"
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: reducedMotion ? 0.94 : 0.1 }}
              animate={{ pathLength: 0.94 }}
              transition={{ duration: reducedMotion ? 0 : 0.8, ease: 'easeOut' }}
            />
          </svg>
          <p className="-mt-2 font-mono text-3xl font-extrabold text-text-primary">95+</p>
          <p className="mt-0.5 font-mono text-xs text-text-muted">Lighthouse performance target</p>
          <div className="mt-4 grid w-full grid-cols-3 gap-2">
            {[
              { k: 'FCP', v: '< 0.8s' },
              { k: 'LCP', v: '< 1.2s' },
              { k: 'CLS', v: '0.00' },
            ].map((m) => (
              <div
                key={m.k}
                className="rounded-lg border border-border-subtle bg-bg-card px-2 py-1.5 text-center"
              >
                <p className="font-mono text-[10px] text-text-muted">{m.k}</p>
                <p className="font-mono text-xs font-bold text-text-primary">{m.v}</p>
              </div>
            ))}
          </div>
        </div>
      </VisualFrame>
    );
  }

  if (type === 'bars') {
    const bars = [
      { h: 42, label: 'API' },
      { h: 60, label: 'UI' },
      { h: 78, label: 'CI' },
      { h: 94, label: 'Scale' },
    ];
    return (
      <VisualFrame tag={tag}>
        <div className="flex h-32 items-end justify-center gap-4 pt-2">
          {bars.map((bar, i) => (
            <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-2">
              <motion.div
                initial={{ height: reducedMotion ? `${bar.h}%` : '15%' }}
                animate={{ height: `${bar.h}%` }}
                transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : i * 0.08 }}
                className="w-9 rounded-t-lg bg-gradient-to-t from-brand-dark/80 via-brand-primary/80 to-brand-primary shadow-sm"
              />
              <span className="font-mono text-[11px] font-medium text-text-muted">
                {bar.label}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center font-mono text-xs text-text-muted">
          Modular throughput &bull; zero bottlenecks
        </p>
      </VisualFrame>
    );
  }

  if (type === 'sprint') {
    const items = [
      { label: 'Auth & Roles', state: 'Done', dot: 'bg-emerald-500' },
      { label: 'Billing API', state: 'In Review', dot: 'bg-amber-500' },
      { label: 'Staging Deploy', state: 'Live', dot: 'bg-brand-primary' },
    ];
    return (
      <VisualFrame tag={tag}>
        <div className="space-y-2.5">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={reducedMotion ? false : { opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : i * 0.08 }}
              className="flex items-center justify-between rounded-xl border border-border-subtle bg-bg-card px-3.5 py-2.5 text-xs shadow-sm"
            >
              <span className="flex items-center gap-2.5 font-medium text-text-primary">
                <span className={`h-2 w-2 rounded-full ${item.dot}`} />
                {item.label}
              </span>
              <span className="rounded-full border border-border-cyan/50 bg-brand-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-brand-accessible">
                {item.state}
              </span>
            </motion.div>
          ))}
        </div>
      </VisualFrame>
    );
  }

  // clock
  return (
    <VisualFrame tag={tag}>
      <div className="flex flex-col items-center justify-center py-2">
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-brand-accessible/70 bg-bg-card shadow-sm">
          <div className="absolute inset-1.5 rounded-full border border-dashed border-border-subtle" />
          <motion.div
            animate={reducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="absolute h-8 w-0.5 origin-bottom -translate-y-4 rounded bg-brand-accessible"
          />
          <span className="h-2.5 w-2.5 rounded-full bg-brand-primary shadow-sm" />
        </div>
        <p className="mt-3 font-mono text-xl font-extrabold text-text-primary">&le; 2 hrs</p>
        <p className="font-mono text-xs text-text-muted">Business-hours reply</p>
        <span className="mt-3 rounded-full border border-border-cyan/50 bg-brand-primary/10 px-3 py-1 font-mono text-[11px] font-medium text-brand-accessible">
          30 days free post-launch fixes
        </span>
      </div>
    </VisualFrame>
  );
}

export function HowWeWorkSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPausedPermanently, setIsAutoPausedPermanently] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const tabRefs = useRef([]);

  const shouldAutoRotate =
    !prefersReducedMotion && !isAutoPausedPermanently && !isHoveredOrFocused;

  useEffect(() => {
    if (!shouldAutoRotate) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TABS.length);
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoRotate]);

  const handleSelectTab = (index) => {
    setIsAutoPausedPermanently(true);
    setActiveIndex(index);
  };

  const handleKeyDown = (e, index) => {
    let nextIndex = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % TABS.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = TABS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      handleSelectTab(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  const activeTab = TABS[activeIndex];

  return (
    <Section id="how-we-work" ariaLabelledBy="how-we-work-heading">
      <SectionHeading
        id="how-we-work-heading"
        eyebrow="Engineering Standards"
        title="How We Work"
        description="Predictable delivery, clean architecture, and direct communication from day one."
      />

      <div
        onMouseEnter={() => setIsHoveredOrFocused(true)}
        onMouseLeave={() => setIsHoveredOrFocused(false)}
        onFocus={() => setIsHoveredOrFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setIsHoveredOrFocused(false);
          }
        }}
        className="relative overflow-hidden rounded-3xl border border-border-subtle bg-bg-card p-5 shadow-card sm:p-8 lg:p-10"
      >
        {/* Subtle ambient glow */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-primary/10 blur-3xl"
          aria-hidden="true"
        />

        {/* Segmented pill tablist */}
        <div
          role="tablist"
          aria-label="How we work principles"
          className="relative z-10 grid grid-cols-2 gap-1.5 rounded-2xl border border-border-subtle bg-bg-secondary/80 p-1.5 sm:grid-cols-4"
        >
          {TABS.map((tab, index) => {
            const Icon = tab.icon;
            const isSelected = index === activeIndex;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => handleSelectTab(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`relative flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible ${
                  isSelected
                    ? 'text-brand-accessible'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="how-we-work-active-tab"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 32,
                      duration: prefersReducedMotion ? 0 : undefined,
                    }}
                    className="absolute inset-0 rounded-xl border border-border-cyan/70 bg-bg-card shadow-sm"
                    aria-hidden="true"
                  />
                )}

                <span className="relative z-10 flex items-center gap-2 truncate">
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{tab.label}</span>
                </span>

                {isSelected && shouldAutoRotate && (
                  <motion.span
                    key={`progress-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ROTATE_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute bottom-0 left-2 right-2 z-10 h-0.5 rounded-full bg-brand-primary"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Smoothly animated tabpanel */}
        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          tabIndex={0}
          className="relative z-10 mt-7 focus:outline-none sm:mt-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="grid min-h-[360px] items-center gap-8 sm:min-h-[300px] lg:min-h-[260px] lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-border-cyan/60 bg-brand-primary/10 px-3 py-1 font-mono text-xs font-semibold text-brand-accessible">
                  <span>{activeTab.step}</span>
                  <span aria-hidden="true">/</span>
                  <span>{activeTab.label}</span>
                </span>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-text-primary sm:text-2xl">
                  {activeTab.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {activeTab.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {activeTab.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3 text-sm text-text-primary">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-brand-accessible">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <TabVisual
                  type={activeTab.visual}
                  tag={activeTab.visualTag}
                  reducedMotion={prefersReducedMotion}
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
