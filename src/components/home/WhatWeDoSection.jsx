import { Link } from 'react-router-dom';
import {
  AppWindow,
  ArrowRight,
  Bot,
  Cloud,
  Globe,
  Palette,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { services } from '../../data/services';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { Reveal } from '../animations/Reveal';

const ICON_MAP = {
  Globe: AppWindow,
  Smartphone,
  Bot,
  Cloud,
  Layers: Palette,
  ShieldCheck,
};

export function WhatWeDoSection() {
  return (
    <Section
      id="what-we-do"
      variant="secondary"
      ariaLabelledBy="what-we-do-heading"
      className="py-12 sm:py-16"
    >
      <SectionHeading
        id="what-we-do-heading"
        eyebrow="Capabilities"
        title="What We Do"
        description="End-to-end product engineering across web, mobile, AI automation, and cloud infrastructure."
        className="mb-8 sm:mb-9"
      />

      <div className="grid grid-cols-1 items-start gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => {
          const Icon = ICON_MAP[service.iconName] || Globe;

          return (
            <Reveal key={service.id} delay={index * 0.05}>
              <Card
                enableTilt
                wrapperClassName=""
                className="group relative flex flex-col overflow-hidden p-5 shadow-card hover:border-border-cyan hover:shadow-card-elevated"
              >
                <div className="relative z-10 flex flex-col">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-cyan/60 bg-brand-primary/10 text-brand-accessible transition-transform duration-300 group-hover:scale-105 group-hover:bg-brand-primary/15">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3.5 text-base font-bold text-text-primary sm:text-lg">
                    {service.title}
                  </h3>

                  <p className="mt-1.5 text-base leading-relaxed text-text-secondary">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="relative z-10 mt-3.5">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-2 py-1 text-base font-medium text-brand-accessible transition-colors hover:text-brand-bright"
                  >
                    <span>Learn more</span>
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
