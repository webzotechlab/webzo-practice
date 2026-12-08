import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { faqItems } from '../../data/faq';
import { Section } from '../ui/Section';
import { SectionHeading } from '../ui/SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState(faqItems[0]?.id || null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="faq" variant="secondary" ariaLabelledBy="faq-heading">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          id="faq-heading"
          eyebrow="Questions"
          title="Frequently Asked Questions"
          align="center"
        />

        <div className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-bg-card">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-btn-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="px-5 sm:px-7">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-text-primary transition-colors hover:text-brand-accessible sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-bg-secondary text-brand-accessible"
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm leading-relaxed text-text-secondary sm:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
