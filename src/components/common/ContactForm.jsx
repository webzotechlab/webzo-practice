import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { services } from '../../data/services';
import { submitInquiry } from '../../utils/submitInquiry';
import { Button } from '../ui/Button';

const BUDGET_OPTIONS = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $35,000',
  '$35,000+',
  'Not sure yet',
];

const INITIAL_VALUES = {
  name: '',
  email: '',
  projectType: services[0]?.title || 'Web & SaaS Development',
  budgetRange: BUDGET_OPTIONS[1],
  message: '',
  website: '', // Honeypot
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief overview (at least 10 characters).';
  }
  return errors;
}

export function ContactForm({ compact = false }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);

  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    message: useRef(null),
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Honeypot check: silently ignore bots
    if (values.website) {
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorField = ['name', 'email', 'message'].find((key) => validationErrors[key]);
      if (firstErrorField && fieldRefs[firstErrorField]?.current) {
        fieldRefs[firstErrorField].current.focus();
      }
      return;
    }

    setIsSubmitting(true);
    setSubmitResult(null);

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      projectType: values.projectType,
      budgetRange: values.budgetRange,
      message: values.message.trim(),
    };

    const result = await submitInquiry(payload);
    setSubmitResult(result);
    setIsSubmitting(false);

    if (result.ok) {
      setValues(INITIAL_VALUES);
    }
  };

  const inputBase =
    'mt-1.5 block w-full min-h-[44px] rounded-xl border bg-bg-secondary px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className={compact ? 'grid gap-4 sm:grid-cols-2' : 'grid gap-5 sm:grid-cols-2'}>
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-text-primary">
            Name <span className="text-status-error">*</span>
          </label>
          <input
            ref={fieldRefs.name}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Your full name"
            className={`${inputBase} ${errors.name ? 'border-status-error' : 'border-border-subtle'}`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-status-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-text-primary">
            Email <span className="text-status-error">*</span>
          </label>
          <input
            ref={fieldRefs.email}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="you@company.com"
            className={`${inputBase} ${errors.email ? 'border-status-error' : 'border-border-subtle'}`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-status-error">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-project-type" className="block text-sm font-medium text-text-primary">
            Project Type
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            value={values.projectType}
            onChange={handleChange}
            className={`${inputBase} border-border-subtle`}
          >
            {services.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Other / Custom">Other / Custom</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-budget" className="block text-sm font-medium text-text-primary">
            Budget Range
          </label>
          <select
            id="contact-budget"
            name="budgetRange"
            value={values.budgetRange}
            onChange={handleChange}
            className={`${inputBase} border-border-subtle`}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-text-primary">
          Message <span className="text-status-error">*</span>
        </label>
        <textarea
          ref={fieldRefs.message}
          id="contact-message"
          name="message"
          rows={compact ? 3 : 5}
          required
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell us about what you are building, your timeline, and key goals..."
          className={`${inputBase} resize-y ${
            errors.message ? 'border-status-error' : 'border-border-subtle'
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-status-error">
            {errors.message}
          </p>
        )}
      </div>

      {submitResult && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            submitResult.ok
              ? 'border-status-success/40 bg-status-success/10 text-text-primary'
              : submitResult.status === 'not_configured'
              ? 'border-border-cyan bg-brand-primary/10 text-text-primary'
              : 'border-status-error/40 bg-status-error/10 text-text-primary'
          }`}
        >
          {submitResult.ok ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-status-success" aria-hidden="true" />
          ) : submitResult.status === 'not_configured' ? (
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-accessible" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-status-error" aria-hidden="true" />
          )}
          <p>{submitResult.message}</p>
        </div>
      )}

      <Button type="submit" size="lg" loading={isSubmitting} disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Send Inquiry'}
      </Button>
    </form>
  );
}
