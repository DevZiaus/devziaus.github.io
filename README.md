# DevZiaus Portfolio

Personal portfolio website for **Md Ziaus Samad (DevZiaus)** — Full-stack engineer and Google Certified Associate Cloud Engineer.

Live site: [devziaus.tech](https://devziaus.tech) · Backup mirror: [devziaus.github.io](https://devziaus.github.io)

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, static export via `output: 'export'`)
- **UI:** [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Tailwind CSS v4](https://tailwindcss.com/), [Lucide React](https://lucide.dev/)
- **Fonts:** `Bricolage Grotesque` (display) and `Hanken Grotesk` (body) via `next/font/google`
- **Hosting & Forms:** [Netlify](https://www.netlify.com/) (Static Hosting, Netlify Forms, and Netlify Edge Functions) + [Cloudflare Turnstile](https://www.cloudflare.com/application-services/products/turnstile/)

## Features

- **Fully Static Export:** Builds cleanly to `out/` with static `/sitemap.xml`, `/robots.txt`, `/privacy-policy`, and `/data-deletion` routes.
- **Light & Dark Mode:** Respects `prefers-color-scheme`, persists selection in `localStorage`, and initializes via an inline boot script to avoid theme flash.
- **Accessible & Modern UI:**
  - Keyboard-friendly navigation with skip-to-content link, focus management, and `prefers-reduced-motion` support.
  - Circular, transparent pulsing Back-to-Top button with live scroll percentage (`1%`–`100%`), scroll-driven SVG progress ring (`animation-timeline: scroll(root)` with JS fallback), and CSS `scroll-state` visibility (`IntersectionObserver` fallback).
- **Multi-Layer Spam-Protected Contact Form:**
  - Client-side validation with `:user-invalid` styling and `aria-live` announcements.
  - Netlify Edge Function (`netlify/edge-functions/verify-contact.ts`) enforcing same-origin POSTs, honeypot trap, minimum time-on-form check, server-side field validation, and Cloudflare Turnstile verification before forwarding to Netlify Forms (`public/__forms.html`).
- **Centralized Content:** All profile info, services, projects, testimonials, credentials, tech stack, and blog links live in `src/data/site.ts`.

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow for GitHub Pages backup
├── netlify/
│   └── edge-functions/
│       └── verify-contact.ts   # Server-side contact form & Turnstile verification
├── public/
│   ├── __forms.html            # Static form skeleton for Netlify Forms detection
│   └── *.png / profile.jpg     # Brand logo, portrait, and project screenshots
├── src/
│   ├── app/
│   │   ├── data-deletion/      # /data-deletion page
│   │   ├── privacy-policy/     # /privacy-policy page
│   │   ├── globals.css         # Theme tokens, component styles, scroll animations
│   │   ├── layout.tsx          # Root layout, fonts, theme script, header/footer
│   │   ├── page.tsx            # Home page sections
│   │   ├── robots.ts           # Static robots.txt generator
│   │   └── sitemap.ts          # Static sitemap.xml generator
│   ├── components/
│   │   ├── BackToTop.tsx       # Pulsing circular scroll-progress Back-to-Top button
│   │   ├── ContactForm.tsx     # Accessible contact form with Turnstile
│   │   └── Header.tsx          # Sticky navbar, mobile menu, theme toggle
│   └── data/
│       └── site.ts             # Site copy, projects, services, testimonials, posts
├── DESIGN.md                   # Brand colors, typography, and shape tokens
├── netlify.toml                # Netlify build & publish configuration
└── next.config.mjs             # Next.js static export configuration
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/DevZiaus/devziaus.github.io.git
cd devziaus.github.io
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and add your Cloudflare Turnstile keys (optional for local UI preview; required for contact form verification on Netlify):

```bash
cp .env.example .env
```

```env
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your_turnstile_site_key
TURNSTILE_SECRET_KEY=your_turnstile_secret_key
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Generate the static production build in `out/` |
| `npm run start` | Serve the exported `out/` directory locally via `npx serve out` |

## Customization

- **Content & Links:** Edit [`src/data/site.ts`](src/data/site.ts) to update bio details, services, projects, testimonials, credentials, stack tags, or blog posts.
- **Design Tokens:** See [`DESIGN.md`](DESIGN.md) and [`src/app/globals.css`](src/app/globals.css) for light/dark color tokens, typography, and spacing rules.

## Deployment

### Netlify (Primary — devziaus.tech)

This repository is preconfigured for Netlify via [`netlify.toml`](netlify.toml):

1. Connect the repository in Netlify.
2. Netlify automatically runs `npm run build` and publishes `out/`.
3. Enable **Forms detection** in Netlify site settings so `public/__forms.html` is registered.
4. Add `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` under **Site configuration → Environment variables**.

### GitHub Pages (Backup — devziaus.github.io)

1. In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
2. Pushing to `main` (or running the workflow manually) executes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to build `out/` and deploy to `https://devziaus.github.io`.
3. The contact form backend (Netlify Forms + Edge Function) is active only on the primary Netlify deployment.

## Contact

- Website: [devziaus.tech](https://devziaus.tech)
- Email: [contact@devziaus.tech](mailto:contact@devziaus.tech)
- GitHub: [@DevZiaus](https://github.com/DevZiaus)
- LinkedIn: [in/devziaus](https://www.linkedin.com/in/devziaus/)
