import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, Gauge, Layers, TrendingUp } from 'lucide-react';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';

const TABS = [
  {
    id: 'speed',
    label: 'Speed',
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

function TabVisual({ type, reducedMotion }) {
  if (type === 'gauge') {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary p-6">
        <svg viewBox="0 0 160 100" className="w-44" aria-hidden="true">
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
            stroke="var(--brand-accessible)"
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ pathLength: reducedMotion ? 0.92 : 0.1 }}
            animate={{ pathLength: 0.92 }}
            transition={{ duration: reducedMotion ? 0 : 0.8, ease: 'easeOut' }}
          />
        </svg>
        <p className="mt-2 font-mono text-2xl font-bold text-text-primary">95+</p>
        <p className="font-mono text-xs text-text-muted">Performance target</p>
      </div>
    );
  }

  if (type === 'bars') {
    const heights = [38, 56, 72, 92];
    return (
      <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-bg-secondary p-6">
        <div className="flex h-28 items-end justify-center gap-4">
          {heights.map((h, i) => (
            <motion.div
              key={h}
              initial={{ height: reducedMotion ? `${h}%` : '15%' }}
              animate={{ height: `${h}%` }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : i * 0.08 }}
              className="w-8 rounded-t-md bg-gradient-to-t from-brand-dark to-brand-primary"
            />
          ))}
        </div>
        <p className="mt-4 text-center font-mono text-xs text-text-muted">
          Modular throughput &bull; zero bottlenecks
        </p>
      </div>
    );
  }

  if (type === 'sprint') {
    const items = [
      { label: 'Auth & Roles', state: 'Done' },
      { label: 'Billing API', state: 'In Review' },
      { label: 'Staging Deploy', state: 'Live' },
    ];
    return (
      <div className="space-y-2.5 rounded-xl border border-border-subtle bg-bg-secondary p-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
          Sprint Board
        </p>
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={reducedMotion ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, delay: reducedMotion ? 0 : i * 0.08 }}
            className="flex items-center justify-between rounded-lg border border-border-subtle bg-bg-card px-3.5 py-2.5 text-xs"
          >
            <span className="font-medium text-text-primary">{item.label}</span>
            <span className="rounded-full bg-brand-primary/10 px-2.5 py-0.5 font-mono text-[11px] text-brand-accessible">
              {item.state}
            </span>
          </motion.div>
        ))}
      </div>
    );
  }

  // clock
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary p-6">
      <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-brand-accessible bg-bg-card">
        <motion.div
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute h-8 w-0.5 origin-bottom -translate-y-4 rounded bg-brand-accessible"
        />
        <span className="h-2.5 w-2.5 rounded-full bg-brand-primary" />
      </div>
      <p className="mt-3 font-mono text-lg font-bold text-text-primary">&le; 2 hrs</p>
      <p className="font-mono text-xs text-text-muted">Business-hours reply</p>
    </div>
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
        className="rounded-2xl border border-border-subtle bg-bg-card p-4 sm:p-6 lg:p-8"
      >
        {/* Tablist */}
        <div
          role="tablist"
          aria-label="How we work principles"
          className="grid grid-cols-2 gap-2 border-b border-border-subtle pb-4 sm:grid-cols-4 sm:gap-3"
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
                className={`relative flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-xl border px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isSelected
                    ? 'border-border-cyan bg-brand-primary/10 text-brand-accessible'
                    : 'border-border-subtle bg-bg-secondary/60 text-text-secondary hover:text-text-primary'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{tab.label}</span>

                {isSelected && shouldAutoRotate && (
                  <motion.span
                    key={`progress-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_ROTATE_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-primary"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Fixed-height tabpanel per breakpoint to prevent layout shift */}
        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          tabIndex={0}
          className="mt-6 grid min-h-[380px] items-center gap-8 focus:outline-none sm:min-h-[300px] lg:min-h-[260px] lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <h3 className="text-xl font-bold text-text-primary sm:text-2xl">
              {activeTab.heading}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
              {activeTab.description}
            </p>
            <ul className="mt-5 space-y-2.5">
              {activeTab.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-text-primary">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-accessible"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <TabVisual type={activeTab.visual} reducedMotion={prefersReducedMotion} />
          </div>
        </div>
      </div>
    </Section>
  );
}
