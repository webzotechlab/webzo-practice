import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Code2, Compass, Layers, Rocket } from 'lucide-react';
import { processSteps } from '../../data/process';
import { Section } from '../ui/Section';

const STEP_ICONS = [Compass, Layers, Code2, Rocket];

function ProcessStepRow({
  item,
  idx,
  isActive,
  isReached,
  prefersReducedMotion,
  onHoverStart,
  onHoverEnd,
}) {
  const rowRef = useRef(null);
  const Icon = STEP_ICONS[idx % STEP_ICONS.length];
  const isEven = idx % 2 === 1;

  // Smooth per-row scroll reveal & subtle parallax settle
  const { scrollYProgress: rowProgress } = useScroll({
    target: rowRef,
    offset: ['start 92%', 'center 58%'],
  });

  const smoothRow = useSpring(rowProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  const rowOpacity = useTransform(smoothRow, [0, 0.55, 1], [0.35, 0.85, 1]);
  const rowY = useTransform(smoothRow, [0, 1], [22, 0]);
  const rowScale = useTransform(smoothRow, [0, 1], [0.97, 1]);

  const iconCluster = (
    <div
      className={`flex items-center gap-3.5 ${
        isEven ? 'md:justify-start' : 'md:justify-end'
      }`}
    >
      {isEven && (
        <span
          className={`hidden h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-semibold transition-all duration-500 md:inline-flex ${
            isActive
              ? 'border-border-cyan bg-brand-primary/15 text-brand-accessible'
              : 'border-border-subtle bg-bg-card text-text-muted'
          }`}
        >
          {item.step}
        </span>
      )}

      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border transition-all duration-500 ease-out ${
          isActive
            ? 'scale-105 border-border-cyan bg-brand-primary text-[#0b1014] shadow-cyan-glow'
            : isReached
            ? 'border-border-cyan/50 bg-bg-elevated text-brand-accessible'
            : 'border-border-subtle bg-bg-card text-text-secondary'
        }`}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>

      {!isEven && (
        <span
          className={`hidden h-7 w-7 items-center justify-center rounded-full border font-mono text-[11px] font-semibold transition-all duration-500 md:inline-flex ${
            isActive
              ? 'border-border-cyan bg-brand-primary/15 text-brand-accessible'
              : 'border-border-subtle bg-bg-card text-text-muted'
          }`}
        >
          {item.step}
        </span>
      )}
    </div>
  );

  const contentBlock = (
    <div className={isEven ? 'md:text-right' : 'md:text-left'}>
      <div
        className={`mb-1 flex flex-wrap items-center gap-2 ${
          isEven ? 'md:justify-end' : 'md:justify-start'
        }`}
      >
        <span className="inline-flex items-center rounded-full border border-border-subtle bg-bg-main/60 px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-accessible md:hidden">
          Step {item.step}
        </span>
        <span className="font-mono text-xs text-brand-accessible">
          {item.duration}
        </span>
      </div>

      <h3 className="text-lg font-bold tracking-tight text-text-primary sm:text-xl">
        {item.title}
      </h3>

      <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
        {item.description}
      </p>

      <p className="mt-2.5 text-xs text-text-muted">
        <span className="font-medium text-text-secondary">Deliverable: </span>
        {item.deliverable}
      </p>
    </div>
  );

  return (
    <motion.div
      ref={rowRef}
      style={
        prefersReducedMotion
          ? undefined
          : {
              opacity: rowOpacity,
              y: rowY,
              scale: rowScale,
            }
      }
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="relative cursor-pointer rounded-3xl px-4 py-6 pl-14 md:grid md:grid-cols-[1fr_64px_1fr] md:items-center md:gap-4 md:px-8 md:py-7"
    >
      {/* Silky sliding active row highlight pill */}
      {isActive && (
        <motion.div
          layoutId={prefersReducedMotion ? undefined : 'active-process-row'}
          transition={{
            type: 'spring',
            stiffness: 220,
            damping: 28,
            mass: 0.8,
          }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl border border-border-cyan/60 bg-bg-card/85 shadow-[0_14px_40px_-12px_rgba(9,202,219,0.22),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md"
        />
      )}

      {/* Left side (desktop): Icon for odd rows, Content for even rows */}
      <div className="relative z-10 hidden md:block">
        {isEven ? contentBlock : iconCluster}
      </div>

      {/* Center timeline node */}
      <div className="absolute left-6 top-10 z-10 flex -translate-x-1/2 items-center justify-center md:static md:translate-x-0">
        <span
          className={`relative flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-500 ease-out ${
            isActive
              ? 'scale-110 border-brand-primary bg-bg-main shadow-[0_0_18px_rgba(9,202,219,0.75)]'
              : isReached
              ? 'border-brand-primary/70 bg-bg-card'
              : 'border-border-subtle bg-bg-main'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full transition-colors duration-500 ${
              isActive
                ? 'bg-brand-primary'
                : isReached
                ? 'bg-brand-accessible/70'
                : 'bg-border-subtle'
            }`}
          />
        </span>
      </div>

      {/* Right side (desktop): Content for odd rows, Icon for even rows */}
      <div className="relative z-10 hidden md:block">
        {isEven ? iconCluster : contentBlock}
      </div>

      {/* Mobile layout: Icon + Content stacked cleanly */}
      <div className="relative z-10 flex flex-col gap-4 md:hidden">
        {iconCluster}
        {contentBlock}
      </div>
    </motion.div>
  );
}

export function ProcessStepsSection() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [scrollActiveIndex, setScrollActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 68%', 'end 62%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.4,
    restDelta: 0.001,
  });

  const orbTop = useTransform(smoothProgress, [0, 1], ['0%', '100%']);
  const orbOpacity = useTransform(smoothProgress, [0, 0.04, 0.96, 1], [0, 1, 1, 0.35]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    const count = processSteps.length;
    const nextIndex = Math.min(
      count - 1,
      Math.max(0, Math.floor(latest * count))
    );
    setScrollActiveIndex(nextIndex);
  });

  const activeIndex = hoveredIndex !== null ? hoveredIndex : scrollActiveIndex;

  return (
    <Section
      id="process-steps"
      variant="secondary"
      ariaLabelledBy="process-steps-heading"
      className="relative overflow-hidden"
    >
      {/* Centered Header */}
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-widest text-text-secondary backdrop-blur-sm">
          <span className="text-text-muted">04</span>
          <span className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
          <span className="text-brand-accessible">Process</span>
        </div>

        <h2
          id="process-steps-heading"
          className="text-display-md font-bold tracking-tight text-text-primary"
        >
          Four Steps, No Surprises
        </h2>

        <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
          A transparent, milestone-driven process from initial architecture to production launch.
        </p>
      </div>

      {/* Alternating Vertical Timeline with Silky Scroll-Driven Beam & Traveling Orb */}
      <div ref={containerRef} className="relative mx-auto max-w-4xl">
        {/* Background vertical spine track */}
        <div
          aria-hidden="true"
          className="absolute bottom-12 left-6 top-12 w-[2px] -translate-x-1/2 bg-border-subtle md:left-1/2"
        >
          {/* Scroll-driven glowing progress beam */}
          <motion.div
            style={{
              scaleY: prefersReducedMotion ? 1 : smoothProgress,
              transformOrigin: 'top',
            }}
            className="h-full w-full bg-gradient-to-b from-brand-primary via-brand-bright to-brand-soft shadow-[0_0_14px_rgba(9,202,219,0.65)]"
          />

          {/* Traveling luminous spark orb at the tip of the scroll beam */}
          {!prefersReducedMotion && (
            <motion.div
              style={{ top: orbTop, opacity: orbOpacity }}
              className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <span className="block h-3.5 w-3.5 rounded-full bg-brand-bright shadow-[0_0_18px_4px_rgba(9,202,219,0.85)]" />
            </motion.div>
          )}
        </div>

        <div className="space-y-6 md:space-y-8">
          {processSteps.map((item, idx) => (
            <ProcessStepRow
              key={item.step}
              item={item}
              idx={idx}
              isActive={activeIndex === idx}
              isReached={idx <= activeIndex}
              prefersReducedMotion={prefersReducedMotion}
              onHoverStart={() => setHoveredIndex(idx)}
              onHoverEnd={() => setHoveredIndex(null)}
            />
          ))}
        </div>
      </div>

      {/* Bottom CTA link */}
      <div className="mt-12 text-center">
        <Link
          to="/process"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border-cyan/60 bg-bg-card/70 px-6 py-2.5 text-sm font-semibold text-brand-accessible backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-primary/10 hover:text-brand-bright"
        >
          <span>See the full process</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
