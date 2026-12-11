import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronsDown,
  ChevronsUp,
  Home,
  Pause,
  Play,
} from 'lucide-react';
import { projectCategories, projects } from '../data/projects';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { MistyLakeBackdrop } from '../components/process/ProcessVisuals';
import { InteractiveLogoParticles } from '../components/home/InteractiveLogoParticles';

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeId, setActiveId] = useState(projects[0]?.id);
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const activeProject = useMemo(() => {
    return filtered.find((p) => p.id === activeId) ?? filtered[0] ?? projects[0];
  }, [filtered, activeId]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const nextList =
      category === 'All' ? projects : projects.filter((p) => p.category === category);
    if (nextList.length > 0 && !nextList.some((p) => p.id === activeId)) {
      setActiveId(nextList[0].id);
    }
  };

  useEffect(() => {
    if (prefersReducedMotion || isAutoplayPaused || isHoverPaused || filtered.length < 2) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setActiveId((currentId) => {
        const currentIndex = filtered.findIndex((project) => project.id === currentId);
        const nextIndex = (currentIndex + 1 + filtered.length) % filtered.length;
        return filtered[nextIndex].id;
      });
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [filtered, prefersReducedMotion, isAutoplayPaused, isHoverPaused]);

  const moveProject = (direction) => {
    if (filtered.length < 2) return;
    const currentIndex = filtered.findIndex((project) => project.id === activeProject.id);
    const nextIndex = (currentIndex + direction + filtered.length) % filtered.length;
    setActiveId(filtered[nextIndex].id);
  };

  return (
    <PageTransition>
      <Seo
        title="Work"
        path="/work"
        description="Explore our concept project architectures across E-commerce, SaaS, and AI automation."
      />

      {/* Hero: Misty lake backdrop + tech grid + Webzo crystal particle logo */}
      <section className="relative overflow-hidden border-b border-border-subtle pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div
          className="pointer-events-none absolute inset-0 bg-tech-grid opacity-75"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-28 left-1/3 h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(9, 202, 219, 0.35) 0%, rgba(9, 202, 219, 0) 70%)',
          }}
          aria-hidden="true"
        />
        <MistyLakeBackdrop />

        <Container className="relative z-10">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-text-muted">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-accessible"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Home</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-text-primary">Work</span>
          </nav>

          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="md:col-span-1 lg:col-span-7">
              <h1 className="text-display-xl font-extrabold tracking-tight text-text-primary">
                Concept Work.
                <span className="block text-gradient-cyan">Real Impact.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
                We are a new studio, so we show our engineering thinking instead of borrowed logos. Explore how we turn slow, manual workflows into fast, scalable systems.
              </p>

              {/* Quick concept project pills */}
              <div className="mt-7 flex flex-wrap gap-2">
                {projects.map((project, idx) => {
                  const isActive = project.id === activeProject.id;
                  return (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory('All');
                        setActiveId(project.id);
                        const el = document.getElementById('work-showcase');
                        if (el) {
                          el.scrollIntoView({
                            behavior: prefersReducedMotion ? 'auto' : 'smooth',
                            block: 'center',
                          });
                        }
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${
                        isActive
                          ? 'border-brand-primary bg-brand-primary/15 text-brand-accessible shadow-sm'
                          : 'border-border-cyan/50 bg-bg-card/75 text-text-secondary shadow-sm hover:border-brand-primary hover:text-brand-accessible'
                      }`}
                    >
                      <span className="font-mono text-[11px] font-bold text-brand-accessible">
                        0{idx + 1}
                      </span>
                      <span>{project.category}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-3.5 py-1.5 text-xs text-text-muted backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-brand-primary" aria-hidden="true" />
                <span>These are concepts, not past client work. Figures are design targets.</span>
              </div>
            </div>

            {/* Webzo crystal particle logo */}
            <div className="particle-logo-column flex items-center justify-center lg:col-span-5">
              <InteractiveLogoParticles />
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Project Carousel */}
      <Section id="work-showcase">
        {/* Category Filter */}
        <div
          className="mb-10 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const isPressed = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isPressed}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[40px] rounded-lg border px-4 py-1.5 text-sm font-medium transition-colors ${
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

        <div
          className="mx-auto max-w-5xl"
          role="region"
          aria-roledescription="carousel"
          aria-label="Concept projects"
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocusCapture={(event) => {
            if (!event.target.closest('[data-autoplay-toggle]')) {
              setIsAutoplayPaused(true);
            }
          }}
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-text-muted" aria-live="off">
              Project {String(filtered.findIndex((project) => project.id === activeProject.id) + 1).padStart(2, '0')}
              {' / '}
              {String(filtered.length).padStart(2, '0')}
            </p>
            <div className="flex items-center gap-2" role="group" aria-label="Project carousel controls">
              <button
                type="button"
                onClick={() => moveProject(-1)}
                disabled={filtered.length < 2}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-cyan hover:text-brand-accessible disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              {!prefersReducedMotion && filtered.length > 1 && (
                <button
                  type="button"
                  onClick={() => setIsAutoplayPaused((paused) => !paused)}
                  data-autoplay-toggle
                  aria-label={isAutoplayPaused ? 'Resume automatic project rotation' : 'Pause automatic project rotation'}
                  aria-pressed={isAutoplayPaused}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-cyan hover:text-brand-accessible"
                >
                  {isAutoplayPaused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => moveProject(1)}
                disabled={filtered.length < 2}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-border-cyan hover:text-brand-accessible disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`Project ${filtered.findIndex((project) => project.id === activeProject.id) + 1} of ${filtered.length}: ${activeProject.title}`}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                className="overflow-hidden rounded-2xl border border-border-subtle bg-bg-card shadow-card-elevated"
                aria-live="off"
              >
                {/* Top Metrics Strip */}
                <div className="grid grid-cols-1 divide-y divide-border-subtle border-b border-border-subtle bg-bg-elevated/60 md:grid-cols-2 md:divide-x md:divide-y-0 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
                  {activeProject.metrics.map((metric) => {
                    const TrendIcon = metric.trend === 'down' ? ChevronsDown : ChevronsUp;
                    return (
                      <div key={metric.label} className="px-6 py-5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-2xl font-bold tracking-tight text-text-primary">
                            {metric.value}
                          </span>
                          <TrendIcon
                            className="h-4 w-4 text-brand-accessible"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-1 text-xs font-medium text-text-muted">
                          {metric.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    {activeProject.isConcept && (
                      <Badge variant="concept">Concept Project</Badge>
                    )}
                    <Badge>{activeProject.category}</Badge>
                  </div>

                  <h2 className="mt-3 text-xl font-bold text-text-primary sm:text-2xl">
                    {activeProject.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-text-secondary">
                    {activeProject.subtitle}
                  </p>

                  {/* Problem vs Solution Comparison Cards */}
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {/* Problem Card */}
                    <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-bg-secondary p-5">
                      <div>
                        <div className="flex items-center gap-2 text-text-primary">
                          <AlertCircle className="h-4 w-4 text-text-muted" aria-hidden="true" />
                          <h3 className="text-sm font-bold">Problem</h3>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                          {activeProject.problem}
                        </p>
                      </div>
                      <div className="mt-6">
                        <span className="inline-block rounded-md border border-border-subtle bg-bg-card px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-text-secondary">
                          {activeProject.problemTag}
                        </span>
                      </div>
                    </div>

                    {/* Solution Card (High-contrast slate/navy matching reference) */}
                    <div className="flex flex-col justify-between rounded-xl border border-brand-primary/30 bg-[#1c2a44] p-5 text-white dark:bg-[#132238]">
                      <div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-brand-bright" aria-hidden="true" />
                          <h3 className="text-sm font-bold text-white">Solution</h3>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-slate-200">
                          {activeProject.approach}
                        </p>
                      </div>
                      <div className="mt-6">
                        <span className="inline-block rounded-md border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-brand-soft">
                          {activeProject.solutionTag}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border-subtle pt-5">
                    <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      Stack:
                    </span>
                    {activeProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-bg-secondary px-2.5 py-1 font-mono text-[11px] text-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          <div className="mt-5 border-t border-border-subtle pt-5">
            <p className="text-sm font-medium leading-relaxed text-text-primary sm:text-base">
              {activeProject.quote}
            </p>
            <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
              {activeProject.category} Architecture Target
            </p>
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 rounded-2xl border border-border-subtle bg-bg-secondary p-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h2 className="text-xl font-bold text-text-primary sm:text-2xl">
              Become our first featured case study
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary sm:text-base">
              Early clients get our full engineering attention. Share your requirements and we will reply within 2 business hours.
            </p>
          </div>
          <div className="mt-6 shrink-0 sm:mt-0">
            <Button to="/start-project" size="lg">
              <span>Let&apos;s talk</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
