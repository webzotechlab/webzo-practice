import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { projectCategories, projects } from '../../data/projects';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../common/ProjectCard';

export function ConceptProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <Section id="concept-projects" ariaLabelledBy="concept-projects-heading">
      <SectionHeading
        id="concept-projects-heading"
        eyebrow="Architecture Showcases"
        title="Concept Projects"
        description="Reference architectures demonstrating how we solve performance, scale, and automation challenges."
        action={
          <Link
            to="/work"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-brand-accessible transition-colors hover:text-brand-bright"
          >
            <span>See All</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Accessible filter toggle buttons */}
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

      <motion.div layout={!prefersReducedMotion} className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
              className="h-full"
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
