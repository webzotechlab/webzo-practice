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

const BENTO_SPAN_MAP = {
  'web-saas-development': 'md:col-span-2 lg:col-span-2 lg:row-span-2',
  'mobile-apps': 'md:col-span-1 lg:col-span-2',
  'ai-automation': 'md:col-span-1 lg:col-span-1',
  'cloud-devops': 'md:col-span-1 lg:col-span-1',
  'ui-ux-design': 'md:col-span-1 lg:col-span-2',
  'security-performance': 'md:col-span-2 lg:col-span-2',
};

const CHART_BAR_HEIGHTS = [24, 42, 28, 56, 38, 72, 48, 84];

function SaasPreviewMockup() {
  return (
    <div
      className="my-6 overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary/80 shadow-sm"
      aria-hidden="true"
    >
      {/* Browser top bar */}
      <div className="flex items-center gap-3 border-b border-border-subtle/80 bg-bg-card/70 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-border-subtle" />
          <span className="h-2 w-2 rounded-full bg-border-subtle" />
          <span className="h-2 w-2 rounded-full bg-border-subtle" />
        </div>
        <div className="rounded-md border border-border-subtle/70 bg-bg-secondary px-2.5 py-0.5 font-mono text-[10px] text-text-muted">
          app.yourproduct.com
        </div>
      </div>

      {/* App body */}
      <div className="flex gap-3 p-3 sm:gap-4 sm:p-4">
        {/* Mini sidebar */}
        <div className="hidden w-8 shrink-0 flex-col gap-2 pt-1 sm:flex">
          <span className="h-1.5 w-full rounded-full bg-brand-primary" />
          <span className="h-1.5 w-4/5 rounded-full bg-border-subtle" />
          <span className="h-1.5 w-full rounded-full bg-border-subtle" />
          <span className="h-1.5 w-3/4 rounded-full bg-border-subtle" />
        </div>

        {/* Main dashboard content */}
        <div className="flex-1 space-y-4">
          {/* 3 stat card placeholders */}
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            <div className="h-7 rounded-lg border border-border-subtle/80 bg-bg-card sm:h-8" />
            <div className="h-7 rounded-lg border border-border-subtle/80 bg-bg-card sm:h-8" />
            <div className="h-7 rounded-lg border border-border-subtle/80 bg-bg-card sm:h-8" />
          </div>

          {/* Bar chart */}
          <div className="flex h-20 items-end gap-2 pt-2 sm:h-24 sm:gap-2.5">
            {CHART_BAR_HEIGHTS.map((height, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t-md bg-gradient-to-t from-brand-primary/15 via-brand-primary/70 to-brand-primary transition-transform duration-300 group-hover:scale-y-105"
                style={{ height: `${height}%`, transformOrigin: 'bottom' }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WhatWeDoSection() {
  return (
    <Section id="what-we-do" variant="secondary" ariaLabelledBy="what-we-do-heading">
      <SectionHeading
        id="what-we-do-heading"
        eyebrow="Capabilities"
        title="What We Do"
        description="End-to-end product engineering across web, mobile, AI automation, and cloud infrastructure."
      />

      <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service, index) => {
          const Icon = ICON_MAP[service.iconName] || Globe;
          const isFeatured = service.id === 'web-saas-development';
          const spanClass = BENTO_SPAN_MAP[service.id] || 'md:col-span-1 lg:col-span-2';

          return (
            <Reveal
              key={service.id}
              delay={index * 0.05}
              className={`h-full ${spanClass}`}
            >
              <Card
                enableTilt
                className="group relative flex h-full flex-col justify-between overflow-hidden p-6 shadow-card hover:border-border-cyan hover:shadow-card-elevated sm:p-7"
              >
                {isFeatured && (
                  <div
                    className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-brand-primary/10 blur-3xl"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 flex flex-1 flex-col">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-cyan/60 bg-brand-primary/10 text-brand-accessible transition-transform duration-300 group-hover:scale-105 group-hover:bg-brand-primary/15">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-text-primary sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {service.shortDescription}
                  </p>

                  {isFeatured && <SaasPreviewMockup />}
                </div>

                <div className="relative z-10 mt-5 pt-1">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-accessible transition-colors hover:text-brand-bright"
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
