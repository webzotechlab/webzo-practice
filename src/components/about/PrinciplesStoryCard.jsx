import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CountUp } from '../animations/CountUp';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export function PrincipleCard({ item, index, isActive, onSelect }) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const Icon = item.icon;

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <motion.article
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      onMouseEnter={onSelect}
      whileHover={prefersReducedMotion ? undefined : { y: -10, scale: 1.012 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={`group relative flex h-full min-h-[360px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] border bg-bg-card p-5 text-left text-text-primary transition-[border-color,box-shadow,transform] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accessible focus-visible:ring-offset-4 focus-visible:ring-offset-bg-main dark:bg-[#0b1320] dark:text-white sm:min-h-[390px] sm:p-6 ${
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

      {/* Sweeping diagonal glass shimmer on hover */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[200%] dark:via-white/10"
        />
      )}

      {/* Oversized editorial index */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-8 right-1 font-mono text-[9rem] font-black leading-none transition-all duration-500 sm:text-[10rem] ${
          isActive
            ? 'translate-y-0 text-brand-primary/10 dark:text-brand-primary/15'
            : 'translate-y-3 text-text-primary/[0.035] group-hover:translate-y-0 dark:text-white/[0.055]'
        }`}
      >
        {String(index + 1).padStart(2, 'O')}
      </span>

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
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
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

      {/* Middle metric & copy */}
      <div className="relative z-10 flex flex-1 flex-col justify-start py-8">
        {item.metricValue != null && (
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
        )}

        <h3 className={`font-extrabold leading-[1.08] tracking-tight text-text-primary dark:text-white ${item.metricValue != null ? 'mt-3 text-2xl sm:text-[1.75rem]' : 'mt-1 max-w-[13rem] text-[2rem] sm:text-[2.25rem]'}`}>
          {item.title}
        </h3>
        <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-text-secondary dark:text-white/75 sm:text-[15px]">
          {item.description}
        </p>
      </div>

      {/* Bottom highlight chips */}
      {/* <div className="relative z-10 flex flex-wrap gap-1.5">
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
      </div> */}
    </motion.article>
  );
}
