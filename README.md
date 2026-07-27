# Modern Professional Portfolio Template

A high-performance, configuration-driven, open-source portfolio template built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS**.

Designed for developers, engineers, and creators who want a clean, modern, and production-ready portfolio that is easy to customize via structured configuration files.

---

## Features

- **Configuration-Driven Architecture**: Centralized data schema in `src/config/`. Customizing your portfolio requires zero code modifications—just edit TypeScript config files.
- **Modern Next.js 16 App Router**: Server Components, streaming, dynamic metadata, and route handlers.
- **Visual Parity & Rich Design**: Micro-animations, dark/light theme switching with `next-themes`, glassmorphism, and custom blur effects.
- **Complete SEO Engine**: Built-in Open Graph tags, Twitter cards, dynamic `sitemap.xml`, `robots.txt`, and JSON-LD structured data schemas.
- **Performance Optimized**: Sub-second initial page loads, optimal dynamic imports, zero external bloated dependencies, and clean tree-shaking.
- **Open-Source Friendly**: Fully documented with clear guidelines, license attribution, and standard repository hygiene.

---

## Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animation**: [Motion / Framer Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/), [React Icons](https://react-icons.github.io/react-icons/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Analytics**: Google Analytics (`@next/third-parties`) & Databuddy

---

## Project Structure

```text
├── public/                  # Static assets & images
├── src/
│   ├── app/                 # Next.js 16 App Router pages & metadata handlers
│   │   ├── api/             # API route handlers
│   │   ├── blogs/           # Blog listing & detail pages
│   │   ├── projects/        # Project listing & detail pages
│   │   ├── sponsors/        # Sponsors page
│   │   ├── globals.css      # Design system & Tailwind CSS configuration
│   │   ├── layout.tsx       # Root layout & providers
│   │   ├── page.tsx         # Home page
│   │   ├── robots.ts        # Dynamic robots.txt handler
│   │   └── sitemap.ts       # Dynamic sitemap.xml handler
│   ├── components/          # Reusable UI & section components
│   │   ├── ui/              # Primitive components & animations
│   │   └── magicui/         # Interactive elements
│   ├── config/              # Centralized portfolio configuration modules
│   │   ├── site.ts          # Site & author metadata
│   │   ├── profile.ts       # Profile header, tagline & bio
│   │   ├── social.ts        # Social links & contact info
│   │   ├── experience.ts    # Work experience timeline
│   │   ├── projects.ts      # Proof-of-work project showcase
│   │   ├── blogs.ts         # Articles & curated reads
│   │   ├── sponsors.ts      # Sponsorship info
│   │   ├── skills.ts        # Tech stack marquee
│   │   ├── spotify.ts       # Spotify player track details
│   │   ├── navigation.ts    # Navigation links & rules
│   │   └── index.ts         # Barrel export
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions & API clients
│   └── types/               # TypeScript interfaces
├── ATTRIBUTION.md           # Original author & license attribution
├── CONTRIBUTING.md          # Contribution guidelines
├── CODE_OF_CONDUCT.md       # Community standards
├── LICENSE                  # MIT License
├── SECURITY.md              # Security policy
└── CHANGELOG.md             # Version history
```

---

## Quick Start

### Prerequisites

- Node.js 20.x or higher
- `pnpm` (recommended package manager)

### 1. Clone & Install

```bash
git clone https://github.com/hul0/professional-portfolio.git
cd professional-portfolio
pnpm install
```

### 2. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Customization Guide

To personalize the portfolio with your information, navigate to `src/config/` and update the respective files:

1. **Personal Information & Owner** (`src/config/site.ts` & `src/config/profile.ts`):
   Set your name, handle, email, bio, site URL, and quote.
2. **Social Media & Contact** (`src/config/social.ts`):
   Add links to your GitHub, Twitter, LinkedIn, Email, and Resume.
3. **Work Experience** (`src/config/experience.ts`):
   Add your employment history, positions, timelines, and key achievements.
4. **Projects** (`src/config/projects.ts`):
   Configure your showcase projects, tags, descriptions, live links, and GitHub repositories.
5. **Blog Posts & Reads** (`src/config/blogs.ts`):
   List your articles, medium posts, or external writing.
6. **Tech Stack Icons** (`src/config/skills.ts`):
   Customize the technologies listed in the animated marquee.

---

## Production Build & Deployment

### Build Command

```bash
pnpm build
```

### Start Server

```bash
pnpm start
```

### Vercel / Netlify Deployment

This repository is optimized out-of-the-box for instant deployment on [Vercel](https://vercel.com/) or any standard Node.js serverless provider.

---

## Attribution & License

This project is open-source under the [MIT License](LICENSE).

Proper attribution to the original author ([N Bharath](https://github.com/Bharath200415)) is documented in [`ATTRIBUTION.md`](ATTRIBUTION.md).
