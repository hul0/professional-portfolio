# Contributing to Professional Portfolio Template

Thank you for considering contributing! We welcome bug fixes, documentation improvements, and feature enhancements.

## Development Workflow

1. **Fork & Clone** the repository:
   ```bash
   git clone https://github.com/hul0/professional-portfolio.git
   cd professional-portfolio
   ```

2. **Install Dependencies**:
   ```bash
   pnpm install
   ```

3. **Create a Feature Branch**:
   ```bash
   git checkout -b feature/my-new-feature
   ```

4. **Verify Quality**:
   Before submitting a Pull Request, ensure:
   - TypeScript compilation passes: `npx tsc --noEmit`
   - ESLint passes without errors: `pnpm run lint`
   - Production build succeeds: `pnpm run build`

5. **Submit a Pull Request**:
   Describe your changes clearly in your PR description.

## Code Style & Conventions

- Use TypeScript for all component and utility files (`.tsx` / `.ts`).
- Keep components modular and configuration-driven.
- Avoid hardcoding values inside component render functions—place them in `src/config/`.
- Maintain visual parity with existing UI design tokens.
