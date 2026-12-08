import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Cloud,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { services } from '../../data/services';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { Reveal } from '../animations/Reveal';
import { CountUp } from '../animations/CountUp';

const ICON_MAP = {
  Globe,
  Smartphone,
  Bot,
  Cloud,
  Layers,
  ShieldCheck,
};

export function WhatWeDoSection() {
  return (
    <Section id="what-we-do" variant="secondary" ariaLabelledBy="what-we-do-heading">
      <SectionHeading
        id="what-we-do-heading"
        eyebrow="Capabilities"
        title="What We Do"
        description="End-to-end product engineering across web, mobile, AI automation, and cloud infrastructure."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = ICON_MAP[service.iconName] || Globe;

          return (
            <Reveal key={service.id} delay={index * 0.06} className="h-full">
              <Card
                enableTilt
                className="group flex h-full flex-col justify-between p-6 hover:border-border-cyan hover:shadow-card-elevated"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-cyan bg-brand-primary/10 text-brand-accessible transition-transform duration-300 group-hover:scale-105 group-hover:bg-brand-primary/15">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-sm font-bold text-text-muted transition-colors group-hover:text-brand-accessible">
                      <CountUp
                        end={index + 1}
                        duration={900}
                        delay={180 + index * 140}
                        padZero
                      />
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-text-primary">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-2">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-accessible transition-colors hover:text-brand-bright"
                  >
                    <span>Learn More</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
