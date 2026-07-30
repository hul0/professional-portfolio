# Universal Design System Specification (`UNIVERSAL_DESIGN.md`)

A universal, production-ready frontend design system and aesthetic blueprint combining **Tailwind CSS v4**, **shadcn/ui**, **OKLCH/HSL dynamic color tokens**, **editorial typography**, and **subtle micro-interactions**.

This specification can be adopted as the foundational design system for any web application—including SaaS dashboards, marketing landing pages, developer tools, content platforms, and web applications.

---

## 1. Core Aesthetic Philosophy

1. **Tactile Depth & Glassmorphism**: High visual quality created through subtle inset box-shadows, layered pseudo-element borders, and multi-stage backdrop blur gradients instead of heavy drop shadows.
2. **Editorial Typography Contrast**: Pairing a high-contrast serif font for prominent headings with a clean humanistic sans-serif for body UI and a crisp tabular mono font for data/code.
3. **Seamless View Transitions**: Native View Transition API integration for circular expanding theme transitions when toggling between light and dark modes.
4. **Flanking Visual Rhythm**: Container layouts featuring subtle diagonal texture gutters and micro-opacity section dividers to frame application content.

---

## 2. Tech Stack & Setup Instructions

### 2.1 Dependencies

Install the core styling, motion, and icon packages:

```bash
pnpm add tailwindcss @tailwindcss/postcss tw-animate-css motion lucide-react clsx tailwind-merge next-themes
```

### 2.2 Typography Setup (`next/font` or Google Fonts)

Import fonts from Google Fonts:
- **Display Serif**: `Instrument Serif` (or `Playfair Display`, `Newsreader`)
- **Primary Sans**: `Hanken Grotesk` (or `Inter`, `Roboto`, `Outfit`)
- **Monospace**: `Geist Mono` (or `JetBrains Mono`, `Fira Code`)

In Next.js [`layout.tsx`](/src/app/layout.tsx):

```tsx
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";

const hkGrotesk = Hanken_Grotesk({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-hk-grotesk',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
});
```

---

## 3. Universal Tailwind CSS v4 Configuration (`globals.css`)

Copy this master CSS template into your project's main stylesheet (e.g. `src/app/globals.css` or `src/index.css`):

```css
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-hk-grotesk);
  --font-mono: var(--font-geist-mono);
  --font-serif: var(--font-instrument-serif);
  --color-sidebar-ring: var(--sidebar-ring);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar: var(--sidebar);
  --color-chart-5: var(--chart-5);
  --color-chart-4: var(--chart-4);
  --color-chart-3: var(--chart-3);
  --color-chart-2: var(--chart-2);
  --color-chart-1: var(--chart-1);
  --color-ring: var(--ring);
  --color-input: var(--input);
  --color-border: var(--border);
  --color-destructive: var(--destructive);
  --color-accent-foreground: var(--accent-foreground);
  --color-accent: var(--accent);
  --color-muted-foreground: var(--muted-foreground);
  --color-muted: var(--muted);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-secondary: var(--secondary);
  --color-primary-foreground: var(--primary-foreground);
  --color-primary: var(--primary);
  --color-popover-foreground: var(--popover-foreground);
  --color-popover: var(--popover);
  --color-card-foreground: var(--card-foreground);
  --color-card: var(--card);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);

  /* Animation Tokens */
  --animate-marquee: marquee var(--duration) infinite linear;
  --animate-marquee-vertical: marquee-vertical var(--duration) linear infinite;
  --animate-shiny-text: shiny-text 8s infinite;
  --animate-shimmer-slide: shimmer-slide var(--speed) ease-in-out infinite alternate;
  --animate-spin-around: spin-around calc(var(--speed) * 2) infinite linear;

  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(calc(-100% - var(--gap))); }
  }
  @keyframes marquee-vertical {
    from { transform: translateY(0); }
    to { transform: translateY(calc(-100% - var(--gap))); }
  }
  @keyframes shiny-text {
    0%, 85%, 100% { background-position: calc(-100% - var(--shiny-width)) 0; }
    25%, 65% { background-position: calc(100% + var(--shiny-width)) 0; }
  }
  @keyframes shimmer-slide {
    to { transform: translate(calc(100cqw - 100%), 0); }
  }
  @keyframes spin-around {
    0% { transform: translateZ(0) rotate(0); }
    15%, 35% { transform: translateZ(0) rotate(90deg); }
    65%, 85% { transform: translateZ(0) rotate(270deg); }
    100% { transform: translateZ(0) rotate(360deg); }
  }
}

/* ==========================================================================
   Color Design Tokens (OKLCH + HSL)
   ========================================================================== */
:root {
  --radius: 0.625rem;
  --background: hsl(97 4% 100%);
  --foreground: oklch(0.141 0.005 285.823);
  --loader-bg: hsl(97 4% 100%);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.141 0.005 285.823);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.141 0.005 285.823);
  --primary: oklch(0.21 0.006 285.885);
  --primary-foreground: oklch(0.985 0 0);
  --secondary: oklch(0.967 0.001 286.375);
  --secondary-foreground: oklch(0.21 0.006 285.885);
  --muted: oklch(0.967 0.001 286.375);
  --muted-foreground: oklch(0.552 0.016 285.938);
  --accent: oklch(0.967 0.001 286.375);
  --accent-foreground: oklch(0.21 0.006 285.885);
  --destructive: oklch(0.577 0.245 27.325);
  --border: oklch(0.92 0.004 286.32);
  --input: oklch(0.92 0.004 286.32);
  --ring: oklch(0.705 0.015 286.067);
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.141 0.005 285.823);
  --sidebar-primary: oklch(0.21 0.006 285.885);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.967 0.001 286.375);
  --sidebar-accent-foreground: oklch(0.21 0.006 285.885);
  --sidebar-border: oklch(0.92 0.004 286.32);
  --sidebar-ring: oklch(0.705 0.015 286.067);
}

.dark {
  --background: #18181b;
  --foreground: oklch(0.985 0 0);
  --loader-bg: #18181b;
  --card: oklch(0.21 0.006 285.885);
  --card-foreground: oklch(0.985 0 0);
  --popover: #18181b;
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.92 0.004 286.32);
  --primary-foreground: oklch(0.21 0.006 285.885);
  --secondary: oklch(0.274 0.006 286.033);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.274 0.006 286.033);
  --muted-foreground: oklch(0.705 0.015 286.067);
  --accent: oklch(0.274 0.006 286.033);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.704 0.191 22.216);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.552 0.016 285.938);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.21 0.006 285.885);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.274 0.006 286.033);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(1 0 0 / 10%);
  --sidebar-ring: oklch(0.552 0.016 285.938);
}

/* ==========================================================================
   Base Resets & Scrollbar Suppression
   ========================================================================== */
@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  html {
    view-transition-name: root;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  html::-webkit-scrollbar {
    display: none;
  }
  body {
    @apply bg-background text-foreground;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  body::-webkit-scrollbar {
    display: none;
  }
}

/* ==========================================================================
   Custom UI Micro-Animations
   ========================================================================== */
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
.animate-blink {
  animation: blink 1s step-end infinite;
}

@keyframes fadeIn {
  0% { opacity: 0; transform: translateY(2px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn {
  animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
}

@keyframes fadeUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-up {
  animation: fadeUp 0.4s ease-out forwards;
}

/* Wave Text Loader */
.loader {
  width: fit-content;
  font-size: 40px;
  line-height: 1.5;
  font-family: system-ui, sans-serif;
  font-weight: bold;
  text-transform: uppercase;
  color: #0000;
  -webkit-text-stroke: 1px #000;
  background:
    radial-gradient(1.13em at 50% 1.6em, #000 99%, #0000 101%) calc(50% - 1.6em) 0/3.2em 100% text,
    radial-gradient(1.13em at 50% -0.8em, #0000 99%, #000 101%) 50% .8em/3.2em 100% repeat-x text;
  animation: l9 2s linear infinite;
}
.loader:before { content: "Loading"; }

@keyframes l9 {
  to { background-position: calc(50% + 1.6em) 0, calc(50% + 3.2em) .8em; }
}

.dark .loader {
  color: #0000;
  -webkit-text-stroke: 1px #fff;
  background:
    radial-gradient(1.13em at 50% 1.6em, #fff 99%, #0000 101%) calc(50% - 1.6em) 0/3.2em 100% text,
    radial-gradient(1.13em at 50% -0.8em, #0000 99%, #fff 101%) 50% .8em/3.2em 100% repeat-x text;
}

/* View Transition API Theme Switch Mask */
:root {
  --expo-out: cubic-bezier(0.19, 1, 0.22, 1);
}
::view-transition-group(root) {
  animation-timing-function: var(--expo-out);
}
::view-transition-new(root) {
  mask: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><filter id="blur"><feGaussianBlur stdDeviation="2"/></filter></defs><circle cx="20" cy="20" r="18" fill="white" filter="url(%23blur)"/></svg>') center / 0 no-repeat;
  animation: scale 1s;
  animation-fill-mode: both;
}
::view-transition-old(root),
.dark::view-transition-old(root) {
  animation: none;
  animation-fill-mode: both;
  z-index: -1;
}
.dark::view-transition-new(root) {
  animation: scale 1s;
  animation-fill-mode: both;
}
@keyframes scale {
  to { mask-size: 200vmax; }
}
```

---

## 4. shadcn/ui Integration Configuration

Save the following standard configuration in `components.json` at your project root:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "",
    "css": "src/app/globals.css",
    "baseColor": "neutral",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

### 4.1 Utility Helper (`src/lib/utils.ts`)

```ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

---

## 5. Reusable Aesthetic Component Building Blocks

### 5.1 Neumorphic Tactile Button (`NeumorphButton.tsx`)

A pressable button element with subtle inset borders and soft elevated drop shadows:

```tsx
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type NeumorphButtonProps = {
  children: ReactNode;
  className?: string;
};

export const NeumorphButton = ({ children, className }: NeumorphButtonProps) => {
  return (
    <div
      className={cn(
        "relative flex w-max items-center justify-center overflow-hidden rounded-2xl border [box-shadow:0_4px_10px_-4px_rgba(15,23,42,0.15)]",
        "bg-neutral-50 border-neutral-200 after:border-neutral-100 after:border-t-[2px] after:border-b-[2px] after:border-b-neutral-300 dark:bg-[#212121] dark:border-black/50 dark:after:border-[#2A2A2A] dark:after:border-b-black/50",
        "after:absolute after:inset-0 after:rounded-2xl after:border-r-0 after:content-['']",
        "transition-all duration-150 ease-out hover:[&>div]:translate-y-[1px] hover:after:border-b-0 hover:after:border-t-neutral-300 hover:after:[box-shadow:0_3px_10px_0_rgba(15,23,42,0.12)_inset] dark:hover:after:border-t-black/50 dark:hover:after:[box-shadow:0_5px_15px_0_#00000070_inset]"
      )}
    >
      <div className={cn("flex items-center justify-center p-0", className)}>
        {children}
      </div>
    </div>
  );
};
```

### 5.2 Flanking Diagonal Gutter Pattern (`DiagonalPattern.tsx`)

Provides repeating stripe textures along container boundaries:

```tsx
export function DiagonalPattern({ side, topOffset = '0' }: { side: 'left' | 'right'; topOffset?: string }) {
  return (
    <div className={`absolute ${side}-0 w-[60px] h-full overflow-hidden sm:block hidden`} style={{ top: topOffset }}>
      <div 
        className="absolute dark:opacity-[0.04] opacity-[0.06] inset-0 w-[60px] h-full border dark:border-[#eee] border-[#000]/70"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 2px, currentcolor 2px, currentcolor 3px, transparent 3px, transparent 6px)'
        }}
      />
    </div>
  );
}
```

### 5.3 Subtle Section Divider Line (`SectionBorder.tsx`)

```tsx
import { cn } from "@/lib/utils";

export function SectionBorder({ className }: { className?: string }) {
  return <div className={cn("border-t border-black/5 dark:border-white/10 w-full", className)} />;
}
```

### 5.4 View Transition Theme Toggle Switch (`ThemeToggle.tsx`)

Uses standard `next-themes` and triggers `document.startViewTransition()` for expanding radial mask animations:

```tsx
'use client';

import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggle = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      (document as Document & { startViewTransition: (cb: () => void) => void }).startViewTransition(() => {
        setTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  };

  return (
    <button
      onClick={toggle}
      className="w-8 h-8 rounded-full flex items-center justify-center bg-black/5 dark:bg-white/10 text-foreground transition-colors"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </button>
  );
}
```

---

## 6. Layout Guidelines for Different Web Application Types

### 6.1 Content Platform & Marketing Site Layout (Centered Gutter Focus)

- **Max Width**: `max-w-4xl` (~896px)
- **Container Class**: `mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl`
- **Serif Section Headers**: `<h2 className="text-xl sm:text-2xl font-[family-name:var(--font-instrument-serif)] opacity-80 mb-4">`
- **Use Case**: Documentation, articles, personal sites, blog hubs, landing pages.

### 6.2 SaaS Dashboard & Developer Tool Layout (Full Width Grid)

- **Max Width**: `max-w-7xl` (~1280px)
- **Cards Grid**: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`
- **Card Surface Style**: `bg-card text-card-foreground rounded-2xl border border-border/60 hover:border-border transition-all shadow-sm`
- **Use Case**: Control panels, analytics dashboards, web tools, cloud platforms.

---

## 7. Summary Checklist for Implementation

- [ ] Add `@import "tailwindcss";` and `@theme inline` variables to `globals.css`.
- [ ] Configure `Hanken Grotesk` (sans) and `Instrument Serif` (display serif) fonts.
- [ ] Implement global scrollbar hiding reset in `@layer base`.
- [ ] Copy `NeumorphButton.tsx`, `DiagonalPattern.tsx`, and `SectionBorder.tsx`.
- [ ] Set up `next-themes` with `document.startViewTransition` support.
- [ ] Use `font-[family-name:var(--font-instrument-serif)]` on major section headings.
