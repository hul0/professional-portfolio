# AI Agent Developer Guide (`AGENTS.md`)

Welcome! This document provides essential instructions, architectural context, and strict guidelines for AI agents (and human contributors) working on **`hul0/professional-portfolio`**.

---

## 1. Project Overview

- **Repository**: `hul0/professional-portfolio`
- **Owner**: Rupam Ghosh ([@hul0](https://github.com/hul0) / `hulo@crine.in`)
- **Forked From**: [Bharath200415/Personal_Portfolio](https://github.com/Bharath200415/Personal_Portfolio)
- **Stack**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion / Framer Motion.
- **Purpose**: A production-ready, configuration-driven, open-source portfolio template.

---

## 2. Core Directives & Strict Rules

> [!IMPORTANT]
> 1. **Changelogs**: Maintain change history in `CHANGELOG.md`
> 2. **Configuration-Driven**: All portfolio data (profile, projects, experience, education, certifications, achievements, blogs, sponsors, social links) MUST reside in `src/config/`. NEVER hardcode personal details or content directly inside React components.
> 3. **Package Manager**: Use **`pnpm`** exclusively (`pnpm install`, `pnpm dev`, `pnpm build`, `pnpm run lint`). Do NOT commit `package-lock.json` or `bun.lock`.
> 4. **Attribution**: Preserve [`ATTRIBUTION.md`](ATTRIBUTION.md) and original license attributions at all times.
> 5. **Type Safety**: Maintain 100% strict TypeScript types. Avoid using `any` or disabling type checking.

---

## 3. Essential Commands

| Action | Command |
| :--- | :--- |
| **Install Dependencies** | `pnpm install` |
| **Development Server** | `pnpm dev` |
| **Production Build** | `pnpm build` |
| **Start Production Server**| `pnpm start` |
| **TypeScript Validation** | `npx tsc --noEmit` |
| **ESLint Check** | `pnpm run lint` |

---

## 4. Configuration Architecture Layout

All content is configured modularly inside `src/config/`:

```text
src/config/
├── site.ts          # Site title, metadata, author handle, analytics IDs
├── profile.ts       # Hero details, tagline, profile & banner images, bio
├── social.ts        # Social links (GitHub, Twitter, LinkedIn, Mail, Resume)
├── experience.ts    # Work timeline items, positions, achievements
├── education.ts     # Academic degrees, institutions, study fields
├── certifications.ts # Technical certifications & credentials
├── achievements.ts  # Honors, awards, hackathons & milestones
├── projects.ts      # Proof-of-work project showcase listings
├── blogs.ts         # Articles & curated reads
├── sponsors.ts      # Sponsorship page data & links
├── skills.ts        # Marquee tech stack icons
├── spotify.ts       # Spotify player track details & audio URL
├── navigation.ts    # Navigation links & back-arrow exclusion routes
└── index.ts         # Central barrel export
```

---

## 5. Architectural & Coding Guidelines

- **Next.js 16 Best Practices**: Keep page routes as Server Components where possible; restrict `'use client'` to interactive boundaries.
- **Client Hydration**: Use `useSyncExternalStore` for client-only mounted checks to prevent React 19 hydration mismatch warnings.
- **SEO Engine**: Dynamic metadata handlers are located at `src/app/sitemap.ts` and `src/app/robots.ts`. Open Graph tags and JSON-LD schemas are generated in `src/app/layout.tsx`.
- **Styling**: Tailwind CSS v4 styling rules reside in `src/app/globals.css`. Custom fonts (`Instrument_Serif` and `Hanken_Grotesk`) are configured via `next/font/google`.
