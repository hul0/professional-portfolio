# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2026-12-22

### Added
- Added `/journey` dual-path 2022–2026 timeline route (`src/app/journey/page.tsx`) with `BreadcrumbList` JSON-LD and SEO metadata.
- Added configuration-driven journey dataset (`src/config/journey.ts`) covering Cybersecurity (core focus) and Computer Science milestones with expandable 2022–2026 journal entries.
- Added snaky dual-strand SVG parallax timeline components under `src/components/journey/` (`JourneyClient.tsx`, `PathModeSwitcher.tsx`, `ParallaxTimeline.tsx`, `JourneyCard.tsx`) powered by `framer-motion` scroll transforms and `lenis` smooth scrolling.
- Added `/journey` CTA entry point in `HomeContent.tsx` and registered `/journey` in `src/config/navigation.ts` and `src/app/sitemap.ts`.

## [1.1.1] - 2026-12-07

### Added
- Added web app manifest (`src/app/manifest.ts`) and per-page `SoftwareApplication`, `BlogPosting`, and `BreadcrumbList` JSON-LD structured data on project and blog detail routes.
- Added global, theme-aware ambient snow particles (`SnowOverlay.tsx` using `react-snowfall`) mounted in `src/app/layout.tsx` and configured via `siteConfig.snow` in `src/config/site.ts`, respecting `prefers-reduced-motion`.

### Changed
- Improved SEO across `src/config/site.ts`, `src/app/layout.tsx`, and all page routes with cybersecurity-first metadata, canonical URLs, enhanced `robots` directives, Open Graph/Twitter tags, and a rich `Person` + `WebSite` JSON-LD `@graph`.
- Updated `src/config/experience.ts`: marked Forge IT Systems internship as ended in September 2026, and added `Wing Co-ordinator` at Cybernix Wing, Phoenix (September 2026 – Present) and `Cybersecurity Lead` at GDGoC Netaji Subhash Engineering College (December 2026 – Present).
- Updated profile picture across the site (`src/config/profile.ts`, `CallToAction.tsx`, `ProfileHeader.tsx`, `layout.tsx`) to use `/images/rupamghosh.webp` with `/images/rupamghosh.jpeg` fallback instead of `/images/hulo-pfp.webp`.
- Moved `OnekoCat` from individual subpage client components into `src/app/layout.tsx` so it is active globally across every route, including the homepage.
- Replaced the static TryHackMe S3 badge image in `TryHackMeSection.tsx` with the dynamic auto-updating TryHackMe banner script (`tryhackmeBadgeScriptUrl` configured in `src/config/social.ts`).

## [1.1.0] - 2026-07-31

### Added
- Created [`DESIGN.md`](/DESIGN.md) document detailing the project's visual identity, Tailwind CSS v4 design tokens, exact CSS keyframes & snippets, typography specifications, UI component mechanics (`DiagonalPattern`, `NeumorphButton`, `GradualBlur`, `SpotifyPlayer`), and complete UX flow Mermaid diagrams.
- Created [`UNIVERSAL_DESIGN.md`](/UNIVERSAL_DESIGN.md) universal design system specification enabling any web project (SaaS apps, dashboards, marketing pages, content platforms, tools) to adopt this Tailwind CSS v4 + shadcn/ui aesthetic architecture.

## [1.0.0] - 2026-07-30

### Added
- Added `TryHackMeSection` component (`src/components/TryHackMeSection.tsx`) displaying TryHackMe profile, badge, and cybersecurity stats (`hulo`).
- Extended `SocialLinksConfig` (`src/config/social.ts`) with `tryhackme`, `leetcode`, and `devto` profile links.
- Added TryHackMe, LeetCode, and Dev.to interactive button items across `ProfileHeader.tsx` and `Reachout.tsx`.
- Added `coverImage` field to `BlogPost` type (`src/types/blog.ts`) and mapped Dev.to `cover_image`/`social_image` in `src/lib/devto.ts`.
- Integrated Dev.to / Forem API client (`src/lib/devto.ts`) supporting `DEV_COMMUNITY_API_KEY` authentication for dynamic article fetching.
- Added `/api/blogs` API route handler (`src/app/api/blogs/route.ts`) to serve dynamic blog posts to client components.
- Added `.env` and `.env.example` configurations for `DEV_COMMUNITY_API_KEY`.

### Changed
- Updated `BlogCard` and `BlogContent` to render Next.js optimized, lazy-loaded cover image previews (`next/image` with `loading="lazy"`).
- Refactored `BlogsPage` (`src/app/blogs/page.tsx`), single article view (`src/app/blogs/[id]/page.tsx`), and home page (`src/app/page.tsx`) to dynamically render articles fetched from Dev.to API.
- Enhanced blog listings (`BlogCard.tsx`) to display publication dates, preview descriptions, read time metadata, and tech topic tags alongside blog titles.
### Fixed
- Fixed CSS issue where hovering a blog card dimmed out sibling cards (`group-has-hover:opacity-40`). Replaced with clean individual card hover states (`BlogCard.tsx`).

## [0.1.0] - 2026-07-28

### Added
- Added `imageUrl` support for educational institution logos and certification issuer icons across `EducationItem`, `CertificationItem`, `EducationContent.tsx`, and `CertificationsContent.tsx`.
- Added three new configuration modules: `src/config/education.ts`, `src/config/certifications.ts`, and `src/config/achievements.ts`.
- Added dedicated page route `/achievements` (`src/app/achievements/page.tsx`) with client component `AchievementsListClient.tsx` and card renderer `AchievementCard.tsx`.
- Integrated Education, Certifications, and Achievements preview sections into home page layout (`HomeContent.tsx`).
- Updated site navigation (`navigation.ts`) and dynamic sitemap (`sitemap.ts`) to include `/achievements`.
- Integrated Vercel Analytics (`@vercel/analytics`) into root layout (`layout.tsx`).
- Configured wildcard HTTPS remote image patterns in `next.config.ts` to support external skill icons (e.g. `cdn.simpleicons.org`).
- Created modular, typed configuration system in `src/config/` (`site.ts`, `profile.ts`, `social.ts`, `experience.ts`, `education.ts`, `certifications.ts`, `achievements.ts`, `projects.ts`, `blogs.ts`, `sponsors.ts`, `skills.ts`, `spotify.ts`, `navigation.ts`).
- Dynamic `sitemap.ts` and `robots.ts` using Next.js 16 metadata handlers.
- JSON-LD structured data for Person and WebSite schemas.
- Full project documentation (`AGENTS.md`, `CLAUDE.md`, `ATTRIBUTION.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`).

### Changed
- Aligned UI layout, container margins (`sm:px-12 py-2`), typography (`Instrument_Serif` title headers), and animations (`OnekoCat`, `DiagonalPattern`, `FadeIn`) on `/achievements` to match `/projects` and `/blogs` pages.
- Refactored external script loading to use Next.js `Script` component (`next/script`) in `layout.tsx`, resolving client-side script tag rendering warnings.
- Added `unoptimized` image prop for vector SVG tech stack icons in `TechStackMarquee.tsx`.
- Removed `@upstash/redis` dependency, Redis visitor tracking endpoints (`/api/visitors`), and visitor count UI element to eliminate missing Redis credentials warnings.
- Removed Google Analytics (`@next/third-parties/google`) in favor of Vercel Analytics.
- Upgraded codebase to Next.js 16 and React 19 best practices.
- Standardized package manager to `pnpm`.
- Refactored `GradualBlur` from JavaScript to TypeScript (`GradualBlur.tsx`) and replaced `mathjs` with native `Math` utilities.
- Connected all components to configuration-driven data stores.

### Fixed
- Fixed `packages field missing or empty` build error on Cloudflare Pages by declaring workspace package paths in `pnpm-workspace.yaml`.
- Resolved `Uncaught Error: Invalid src prop` on `next/image` for `cdn.simpleicons.org` and external hostnames.
- Fixed Next.js 16 deprecated `eslint` option in `next.config.ts`.
- Fixed `react-github-calendar` module export compatibility in `GitHubContributions.tsx`.
- Corrected all hardcoded legacy author metadata across all page routes and dynamic metadata functions.

