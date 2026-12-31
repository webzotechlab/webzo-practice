import webzoLogo from '../assets/webzo-logo.png';

/**
 * Central site configuration.
 * Replace empty strings / placeholder values before production launch.
 */
export const siteConfig = {
  companyName: 'WEBZO',
  companyTagline: 'Digital Product & Software Engineering Studio',
  logoUrl: webzoLogo,

  // TODO: Add phone number (e.g. "+91 98765 43210"). Leave empty to hide phone links.
  phone: '',
  // TODO: Add contact email (e.g. "hello@yourdomain.com"). Leave empty to hide email links.
  email: '',

  // TODO: Add full URLs for active social profiles. Empty entries are hidden automatically.
  socialLinks: {
    github: '',
    linkedin: '',
    x: '',
  },

  // TODO: Add production domain (e.g. "https://yourdomain.com"). Empty omits canonical & og:url.
  productionDomain: '',

  // TODO: Add form submission endpoint URL (or set VITE_FORM_ENDPOINT in .env).
  formEndpoint: '',

  // TODO: Add external booking URL (e.g. Cal.com / Calendly). Empty falls back to /start-project.
  bookingLink: '',

  // TODO: Add WhatsApp number in international format without + (e.g. "919876543210"). Empty hides button.
  whatsappNumber: '',

  // Confirmed business claims (safe to display)
  replyTimeHours: 2,
  replyTimeText: 'Replies in 2 business hours',
  bugFixDays: 30,
  workingHours: 'Mon to Sat, 9 AM to 6 PM IST',
  location: 'Remote-first studio, India',

  // Draft copy
  footerDescription: {
    text: 'A remote-first software engineering studio in India building fast, maintainable web platforms, mobile apps, and AI workflows.',
    draft: true,
  },
};
