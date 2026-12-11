import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AppWindow,
  ArrowDown,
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

const ICON_MAP = {
  Globe: AppWindow,
  Smartphone,
  Bot,
  Cloud,
  Layers: Palette,
  ShieldCheck,
};

function ServiceCard({ service, index, total, cardRefs, prefersReducedMotion }) {
  const Icon = ICON_MAP[service.iconName] || Globe;
  const stackClasses = prefersReducedMotion
    ? ''
    : 'sticky top-24 transform-gpu will-change-transform';

  return (
    <article
      ref={(element) => {
        cardRefs.current[index] = element;
      }}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`);
      }}
      className={`group relative h-[23rem] rounded-3xl border border-border-subtle bg-bg-card p-6 shadow-card sm:h-[20rem] sm:p-8 md:h-[18rem] lg:h-[17rem] lg:p-8 ${stackClasses}`}
      style={{ zIndex: index + 1 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-brand-primary/[0.1] via-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(280px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), rgba(9, 202, 219, 0.18), transparent 72%)',
        }}
      />

      <div className="relative z-10 grid h-full grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(0,1.35fr)_minmax(12rem,0.65fr)] md:items-center md:gap-8 sm:grid-cols-[minmax(0,1.35fr)_minmax(12rem,0.65fr)] sm:items-center sm:gap-8">
        <div className="flex h-full flex-col items-start">
          <div className="flex w-full items-center justify-between">
            <span className="font-mono text-sm font-semibold tracking-[0.16em] text-brand-accessible">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-cyan/50 bg-brand-primary/[0.03] text-brand-primary sm:hidden">
              <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </span>
          </div>
          <h3 className="mt-4 max-w-3xl text-3xl font-extrabold leading-[1.05] tracking-tight text-text-primary sm:mt-3 sm:text-3xl lg:text-4xl">
            {service.title}
          </h3>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary sm:mt-2 sm:text-base">
            {service.shortDescription}
          </p>

          <Link
            to={`/services#${service.id}`}
            className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-base font-semibold text-brand-accessible hover:text-brand-bright"
          >
            <span>Explore service</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="hidden justify-center sm:flex sm:justify-end">
          <div className="relative flex aspect-square w-36 items-center justify-center rounded-full border border-border-cyan/50 bg-brand-primary/[0.03] shadow-[inset_0_0_60px_rgba(9,202,219,0.08)] sm:w-48 lg:w-60">
            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-full border border-dashed border-border-cyan/40"
            />
            <div
              aria-hidden="true"
              className="absolute inset-5 rounded-full bg-brand-primary/10"
            />
            <span className={prefersReducedMotion ? 'relative' : 'relative animate-float-gpu-slow'}>
              <Icon
                className="h-16 w-16 text-brand-primary sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WhatWeDoSection() {
  const cardRefs = useRef([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener('change', updatePreference);

    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const cards = cardRefs.current;

    if (prefersReducedMotion) {
      cards.forEach((card) => {
        if (!card) return;
        card.style.transform = '';
        card.style.opacity = '';
      });
      return undefined;
    }

    let frameId = 0;
    const updateCards = () => {
      frameId = 0;
      const viewportHeight = window.innerHeight;
      const stickyTop = 96;
      const travelDistance = Math.max(viewportHeight - stickyTop, 1);

      cards.forEach((card, index) => {
        if (!card) return;

        const nextCard = cards[index + 1];
        if (!nextCard) {
          card.style.transform = '';
          card.style.opacity = '';
          return;
        }

        const nextCardTop = nextCard.getBoundingClientRect().top;
        const progress = Math.min(
          1,
          Math.max(0, (viewportHeight - nextCardTop) / travelDistance)
        );
        const easedProgress = progress * progress * (3 - 2 * progress);

        card.style.transform = `scale(${1 - 0.08 * easedProgress})`;
        card.style.opacity = `${1 - 0.42 * easedProgress}`;
      });
    };

    const scheduleUpdate = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateCards);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [prefersReducedMotion]);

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
        action={
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-border-cyan/50 bg-bg-card/70 px-3.5 py-2 font-mono text-xs font-medium text-text-secondary sm:self-auto">
            <ArrowDown
              className={prefersReducedMotion ? 'h-3.5 w-3.5 text-brand-accessible' : 'h-3.5 w-3.5 animate-bounce text-brand-accessible'}
              aria-hidden="true"
            />
            Scroll to explore
          </span>
        }
        className="mb-8 sm:mb-9"
      />

      <div className={`flex flex-col ${prefersReducedMotion ? 'gap-5' : 'gap-[45vh]'}`}>
        {services.map((service, index) => {
          return (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              total={services.length}
              cardRefs={cardRefs}
              prefersReducedMotion={prefersReducedMotion}
            />
          );
        })}
      </div>
    </Section>
  );
}
