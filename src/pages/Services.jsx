import { ArrowRight, Check } from 'lucide-react';
import { services } from '../data/services';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Section } from '../components/ui/Section';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/animations/Reveal';
import { CountUp } from '../components/animations/CountUp';

function ServiceIllustration({ type }) {
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-border-subtle bg-bg-secondary p-6">
      {type === 'web' && (
        <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
          <rect x="20" y="20" width="240" height="160" rx="12" fill="var(--bg-card)" stroke="var(--border-subtle)" />
          <rect x="20" y="20" width="240" height="28" rx="12" fill="var(--bg-elevated)" />
          <circle cx="38" cy="34" r="4" fill="var(--brand-accessible)" />
          <circle cx="52" cy="34" r="4" fill="var(--border-subtle)" />
          <rect x="38" y="66" width="110" height="14" rx="4" fill="var(--brand-primary)" fillOpacity="0.25" />
          <rect x="38" y="92" width="204" height="10" rx="4" fill="var(--border-subtle)" />
          <rect x="38" y="112" width="170" height="10" rx="4" fill="var(--border-subtle)" />
          <rect x="38" y="138" width="90" height="26" rx="6" fill="var(--brand-primary)" />
        </svg>
      )}
      {type === 'mobile' && (
        <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
          <rect x="92" y="14" width="96" height="172" rx="16" fill="var(--bg-card)" stroke="var(--border-cyan)" strokeWidth="2" />
          <rect x="122" y="24" width="36" height="5" rx="2.5" fill="var(--border-subtle)" />
          <rect x="104" y="44" width="72" height="54" rx="8" fill="var(--brand-primary)" fillOpacity="0.16" />
          <rect x="104" y="110" width="72" height="12" rx="4" fill="var(--border-subtle)" />
          <rect x="104" y="130" width="52" height="10" rx="4" fill="var(--border-subtle)" />
          <rect x="104" y="152" width="72" height="20" rx="6" fill="var(--brand-primary)" />
        </svg>
      )}
      {type === 'ai' && (
        <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
          <circle cx="140" cy="100" r="44" fill="var(--brand-primary)" fillOpacity="0.12" stroke="var(--brand-accessible)" strokeWidth="2" />
          <circle cx="140" cy="100" r="18" fill="var(--brand-primary)" fillOpacity="0.3" />
          <path d="M50 60 L102 82 M230 60 L178 82 M50 140 L102 118 M230 140 L178 118" stroke="var(--border-cyan)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="44" cy="58" r="10" fill="var(--bg-card)" stroke="var(--border-subtle)" />
          <circle cx="236" cy="58" r="10" fill="var(--bg-card)" stroke="var(--border-subtle)" />
          <circle cx="44" cy="142" r="10" fill="var(--bg-card)" stroke="var(--border-subtle)" />
          <circle cx="236" cy="142" r="10" fill="var(--bg-card)" stroke="var(--border-subtle)" />
        </svg>
      )}
      {type === 'cloud' && (
        <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
          <rect x="44" y="34" width="192" height="36" rx="8" fill="var(--bg-card)" stroke="var(--border-subtle)" />
          <rect x="44" y="82" width="192" height="36" rx="8" fill="var(--bg-card)" stroke="var(--border-cyan)" />
          <rect x="44" y="130" width="192" height="36" rx="8" fill="var(--bg-card)" stroke="var(--border-subtle)" />
          <circle cx="66" cy="52" r="5" fill="var(--status-success)" />
          <circle cx="66" cy="100" r="5" fill="var(--brand-primary)" />
          <circle cx="66" cy="148" r="5" fill="var(--status-success)" />
        </svg>
      )}
      {type === 'design' && (
        <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
          <rect x="34" y="28" width="130" height="144" rx="10" fill="var(--bg-card)" stroke="var(--border-subtle)" />
          <rect x="136" y="48" width="110" height="124" rx="10" fill="var(--bg-elevated)" stroke="var(--border-cyan)" />
          <circle cx="80" cy="84" r="22" fill="var(--brand-primary)" fillOpacity="0.2" />
          <rect x="154" y="72" width="74" height="12" rx="4" fill="var(--brand-accessible)" fillOpacity="0.4" />
          <rect x="154" y="96" width="60" height="10" rx="4" fill="var(--border-subtle)" />
          <rect x="154" y="124" width="74" height="26" rx="6" fill="var(--brand-primary)" />
        </svg>
      )}
      {type === 'security' && (
        <svg viewBox="0 0 280 200" className="h-full w-full" aria-hidden="true">
          <path
            d="M140 24 L208 52 V102 C208 142 178 168 140 180 C102 168 72 142 72 102 V52 L140 24 Z"
            fill="var(--bg-card)"
            stroke="var(--brand-accessible)"
            strokeWidth="2.5"
          />
          <path
            d="M118 102 L134 118 L166 84"
            fill="none"
            stroke="var(--status-success)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export default function Services() {
  return (
    <PageTransition>
      <Seo
        title="Services"
        path="/services"
        description="Explore our 6 software engineering services: Web & SaaS, Mobile Apps, AI Automation, Cloud & DevOps, UI/UX Design, and Security & Performance."
      />

      {/* Hero */}
      <section className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-24">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl text-display-lg font-extrabold text-text-primary">
            Focused engineering services for modern digital products.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            From initial architecture to cloud deployment, every engagement includes clean code handover and 30 days of free bug fixes after launch.
          </p>
        </Container>
      </section>

      {/* One section per service */}
      {services.map((service, index) => (
        <Section
          key={service.id}
          id={service.id}
          variant={index % 2 === 1 ? 'secondary' : 'default'}
          ariaLabelledBy={`heading-${service.id}`}
        >
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
                  <CountUp end={index + 1} duration={850} delay={150 + index * 100} padZero /> / Service
                </p>
                <h2
                  id={`heading-${service.id}`}
                  className="mt-2 text-display-md font-bold text-text-primary"
                >
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-text-secondary">
                  {service.fullDescription}
                </p>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                      What&apos;s Included
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-sm text-text-secondary">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-accessible" aria-hidden="true" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                      Deliverables
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-text-secondary">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border-subtle bg-bg-card px-2.5 py-1 font-mono text-xs text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <Button to="/start-project">
                    <span>Discuss {service.title}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <ServiceIllustration type={service.illustrationType} />
              </div>
            </div>
          </Reveal>
        </Section>
      ))}
    </PageTransition>
  );
}
