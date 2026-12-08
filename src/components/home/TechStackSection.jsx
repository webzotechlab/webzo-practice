import { useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { techCategories, techStack } from '../../data/tech';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';

function TechTile({ item }) {
  return (
    <div className="group/tile relative shrink-0">
      <button
        type="button"
        className="flex min-h-[52px] items-center gap-3 rounded-xl border border-border-subtle bg-bg-card px-4 py-2.5 text-left transition-colors hover:border-border-cyan focus-visible:border-border-cyan"
        aria-describedby={`tooltip-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-cyan bg-brand-primary/10 font-mono text-xs font-bold text-brand-accessible">
          {item.mark}
        </span>
        <span className="whitespace-nowrap text-sm font-semibold text-text-primary">
          {item.name}
        </span>
      </button>

      {/* Hover & keyboard focus tooltip */}
      <div
        id={`tooltip-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
        role="tooltip"
        className="pointer-events-none invisible absolute bottom-full left-1/2 z-20 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-lg border border-border-cyan bg-bg-elevated px-3 py-1.5 text-xs text-text-primary opacity-0 shadow-lg transition-opacity duration-150 group-hover/tile:visible group-hover/tile:opacity-100 group-focus-within/tile:visible group-focus-within/tile:opacity-100"
      >
        {item.tooltip}
      </div>
    </div>
  );
}

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredTech = useMemo(() => {
    if (selectedCategory === 'All') return techStack;
    return techStack.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const midpoint = Math.ceil(filteredTech.length / 2);
  const rowOne = filteredTech.slice(0, midpoint);
  const rowTwo = filteredTech.slice(midpoint);

  // Use static grid under reduced motion or when filtered to few items
  const useStaticGrid = prefersReducedMotion || filteredTech.length <= 6;

  return (
    <Section id="tech-stack" variant="secondary" ariaLabelledBy="tech-stack-heading">
      <SectionHeading
        id="tech-stack-heading"
        eyebrow="Tools &amp; Ecosystem"
        title="Our Technology Stack"
        description="Battle-tested frameworks and cloud primitives chosen for reliability and long-term maintainability."
      />

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter technologies by category">
        {techCategories.map((category) => {
          const isPressed = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isPressed}
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[44px] rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                isPressed
                  ? 'border-border-cyan bg-brand-primary/15 text-brand-accessible'
                  : 'border-border-subtle bg-bg-card text-text-secondary hover:border-border-cyan hover:text-text-primary'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {useStaticGrid ? (
        <div className="flex flex-wrap gap-3">
          {filteredTech.map((item) => (
            <TechTile key={item.name} item={item} />
          ))}
        </div>
      ) : (
        <div className="space-y-4 overflow-hidden py-8">
          {/* Row 1: Leftward marquee */}
          <div className="group flex overflow-hidden">
            <div className="flex w-max animate-marquee gap-4 pr-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
              {rowOne.map((item) => (
                <TechTile key={`r1-${item.name}`} item={item} />
              ))}
              <div className="flex gap-4" aria-hidden="true">
                {rowOne.map((item) => (
                  <div
                    key={`r1-dup-${item.name}`}
                    className="flex min-h-[52px] items-center gap-3 rounded-xl border border-border-subtle bg-bg-card px-4 py-2.5"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-cyan bg-brand-primary/10 font-mono text-xs font-bold text-brand-accessible">
                      {item.mark}
                    </span>
                    <span className="whitespace-nowrap text-sm font-semibold text-text-primary">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Rightward marquee */}
          {rowTwo.length > 0 && (
            <div className="group flex overflow-hidden">
              <div className="flex w-max animate-marquee-reverse gap-4 pr-4 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
                {rowTwo.map((item) => (
                  <TechTile key={`r2-${item.name}`} item={item} />
                ))}
                <div className="flex gap-4" aria-hidden="true">
                  {rowTwo.map((item) => (
                    <div
                      key={`r2-dup-${item.name}`}
                      className="flex min-h-[52px] items-center gap-3 rounded-xl border border-border-subtle bg-bg-card px-4 py-2.5"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-cyan bg-brand-primary/10 font-mono text-xs font-bold text-brand-accessible">
                        {item.mark}
                      </span>
                      <span className="whitespace-nowrap text-sm font-semibold text-text-primary">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}
