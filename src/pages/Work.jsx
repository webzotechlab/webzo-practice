import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { projectCategories, projects } from '../data/projects';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ProjectCard } from '../components/common/ProjectCard';
import { Button } from '../components/ui/Button';

export default function Work() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageTransition>
      <Seo
        title="Work"
        path="/work"
        description="Explore our concept project architectures across E-commerce, SaaS, and AI automation."
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-24">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
            Work &amp; Concepts
          </p>
          <h1 className="mt-3 max-w-3xl text-display-lg font-extrabold text-text-primary">
            Concept architectures engineered for real-world constraints.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Each concept project below outlines a common technical bottleneck, our engineering approach, and measurable performance targets.
          </p>
        </Container>
      </section>

      <Section>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {projectCategories.map((category) => {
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

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-14 rounded-2xl border border-border-subtle bg-bg-secondary p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary sm:text-2xl">
            Want to build something similar?
          </h2>
          <p className="mt-2 text-sm text-text-secondary sm:text-base">
            Share your requirements and we will reply within 2 business hours.
          </p>
          <div className="mt-6">
            <Button to="/start-project" size="lg">
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
