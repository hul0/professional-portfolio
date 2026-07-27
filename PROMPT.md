This project is a fork of Bharath200415/Personal_Portfolio.

Before making any changes, perform a complete analysis of the repository. Understand the architecture, data flow, component hierarchy, routing, styling, dependencies, build process, and configuration. Do not begin implementation until you have a clear understanding of how the project works.

OBJECTIVE

Transform this repository into a production-quality, well-maintained, open-source portfolio template while preserving its existing visual design.

Repository Owner

- Rupam Ghosh
- GitHub: @hul0
- Email: hulo@crine.in
- Repository: hul0/professional-portfolio

REQUIRED TASKS

1. Repository Cleanup

- Remove unused assets, images, icons, fonts, and static files.
- Remove dead code and unused utilities.
- Remove unused components, hooks, pages, layouts, and styles.
- Remove unused dependencies and development dependencies.
- Eliminate duplicate logic.
- Simplify the project structure where appropriate.
- Ensure there are no lint warnings or build warnings.

2. Modernize the Codebase

Upgrade the project to the latest stable versions where appropriate, including:

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- ESLint
- Prettier
- Other compatible dependencies

Adopt modern Next.js 16 best practices wherever possible without altering the UI.

3. Performance Optimization

Improve runtime performance while preserving identical visuals.

Optimize:

- Image loading
- Fonts
- Bundle size
- Tree shaking
- Dynamic imports
- Code splitting
- Static rendering where applicable
- Metadata generation
- Caching
- Lazy loading
- Server Components where beneficial
- Client Component boundaries
- Lighthouse Performance, Accessibility, Best Practices, and SEO scores

4. Search Engine Optimization

Implement comprehensive SEO improvements, including:

- Metadata API
- Open Graph metadata
- Twitter Cards
- robots.txt
- sitemap.xml
- Canonical URLs
- Structured data (JSON-LD)
- Semantic HTML
- Accessibility improvements that also benefit SEO

5. Configuration-Driven Portfolio

Replace every hardcoded portfolio value with structured configuration files.

Portfolio information must never be hardcoded inside components.

Create dedicated configuration/data files for:

- Personal information
- Hero
- About
- Experience
- Education
- Skills
- Projects
- Certifications
- Publications
- Achievements
- Social links
- Contact
- Navigation
- Footer
- SEO metadata

Components should only render data and contain minimal business logic.

6. Code Quality

- Improve maintainability.
- Improve readability.
- Reduce unnecessary complexity.
- Follow consistent naming conventions.
- Improve folder organization.
- Add meaningful comments only where necessary.
- Ensure strong TypeScript typing.
- Follow modern React and Next.js best practices.
- Follow clean architecture where appropriate.

7. Documentation

Create or improve:

- README.md
- CONTRIBUTING.md
- CODE_OF_CONDUCT.md
- LICENSE (MIT)
- SECURITY.md
- CHANGELOG.md
- .gitignore
- .editorconfig
- .gitattributes

The README should include:

- Project overview
- Features
- Technology stack
- Installation
- Development
- Production build
- Deployment
- Folder structure
- Configuration system
- Customization guide
- Contributing guide
- License

8. GitHub Readiness

Prepare the repository for long-term public maintenance.

Ensure:

- Clean repository structure
- Professional documentation
- Consistent formatting
- Meaningful npm scripts
- Proper package metadata
- Successful production build
- Zero lint errors
- Zero TypeScript errors

DO NOT

- Change the visual design.
- Change layouts.
- Change spacing.
- Change typography.
- Change colors.
- Change animations.
- Change user experience.
- Introduce unnecessary libraries.
- Add decorative effects.
- Use emojis anywhere.
- Rewrite the portfolio's visual identity.
- Remove attribution required by the original project's license.

EXPECTED RESULT

The finished repository should no longer feel like a quickly copied personal portfolio.

Instead, it should be:

- Production-ready
- Cleanly organized
- Highly maintainable
- Configuration-driven
- SEO optimized
- Performance optimized
- Fully documented
- Open-source friendly
- Easy to customize
- Built using modern Next.js 16 best practices
- Suitable for long-term maintenance

WORKFLOW REQUIREMENTS

Work incrementally instead of making all changes at once.

For every major phase:

1. Analyze
2. Implement
3. Build
4. Run linting
5. Run TypeScript checks
6. Verify no UI regressions
7. Commit logically before moving to the next phase

Maintain visual parity throughout the entire modernization process. The final website should look effectively identical while being significantly cleaner, faster, easier to maintain, and more extensible.