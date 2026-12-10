import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CountUp } from '../animations/CountUp';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export function PrincipleCard({ item, index, isActive, onSelect }) {
  const { prefersReducedMotion, canTilt } = useDeviceCapabilities();
  const Icon = item.icon;

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const spotlightBackground = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(9, 202, 219, 0.22), transparent 72%)`;

  const handleMouseMove = (event) => {
    if (!canTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <motion.article
      onClick={onSelect}
      onMouseEnter={onSelect}
      onMouseMove={handleMouseMove}
      whileHover={prefersReducedMotion ? undefined : { y: -8, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`group relative flex h-full min-h-[320px] w-full cursor-default flex-col justify-between overflow-hidden rounded-[26px] border bg-bg-card p-5 text-left text-text-primary transition-[border-color,box-shadow] duration-300 dark:bg-[#0b1320] dark:text-white ${
        isActive
          ? 'border-brand-primary/70 shadow-cyan-glow'
          : 'border-border-subtle shadow-card-elevated hover:border-brand-primary/60 hover:shadow-cyan-glow dark:border-white/15'
      }`}
    >
      {/* Light-mode atmospheric gradient backdrop */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 dark:hidden ${
          isActive ? 'opacity-100' : 'opacity-75 group-hover:opacity-100'
        }`}
        style={{ background: item.lightBackdrop }}
      />

      {/* Dark-mode atmospheric gradient backdrop */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 hidden transition-opacity duration-500 dark:block ${
          isActive ? 'opacity-100' : 'opacity-80 group-hover:opacity-100'
        }`}
        style={{ background: item.backdrop }}
      />

      {/* Cursor-following radial spotlight */}
      {canTilt && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBackground }}
        />
      )}

      {/* Sweeping diagonal glass shimmer on hover */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[200%] dark:via-white/10"
        />
      )}

      {/* Ambient glow orb */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-primary/20 blur-2xl transition-all duration-500 group-hover:scale-125 dark:bg-brand-primary/25 ${
          isActive ? 'opacity-100' : 'opacity-40 group-hover:opacity-100'
        }`}
      />

      {/* Top frosted bar */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
              isActive
                ? 'border-brand-primary/50 bg-brand-primary/15 text-brand-accessible dark:border-brand-bright/50 dark:bg-brand-primary/25 dark:text-white'
                : 'border-border-subtle bg-bg-secondary/80 text-brand-accessible group-hover:border-brand-primary/50 group-hover:bg-brand-primary/15 dark:border-white/25 dark:bg-white/15 dark:text-white/90'
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
          <span
            className="font-mono text-xs text-text-muted transition-colors duration-300 group-hover:text-brand-accessible dark:text-white/70 dark:group-hover:text-brand-soft"
            aria-hidden="true"
          >
            0{index + 1}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center rounded-full border border-border-subtle bg-bg-secondary/80 px-2.5 py-1 text-[11px] font-medium text-text-secondary backdrop-blur-md transition-colors duration-300 group-hover:border-brand-primary/40 group-hover:text-text-primary dark:border-white/20 dark:bg-white/15 dark:text-white/90 dark:group-hover:text-white">
            {item.tag}
          </span>
          <span
            aria-hidden="true"
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
              isActive
                ? 'border-brand-primary/50 bg-brand-primary/15 text-brand-accessible dark:border-brand-bright/50 dark:bg-white/25 dark:text-white'
                : 'border-border-subtle bg-bg-secondary/70 text-text-muted group-hover:border-brand-primary/50 group-hover:bg-brand-primary/15 group-hover:text-brand-accessible dark:border-white/20 dark:bg-white/10 dark:text-white/80 dark:group-hover:bg-white/20'
            }`}
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>

      {/* Middle animated metric & copy */}
      <div className="relative z-10 my-5">
        <div className="flex items-start gap-1">
          <CountUp
            end={item.metricValue}
            suffix={item.metricSuffix}
            duration={1150}
            delay={index * 90}
            className="text-4xl font-extrabold tracking-tight text-text-primary transition-transform duration-300 group-hover:translate-x-0.5 dark:text-white sm:text-5xl"
          />
          <ArrowUpRight
            className="mt-1 h-5 w-5 text-brand-accessible transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-brand-bright"
            aria-hidden="true"
          />
        </div>

        <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary dark:text-white">
          {item.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-text-secondary dark:text-white/75">
          {item.description}
        </p>
      </div>

      {/* Bottom highlight chips */}
      <div className="relative z-10 flex flex-wrap gap-1.5">
        {item.highlights.map((chip) => (
          <span
            key={chip}
            className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-bg-secondary/80 px-2.5 py-1 text-[11px] font-medium text-text-primary backdrop-blur-md transition-colors duration-300 group-hover:border-brand-primary/35 dark:border-white/15 dark:bg-white/10 dark:text-white/90"
          >
            <span
              className="h-1.5 w-1.5 rounded-full bg-brand-accessible transition-transform duration-300 group-hover:scale-125 dark:bg-brand-bright"
              aria-hidden="true"
            />
            {chip}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
