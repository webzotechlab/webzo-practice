import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  ChevronLeft,
  ChevronRight,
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

function getVisibleCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export function WhatWeDoSection() {
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(null);

  const maxIndex = Math.max(0, services.length - visibleCount);

  useEffect(() => {
    const handleResize = () => {
      const nextVisible = getVisibleCount();
      setVisibleCount(nextVisible);
      const nextMax = Math.max(0, services.length - nextVisible);
      setCurrentIndex((prev) => Math.min(prev, nextMax));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  const controls = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous capabilities slide"
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-text-primary transition-colors hover:border-border-cyan hover:text-brand-accessible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Next capabilities slide"
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-text-primary transition-colors hover:border-border-cyan hover:text-brand-accessible focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <Section id="what-we-do" variant="secondary" ariaLabelledBy="what-we-do-heading">
      <SectionHeading
        id="what-we-do-heading"
        eyebrow="Capabilities"
        title="What We Do"
        description="End-to-end product engineering across web, mobile, AI automation, and cloud infrastructure."
        action={controls}
      />

      <Reveal>
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="What We Do capabilities"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="focus-visible:outline-none"
        >
          <div className="-my-3 overflow-hidden py-3">
            <motion.div
              className="-mx-3 flex"
              animate={{ x: `-${(currentIndex * 100) / visibleCount}%` }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {services.map((service, index) => {
                const Icon = ICON_MAP[service.iconName] || Globe;

                return (
                  <div
                    key={service.id}
                    className="w-full shrink-0 px-3 md:w-1/2 lg:w-1/3"
                  >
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
                              delay={180 + (index % 3) * 120}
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
                  </div>
                );
              })}
            </motion.div>
          </div>

          {maxIndex > 0 && (
            <div
              className="mt-8 flex items-center justify-center gap-1.5"
              role="tablist"
              aria-label="Capabilities carousel pagination"
            >
              {Array.from({ length: maxIndex + 1 }, (_, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setCurrentIndex(idx)}
                    className="flex h-8 items-center px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-7 bg-brand-accessible'
                          : 'w-2 bg-border-subtle hover:bg-text-muted'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </Reveal>
    </Section>
  );
}
