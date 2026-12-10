import { lazy, Suspense } from 'react';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { HeroSection } from '../components/home/HeroSection';
import { WhatWeDoSection } from '../components/home/WhatWeDoSection';
import { WhyUsSection } from '../components/home/WhyUsSection';
import { HowWeWorkSection } from '../components/home/HowWeWorkSection';
import { ProcessStepsSection } from '../components/home/ProcessStepsSection';
import { Container } from '../components/ui/Container';
import { ProjectCardSkeleton } from '../components/ui/Skeletons';
import { StatsStripSection } from '../components/home/StatsStripSection';

const ConceptProjectsSection = lazy(() =>
  import('../components/home/ConceptProjectsSection').then((m) => ({
    default: m.ConceptProjectsSection,
  }))
);
const TechStackSection = lazy(() =>
  import('../components/home/TechStackSection').then((m) => ({
    default: m.TechStackSection,
  }))
);
const CtaSection = lazy(() =>
  import('../components/home/CtaSection').then((m) => ({
    default: m.CtaSection,
  }))
);
const FaqSection = lazy(() =>
  import('../components/home/FaqSection').then((m) => ({
    default: m.FaqSection,
  }))
);

function ProjectsFallback() {
  return (
    <div className="py-20">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
          <ProjectCardSkeleton />
        </div>
      </Container>
    </div>
  );
}

export default function Home() {
  
  return (
    <PageTransition>
      <Seo
        path="/"
        description="Web platforms, SaaS, mobile apps and AI automation. Fast, reliable and yours to own."
      />

      <HeroSection />
      <StatsStripSection/>
      <WhatWeDoSection />
      <WhyUsSection />
      <HowWeWorkSection />
      <ProcessStepsSection />

      <Suspense fallback={<ProjectsFallback />}>
        <ConceptProjectsSection />
      </Suspense>

      {/*
        Testimonials section placeholder:
        Do not render until real, verified client testimonials are supplied.
        See Section 2, Content Rule 5.
      */}

      <Suspense fallback={null}>
        <TechStackSection />
        <CtaSection />
        <FaqSection />
      </Suspense>
    </PageTransition>
  );
}
