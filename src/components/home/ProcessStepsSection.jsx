import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { ArrowRight, Code2, Compass, Layers, Rocket } from 'lucide-react';
import { processSteps } from '../../data/process';
import { Section } from '../ui/Section';

const STEP_ICONS = [Compass, Layers, Code2, Rocket];

// Wide-arch cubic-bezier wave flowing top-left to bottom-right:
// Col 1 (150, 75), Col 2 (450, 335), Col 3 (750, 75), Col 4 (1050, 335)
// Inflections sit cleanly in the column gaps (x=300, 600, 900) so text never touches the line.
const WAVE_PATH =
  'M 20 55 C 60 65, 100 75, 150 75 C 265 75, 315 335, 450 335 C 585 335, 635 75, 750 75 C 865 75, 915 335, 1050 335 C 1115 335, 1150 345, 1180 365';

export function ProcessStepsSection() {
  const waveRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const { scrollYProgress } = useScroll({
    target: waveRef,
    offset: ['start 85%', 'center 45%'],
  });

  const smoothPath = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 22,
    mass: 0.45,
    restDelta: 0.001,
  });

  return (
    <Section
      id="process-steps"
      variant="secondary"
      ariaLabelledBy="process-steps-heading"
      className="relative overflow-hidden"
    >
      {/* Centered Header + Pill CTA */}
      <div className="mx-auto mb-12 max-w-2xl text-center lg:mb-16">
        <span className="mb-4 inline-flex items-center rounded-full border border-border-cyan/70 bg-bg-card/80 px-4 py-1 text-xs font-medium text-brand-accessible backdrop-blur-sm">
          How It Works
        </span>

        <h2
          id="process-steps-heading"
          className="text-display-md font-bold tracking-tight text-text-primary sm:text-4xl"
        >
          Four Steps, No Surprises
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-text-secondary sm:text-base">
          A transparent, milestone-driven process from initial architecture to production launch.
        </p>

        <div className="mt-6">
          <Link
            to="/process"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-brand-primary px-6 py-2.5 text-sm font-semibold text-[#0b1014] shadow-cyan-glow transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-bright"
          >
            <span>See the Full Process</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Desktop: Flowing Wavy Curved Timeline (lg+) */}
      <div ref={waveRef} className="relative mx-auto hidden max-w-6xl lg:block">
        <div className="relative h-[440px]">
          {/* Curved SVG Wave */}
          <svg
            viewBox="0 0 1200 440"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="process-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#087f8c" />
                <stop offset="50%" stopColor="#09cadb" />
                <stop offset="100%" stopColor="#32e5f2" />
              </linearGradient>
            </defs>

            {/* Muted base track */}
            <path
              d={WAVE_PATH}
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Scroll-driven glowing cyan curve */}
            <motion.path
              d={WAVE_PATH}
              fill="none"
              stroke="url(#process-wave-grad)"
              strokeWidth="3"
              strokeLinecap="round"
              style={{
                pathLength: prefersReducedMotion ? 1 : smoothPath,
                filter: 'drop-shadow(0 0 8px rgba(9, 202, 219, 0.45))',
              }}
            />
          </svg>

          {/* 4 Columns aligned to the wave crests & troughs */}
          <div className="relative z-10 grid h-full grid-cols-4 gap-8">
            {processSteps.map((item, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              const isCrest = idx % 2 === 0; // Steps 1 & 3 sit on upper crest
              const isHovered = hoveredIdx === idx;

              // Alternate directional entrance:
              // Odd steps (1, 3): left-to-right; Even steps (2, 4): top-to-bottom
              const initialMotion = prefersReducedMotion
                ? false
                : isCrest
                ? { opacity: 0, y: -28 }
                : { opacity: 0, x: -32 };

              return (
                <motion.div
                  key={item.step}
                  initial={initialMotion}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.55,
                    delay: prefersReducedMotion ? 0 : idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="group relative h-full"
                >
                  {/* Floating Icon Card anchored directly onto the wave */}
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ${
                      isCrest ? 'top-[17%]' : 'top-[76.1%]'
                    } ${isHovered ? 'scale-110' : ''}`}
                  >
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-bg-card transition-all duration-300 ${
                        isHovered
                          ? 'border-brand-primary text-brand-primary shadow-cyan-glow'
                          : 'border-border-cyan/60 text-brand-accessible shadow-card-elevated'
                      }`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Step Content + Soft Watermark Number (well clear of the wave) */}
                  <div
                    className={`relative px-3 ${
                      isCrest ? 'pt-[168px]' : 'pt-2'
                    }`}
                  >
                    {/* Subtle watermark numeral */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute right-3 select-none font-sans text-[88px] font-black leading-none tracking-tighter transition-all duration-300 ${
                        isCrest ? 'top-[146px]' : '-top-2'
                      } ${
                        isHovered
                          ? 'text-brand-primary opacity-25'
                          : 'text-text-primary opacity-[0.07]'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="relative z-10">
                      <p className="mb-1 font-mono text-[11px] font-medium uppercase tracking-wider text-brand-accessible">
                        {item.duration}
                      </p>
                      <h3 className="text-lg font-bold tracking-tight text-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                        {item.description}
                      </p>
                      <p className="mt-2.5 text-[11px] text-text-muted">
                        <span className="font-semibold text-text-secondary">
                          Deliverable:{' '}
                        </span>
                        {item.deliverable}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet: Clean Responsive Step Cards (< lg) */}
      <div className="mx-auto grid max-w-2xl gap-5 lg:hidden">
        {processSteps.map((item, idx) => {
          const Icon = STEP_ICONS[idx % STEP_ICONS.length];
          const isEven = idx % 2 === 1;
          return (
            <motion.div
              key={item.step}
              initial={
                prefersReducedMotion
                  ? false
                  : isEven
                  ? { opacity: 0, y: -20 }
                  : { opacity: 0, x: -24 }
              }
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-2 select-none text-7xl font-black leading-none text-text-primary opacity-[0.07]"
              >
                {idx + 1}
              </span>

              <div className="relative z-10 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-cyan/60 bg-bg-elevated text-brand-accessible shadow-sm">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>

                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-brand-accessible">
                    {item.duration}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                  <p className="mt-2.5 text-xs text-text-muted">
                    <span className="font-semibold text-text-secondary">
                      Deliverable:{' '}
                    </span>
                    {item.deliverable}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
