import { ArrowRight } from 'lucide-react';
import { processSteps } from '../data/process';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/animations/Reveal';
import { CountUp } from '../components/animations/CountUp';

export default function Process() {
  return (
    <PageTransition>
      <Seo
        title="Process"
        path="/process"
        description="Our four-step software engineering process: Discovery & Architecture, UI/UX Prototyping, Agile Engineering, and Deployment & Scaling."
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-24">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
            Process
          </p>
          <h1 className="mt-3 max-w-3xl text-display-lg font-extrabold text-text-primary">
            Four steps, clear milestones, no surprises.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            We keep scope, timelines, and deliverables transparent from the first discovery call through post-launch support.
          </p>
        </Container>
      </section>

      <Section>
        <div className="space-y-6">
          {processSteps.map((step, idx) => (
            <Reveal key={step.step} delay={idx * 0.06}>
              <div className="grid gap-6 rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-2">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-cyan bg-brand-primary/10 font-mono text-base font-bold text-brand-accessible">
                    <CountUp end={idx + 1} duration={850} delay={150 + idx * 140} padZero />
                  </span>
                  <p className="mt-3 font-mono text-xs text-text-muted">{step.duration}</p>
                </div>

                <div className="lg:col-span-6">
                  <h2 className="text-xl font-bold text-text-primary sm:text-2xl">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                    {step.description}
                  </p>
                </div>

                <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4 lg:col-span-4">
                  <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                    Key Deliverable
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-text-primary">
                    {step.deliverable}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button to="/start-project" size="lg">
            <span>Start Discovery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Section>
    </PageTransition>
  );
}
