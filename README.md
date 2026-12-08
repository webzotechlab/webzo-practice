# Studio Website

A minimal, accessible, and smoothly animated website for a software development & digital product studio, built with React, Vite, Tailwind CSS, Redux Toolkit, Framer Motion, and React Router.

## Getting Started

Install dependencies manually and start the dev server:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Configuration (`src/data/siteConfig.js`)

All studio-specific inputs live in `src/data/siteConfig.js`. Fill in the `TODO` fields before launching:

- `companyName` — Your studio or agency name (fallback: `"Studio Name"`)
- `logoUrl` — Optional logo image URL (fallback: geometric cyan mark + wordmark)
- `phone` / `email` — Contact details (hidden automatically when empty)
- `socialLinks` — URLs for `github`, `linkedin`, `x` (hidden automatically when empty)
- `productionDomain` — Full HTTPS domain (enables `canonical` and `og:url` tags)
- `bookingLink` — External 15-minute call link (fallback: `/start-project`)
- `whatsappNumber` — International format without `+` (hidden when empty)

## Connecting the Contact Form

Form submission is handled in `src/utils/submitInquiry.js`. To connect a backend or form service (Formspree, Web3Forms, or your own API):

1. Set `formEndpoint` in `src/data/siteConfig.js`, **or**
2. Set `VITE_FORM_ENDPOINT=https://your-endpoint.example/submit` in a `.env` file.

When no endpoint is configured, the form validates inputs and displays an honest *"Form not connected yet"* notice without faking a success response.

## Editing Page Content

All copy and structured data live in `src/data/`:

- `services.js` — 6 services (the Hero `"6 Services"` stat is derived from `services.length`)
- `process.js` — 4 delivery steps
- `projects.js` — 3 concept project showcases
- `tech.js` — 16 technology tiles and tooltips
- `faq.js` — 4 FAQ items

Items marked with `draft: true` contain placeholder copy ready to be replaced with your final copy.

## SEO Note (Client-Rendered Vite App)

This project uses `react-helmet-async` for per-route `<title>`, `<meta name="description">`, and Open Graph / Twitter tags. Because it is a client-rendered Vite SPA, search crawlers that do not execute JavaScript will only see the base `index.html` metadata. For full static HTML per route, consider adding a prerendering step such as `vite-plugin-ssg` or `vite-prerender-plugin` in a follow-up.
