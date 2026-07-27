# Claude Assistant Guide (`CLAUDE.md`)

This document contains key instructions and reference information for Claude and LLM assistants working in **`hul0/professional-portfolio`**.

## Build & Verification Commands

```bash
pnpm install        # Install dependencies
pnpm dev            # Run Next.js 16 development server (--turbopack)
pnpm build          # Run Next.js 16 production build
pnpm start          # Run production server
pnpm run lint       # Run ESLint (0 errors, 0 warnings expected)
npx tsc --noEmit    # Run TypeScript compiler check (0 errors expected)
```

## Key Rules & Architectural Principles

1. **Zero Design Regression**: Preserve 100% of existing visual design, typography, spacing, colors, and micro-animations.
2. **Configuration-Driven Content**: All portfolio content (profile, bio, social links, experience, education, certifications, achievements, projects, blogs, sponsors, skills, spotify) is stored in `src/config/`. Never hardcode content values inside component files.
3. **Package Manager**: Use `pnpm` exclusively. Do not generate or commit `package-lock.json` or `bun.lock`.
4. **React 19 / Next.js 16 Best Practices**:
   - Prefer Server Components for layout & data fetching.
   - Use `useSyncExternalStore` for client-only mounted hydration checks (avoiding `setState` in `useEffect`).
   - Keep dynamic metadata updated in App Router pages (`generateMetadata`).
5. **Attribution**: Keep [`ATTRIBUTION.md`](ATTRIBUTION.md) intact.
6. **Changelogs**: Maintain change history in `CHANGELOG.md`

## File Organization Summary

- `src/config/`: Centralized TypeScript data files (`site.ts`, `profile.ts`, `social.ts`, `experience.ts`, `education.ts`, `certifications.ts`, `achievements.ts`, `projects.ts`, `blogs.ts`, `sponsors.ts`, `skills.ts`, `spotify.ts`, `navigation.ts`, `index.ts`).
- `src/app/`: Next.js 16 App Router pages, API endpoints, `sitemap.ts`, `robots.ts`, and `layout.tsx`.
- `src/components/`: Reusable React components and animation primitives.
- `src/types/`: Core TypeScript interfaces (`blog.ts`, `project.ts`, `sponsor.ts`).
