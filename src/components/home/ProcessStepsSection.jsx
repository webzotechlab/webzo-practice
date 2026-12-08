import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { processSteps } from '../../data/process';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { CountUp } from '../animations/CountUp';

export function ProcessStepsSection() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <Section id="process-steps" variant="secondary" ariaLabelledBy="process-steps-heading">
      <SectionHeading
        id="process-steps-heading"
        eyebrow="Workflow"
        title="Four Steps, No Surprises"
        description="A transparent, milestone-driven process from initial architecture to production launch."
        action={
          <Link
            to="/process"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-accessible transition-colors hover:text-brand-bright"
          >
            <span>See the full process</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <div ref={containerRef} className="relative">
        {/* Desktop horizontal connecting line */}
        <div
          className="absolute left-6 right-6 top-6 hidden h-0.5 bg-border-subtle lg:block"
          aria-hidden="true"
        >
          <motion.div
            style={{
              scaleX: prefersReducedMotion ? 1 : lineProgress,
              transformOrigin: 'left',
            }}
            className="h-full w-full bg-gradient-to-r from-brand-primary to-brand-bright"
          />
        </div>

        {/* Mobile vertical connecting line */}
        <div
          className="absolute bottom-6 left-6 top-6 w-0.5 bg-border-subtle lg:hidden"
          aria-hidden="true"
        >
          <motion.div
            style={{
              scaleY: prefersReducedMotion ? 1 : lineProgress,
              transformOrigin: 'top',
            }}
            className="h-full w-full bg-gradient-to-b from-brand-primary to-brand-bright"
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-4 lg:gap-6">
          {processSteps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08} className="relative pl-16 lg:pl-0">
              {/* Step number node */}
              <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-border-cyan bg-bg-card font-mono text-sm font-bold text-brand-accessible shadow-sm lg:relative lg:mb-6">
                <CountUp
                  end={idx + 1}
                  duration={900}
                  delay={180 + idx * 160}
                  padZero
                />
              </div>

              <div className="rounded-2xl border border-border-subtle bg-bg-card p-5 lg:h-[calc(100%-4.5rem)]">
                <p className="font-mono text-xs text-brand-accessible">{item.duration}</p>
                <h3 className="mt-1.5 text-lg font-bold text-text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
                <div className="mt-4 border-t border-border-subtle pt-3">
                  <p className="text-xs font-medium text-text-muted">Deliverable</p>
                  <p className="mt-0.5 text-xs font-medium text-text-primary">
                    {item.deliverable}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
