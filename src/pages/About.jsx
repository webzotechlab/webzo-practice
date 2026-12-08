import { ArrowRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { services } from '../data/services';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';

export default function About() {
  return (
    <PageTransition>
      <Seo
        title="About"
        path="/about"
        description={`Learn about ${siteConfig.companyName}, a remote-first software engineering studio in India.`}
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-24">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
            About Us
          </p>
          <h1 className="mt-3 max-w-3xl text-display-lg font-extrabold text-text-primary">
            A remote-first engineering studio focused on craft and clarity.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {siteConfig.footerDescription.text}
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
            <MapPin className="h-6 w-6 text-brand-accessible" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-text-primary">Remote-First in India</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {siteConfig.location}. Working hours: {siteConfig.workingHours}.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
            <Clock className="h-6 w-6 text-brand-accessible" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-text-primary">Fast Communication</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              {siteConfig.replyTimeText} during business days, with weekly staging builds and direct updates.
            </p>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
            <ShieldCheck className="h-6 w-6 text-brand-accessible" aria-hidden="true" />
            <h2 className="mt-4 text-lg font-bold text-text-primary">Post-Launch Guarantee</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              You own 100% of the source code, and every project includes {siteConfig.bugFixDays} days of free bug fixes after launch.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-border-subtle bg-bg-card p-8 sm:flex sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              {services.length} core engineering capabilities
            </h2>
            <p className="mt-1 text-sm text-text-secondary">
              Explore how we structure discovery, prototyping, and delivery.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 sm:mt-0">
            <Button to="/services" variant="secondary">
              View Services
            </Button>
            <Button to="/start-project">
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
