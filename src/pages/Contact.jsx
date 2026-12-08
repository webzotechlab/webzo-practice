import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Seo } from '../components/common/Seo';
import { PageTransition } from '../components/animations/PageTransition';
import { Container } from '../components/ui/Container';
import { Section } from '../components/ui/Section';
import { ContactForm } from '../components/common/ContactForm';

export default function Contact() {
  return (
    <PageTransition>
      <Seo
        title="Contact"
        path="/contact"
        description={`Contact ${siteConfig.companyName}. ${siteConfig.replyTimeText}.`}
      />

      <section className="border-b border-border-subtle bg-bg-secondary py-16 sm:py-24">
        <Container>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-brand-accessible">
            Contact
          </p>
          <h1 className="mt-3 max-w-3xl text-display-lg font-extrabold text-text-primary">
            Get in touch with our team.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Have a question or a quick inquiry? Send us a message and we will respond within 2 business hours.
          </p>
        </Container>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-6">
              <h2 className="text-lg font-bold text-text-primary">Studio Details</h2>
              <ul className="mt-5 space-y-4 text-sm text-text-secondary">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accessible" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-accessible" aria-hidden="true" />
                  <div>
                    <p className="text-text-primary">{siteConfig.workingHours}</p>
                    <p className="mt-0.5 text-xs text-text-muted">{siteConfig.replyTimeText}</p>
                  </div>
                </li>
                {siteConfig.phone && (
                  <li className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-brand-accessible" aria-hidden="true" />
                    <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`} className="hover:text-brand-accessible">
                      {siteConfig.phone}
                    </a>
                  </li>
                )}
                {siteConfig.email && (
                  <li className="flex items-center gap-3">
                    <Mail className="h-4 w-4 shrink-0 text-brand-accessible" aria-hidden="true" />
                    <a href={`mailto:${siteConfig.email}`} className="hover:text-brand-accessible">
                      {siteConfig.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8 lg:col-span-7">
            <h2 className="mb-6 text-xl font-bold text-text-primary">Send a Message</h2>
            <ContactForm compact />
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
