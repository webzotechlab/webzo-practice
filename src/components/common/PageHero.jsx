import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container } from '../ui/Container';
import { MistyLakeBackdrop } from '../process/ProcessVisuals';
import { InteractiveLogoParticles } from '../home/InteractiveLogoParticles';

export function PageHero({
  breadcrumb,
  title,
  accent,
  description,
  children,
  withLake = false,
}) {
  return (
    <section className="relative overflow-hidden border-b border-border-subtle pb-16 pt-10 sm:pb-20 sm:pt-14">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 left-1/3 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(9, 202, 219, 0.35) 0%, rgba(9, 202, 219, 0) 70%)' }}
        aria-hidden="true"
      />
      {withLake && <MistyLakeBackdrop />}

      <Container className="relative z-10">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-text-muted">
          <Link to="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-accessible">
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-text-primary">{breadcrumb}</span>
        </nav>

        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="md:col-span-1 lg:col-span-7">
            <h1 className="text-display-xl font-extrabold tracking-tight text-text-primary">
              {title}
              {accent && <span className="block text-gradient-cyan">{accent}</span>}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {description}
            </p>
            {children}
          </div>
          <div className="particle-logo-column flex items-center justify-center lg:col-span-5">
            <InteractiveLogoParticles />
          </div>
        </div>
      </Container>
    </section>
  );
}
