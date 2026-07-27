# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-07-28

### Added
- Created modular, typed configuration system in `src/config/` (`site.ts`, `profile.ts`, `social.ts`, `experience.ts`, `projects.ts`, `blogs.ts`, `sponsors.ts`, `skills.ts`, `spotify.ts`, `navigation.ts`).
- Dynamic `sitemap.ts` and `robots.ts` using Next.js 16 metadata handlers.
- JSON-LD structured data for Person and WebSite schemas.
- Full project documentation (`ATTRIBUTION.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`).

### Changed
- Upgraded codebase to Next.js 16 and React 19 best practices.
- Standardized package manager to `pnpm`.
- Refactored `GradualBlur` from JavaScript to TypeScript (`GradualBlur.tsx`) and replaced `mathjs` with native `Math` utilities.
- Connected all components to configuration-driven data stores.

### Fixed
- Fixed Next.js 16 deprecated `eslint` option in `next.config.ts`.
- Fixed `react-github-calendar` module export compatibility in `GitHubContributions.tsx`.
- Corrected all hardcoded legacy author metadata across all page routes and dynamic metadata functions.
