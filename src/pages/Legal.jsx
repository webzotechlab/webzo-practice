import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { Badge } from '../components/ui/Badge';

// Draft legal placeholders. Replace with reviewed legal text before launch.
export function PrivacyPolicy() {
  return (
    <PageTransition>
      <Seo
        title="Privacy Policy"
        path="/privacy"
        description={`Privacy policy for ${siteConfig.companyName}.`}
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-14 sm:py-20">
        <Container>
          <Badge variant="concept">Draft Placeholder</Badge>
          <h1 className="mt-4 text-display-md font-extrabold text-text-primary">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Last updated: Draft template — review with legal counsel before production launch.
          </p>
        </Container>
      </section>

      <Section>
        <div className="prose-like max-w-3xl space-y-6 text-sm leading-relaxed text-text-secondary sm:text-base">
          <div>
            <h2 className="text-lg font-bold text-text-primary">1. Information We Collect</h2>
            <p className="mt-2">
              When you submit a project inquiry or contact form, we collect the name, email address, project details, and message you voluntarily provide.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">2. How We Use Information</h2>
            <p className="mt-2">
              We use submitted contact information solely to respond to your inquiry, prepare project estimates, and communicate about potential or active engagements. We do not sell or rent personal data.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">3. Local Storage &amp; Preferences</h2>
            <p className="mt-2">
              This website stores your dark/light theme preference in your browser&apos;s localStorage to prevent visual flicker across visits.
            </p>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}

export function TermsConditions() {
  return (
    <PageTransition>
      <Seo
        title="Terms & Conditions"
        path="/terms"
        description={`Terms and conditions for ${siteConfig.companyName}.`}
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-14 sm:py-20">
        <Container>
          <Badge variant="concept">Draft Placeholder</Badge>
          <h1 className="mt-4 text-display-md font-extrabold text-text-primary">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            Last updated: Draft template — review with legal counsel before production launch.
          </p>
        </Container>
      </section>

      <Section>
        <div className="max-w-3xl space-y-6 text-sm leading-relaxed text-text-secondary sm:text-base">
          <div>
            <h2 className="text-lg font-bold text-text-primary">1. Scope of Services</h2>
            <p className="mt-2">
              All software development, design, and consulting engagements are governed by a mutually signed Statement of Work (SOW) or Master Services Agreement specifying deliverables, timelines, and payment milestones.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">2. Intellectual Property</h2>
            <p className="mt-2">
              Upon full payment of agreed milestones, clients receive ownership of custom project source code and deliverables created specifically for their engagement.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-text-primary">3. Post-Launch Bug Fixes</h2>
            <p className="mt-2">
              Every project includes {siteConfig.bugFixDays} days of free bug fixes after launch for defects against the agreed scope.
            </p>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
