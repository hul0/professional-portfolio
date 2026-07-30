# Portfolio Design System & UX Architecture (`DESIGN.md`)

This document provides a comprehensive technical blueprint of the visual identity, CSS architecture, Tailwind CSS v4 design tokens, UI component mechanics, and UX flows for **`hul0/professional-portfolio`**.

---

## 1. Executive Summary & Tech Stack

The application is built with a modern, configuration-driven frontend stack engineered for maximum aesthetics, performance, and responsive elegance.

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling Architecture**: Tailwind CSS v4 (`@import "tailwindcss";`, `@import "tw-animate-css";`, `@theme inline`)
- **Color Engine**: Modern CSS Custom Properties with HSL and OKLCH color space mappings
- **Typography**: Google Fonts (`Hanken_Grotesk` primary sans, `Instrument_Serif` display heading, `Geist_Mono` tabular code)
- **Micro-Animations & Motion**: Motion / Framer Motion, CSS `@keyframes`, Canvas/SVG animated paths
- **Theme Transitions**: Native View Transition API with radial circle SVG masking

---

## 2. Design Tokens & Theme System

All design tokens are defined in [`src/app/globals.css`](/src/app/globals.css) using Tailwind CSS v4's `@theme inline` declaration and standard CSS variables.

### Color Tokens Reference Table

| Token Name | Light Mode Value (`:root`) | Dark Mode Value (`.dark`) | Purpose / Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `hsl(97 4% 100%)` | `#18181b` (Zinc-900) | Root canvas background |
| `--foreground` | `oklch(0.141 0.005 285.823)` | `oklch(0.985 0 0)` | Primary text & headings |
| `--card` | `oklch(1 0 0)` | `oklch(0.21 0.006 285.885)` | Surface card background |
| `--card-foreground` | `oklch(0.141 0.005 285.823)` | `oklch(0.985 0 0)` | Surface card text |
| `--primary` | `oklch(0.21 0.006 285.885)` | `oklch(0.92 0.004 286.32)` | Primary accent & buttons |
| `--primary-foreground` | `oklch(0.985 0 0)` | `oklch(0.21 0.006 285.885)` | Primary button text |
| `--muted` | `oklch(0.967 0.001 286.375)` | `oklch(0.274 0.006 286.033)` | Subtle background pills |
| `--muted-foreground` | `oklch(0.552 0.016 285.938)` | `oklch(0.705 0.015 286.067)` | Secondary text & subheadings |
| `--border` | `oklch(0.92 0.004 286.32)` | `oklch(1 0 0 / 10%)` | Component borders & dividers |
| `--ring` | `oklch(0.705 0.015 286.067)` | `oklch(0.552 0.016 285.938)` | Focus ring highlight |
| `--radius` | `0.625rem` (10px) | `0.625rem` (10px) | Base border-radius unit |

### As-Is Token Definitions Snippet (`globals.css`)

```css
/* src/app/globals.css:84-153 */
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
```

---

## 3. Typography Architecture

The portfolio pairs a clean humanistic sans-serif body font with an elegant serif display font to establish refined visual hierarchy.

Configured in [`src/app/layout.tsx`](/src/app/layout.tsx):

- **Primary Sans Font**: `Hanken_Grotesk` (`--font-hk-grotesk`)
  - Used for body prose, UI controls, buttons, metadata tags, and timeline entries.
- **Display Serif Font**: `Instrument_Serif` (`--font-instrument-serif`)
  - Applied via `font-[family-name:var(--font-instrument-serif)]` on major section headings (`h2`) for editorial character.
- **Monospace Font**: `Geist_Mono` (`--font-geist-mono`)
  - Used for Spotify timestamp numbers, code blocks, and system stats.

```tsx
/* src/app/layout.tsx:11-25 */
const hkGrotesk = Hanken_Grotesk({
  weight: ['400'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-hk-grotesk',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
});
```

---

## 4. Keyframe Animations & View Transitions

### Marquee & Shimmer Keyframes

```css
/* src/app/globals.css:44-82 */
--animate-marquee: marquee var(--duration) infinite linear;
--animate-marquee-vertical: marquee-vertical var(--duration) linear infinite;

@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(calc(-100% - var(--gap))); }
}

@keyframes marquee-vertical {
  from { transform: translateY(0); }
  to { transform: translateY(calc(-100% - var(--gap))); }
}

--animate-shiny-text: shiny-text 8s infinite;

@keyframes shiny-text {
  0%, 85%, 100% { background-position: calc(-100% - var(--shiny-width)) 0; }
  25%, 65% { background-position: calc(100% + var(--shiny-width)) 0; }
}

--animate-shimmer-slide: shimmer-slide var(--speed) ease-in-out infinite alternate;
--animate-spin-around: spin-around calc(var(--speed) * 2) infinite linear;

@keyframes shimmer-slide {
  to { transform: translate(calc(100cqw - 100%), 0); }
}

@keyframes spin-around {
  0% { transform: translateZ(0) rotate(0); }
  15%, 35% { transform: translateZ(0) rotate(90deg); }
  65%, 85% { transform: translateZ(0) rotate(270deg); }
  100% { transform: translateZ(0) rotate(360deg); }
}
```

### Custom Dual-Gradient Wave Loader (`.loader`)

The custom text loading indicator uses dual radial gradients clipped to `-webkit-text-stroke` text masks:

```css
/* src/app/globals.css:228-261 */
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

@keyframes l9 {
  to {
    background-position: calc(50% + 1.6em) 0, calc(50% + 3.2em) .8em;
  }
}

.dark .loader {
  color: #0000;
  -webkit-text-stroke: 1px #fff;
  background:
    radial-gradient(1.13em at 50% 1.6em, #fff 99%, #0000 101%) calc(50% - 1.6em) 0/3.2em 100% text,
    radial-gradient(1.13em at 50% -0.8em, #0000 99%, #fff 101%) 50% .8em/3.2em 100% repeat-x text;
}
```

### View Transition API Radial Theme Toggle

Theme switching transitions smoothly using an expanding SVG radial blur circle mask:

```css
/* src/app/globals.css:299-329 */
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
  to {
    mask-size: 200vmax;
  }
}
```

---

## 5. Signature UI Component Design Mechanics

### 5.1 Flanking Diagonal Pattern (`DiagonalPattern.tsx`)

Adds repeating micro-diagonal line textures along the left and right flanks of the container on medium/desktop viewports:

```tsx
/* src/components/DiagonalPattern.tsx:11-18 */
<div className={`absolute ${side}-0 w-[60px] h-full overflow-hidden sm:block hidden ${className}`} style={{ top: topOffset }}>
  <div 
    className="absolute dark:opacity-[0.04] opacity-[0.06] inset-0 w-[60px] h-full border dark:border-[#eee] border-[#000]/70"
    style={{
      backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 2px, currentcolor 2px, currentcolor 3px, transparent 3px, transparent 6px)'
    }}
  />
</div>
```

### 5.2 Neumorphic Button (`NeumorphButton.tsx`)

Crafted using pseudo-element borders (`after:border-t-[2px] after:border-b-[2px]`) and inset box shadows for tactile depth:

```tsx
/* src/components/NeumorphButton.tsx:11-18 */
<div
  className={cn(
    "relative flex w-max items-center justify-center overflow-hidden rounded-2xl border [box-shadow:0_4px_10px_-4px_rgba(15,23,42,0.15)]",
    "bg-neutral-50 border-neutral-200 after:border-neutral-100 after:border-t-[2px] after:border-b-[2px] after:border-b-neutral-300 dark:bg-[#212121] dark:border-black/50 dark:after:border-[#2A2A2A] dark:after:border-b-black/50",
    "after:absolute after:inset-0 after:rounded-2xl after:border-r-0 after:content-['']",
    "transition-all duration-150 ease-out hover:[&>div]:translate-y-[1px] hover:after:border-b-0 hover:after:border-t-neutral-300 hover:after:[box-shadow:0_3px_10px_0_rgba(15,23,42,0.12)_inset] dark:hover:after:border-t-black/50 dark:hover:after:[box-shadow:0_5px_15px_0_#00000070_inset]",
  )}
>
  <div className={cn("flex items-center justify-center p-0", className)}>
    {children}
  </div>
</div>
```

### 5.3 Bottom Gradual Blur Overlay (`GradualBlur.tsx`)

Renders a stack of 5 linear-gradient masked `div` elements with progressive `backdrop-filter: blur(...)` strengths to seamlessly blend page scrolling into the bottom viewport edge:

```tsx
/* src/components/GradualBlur.tsx:189-203 */
const divStyle: React.CSSProperties = {
  position: 'absolute',
  inset: '0',
  maskImage: `linear-gradient(${direction}, ${gradient})`,
  WebkitMaskImage: `linear-gradient(${direction}, ${gradient})`,
  backdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
  WebkitBackdropFilter: `blur(${blurValue.toFixed(3)}rem)`,
  opacity: config.opacity,
};
```

### 5.4 Spotify Player Widget (`SpotifyPlayer.tsx`)

Features animated green audio equalizer bars (`#1DB954`), interactive audio progress seeking, and Framer Motion spring expansion for scrub controls:

```tsx
/* Equalizer Animation Bars */
{isPlaying && (
  <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
    <div className="flex gap-0.5 items-end h-3">
      <span className="w-0.5 bg-[#1DB954] rounded-full animate-[pulse_1s_infinite_alternate]" style={{ height: '60%' }} />
      <span className="w-0.5 bg-[#1DB954] rounded-full animate-[pulse_0.8s_infinite_alternate_0.2s]" style={{ height: '100%' }} />
      <span className="w-0.5 bg-[#1DB954] rounded-full animate-[pulse_1.2s_infinite_alternate_0.1s]" style={{ height: '40%' }} />
    </div>
  </div>
)}
```

---

## 6. Layout & Responsive Architecture

The layout enforces strict container constraints for an optimal reading measure:

- **Max Width**: `max-w-4xl` (~896px) centered container.
- **Flanking Offsets**: `sm:w-[calc(100%-120px)]` creates 60px gutters on left and right for diagonal stripe patterns.
- **Scrollbar Hiding**: Custom webkit and standard CSS scrollbar suppression applied globally for invisible scroll interactions:

```css
/* src/app/globals.css:159-174 */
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
```

---

## 7. UX Flow & User Navigation Maps

### 7.1 Route Navigation Hierarchy

```mermaid
graph TD
    Home["/ (Home Page)<br/>Hero • Experience • Education • THM • Achievements • Proof of Work • Tech Stack • Reads"]
    
    Home -->|Click View All Achievements| AchievementsList["/achievements<br/>Achievements Showcase"]
    Home -->|Click View All Projects| ProjectsList["/projects<br/>Masonry Proof of Work Grid"]
    ProjectsList -->|Click Project Card| ProjectDetail["/projects/[slug]<br/>Project Details & Screenshots"]
    ProjectDetail -->|Click Back Button| ProjectsList
    
    Home -->|Click View All Reads| BlogsList["/blogs<br/>Articles & Curated Reads"]
    BlogsList -->|Click Article Card| BlogDetail["/blogs/[slug]<br/>Markdown Article Viewer"]
    
    Home -->|Click Sponsor Button| SponsorsPage["/sponsors<br/>GitHub / Open Source Sponsorship Tiers"]
    
    SubNav["Floating Navigation Bar"] --> Home
    SubNav --> ThemeSwitch["View Transition Theme Toggle"]
```

### 7.2 Home Page Section Execution Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Hero as Profile & Banner
    participant Spotify as Spotify Widget
    participant Timeline as Experience & Education
    participant THM as TryHackMe Stats
    participant Showcase as Proof of Work Grid
    participant Tech as Tech Marquee
    participant Footer as CTA & Reachout

    User->>Hero: Page Load (Fade-in Reveal)
    Hero->>Spotify: Scroll to About
    User->>Spotify: Click Play Audio / Expand Track Scrubber
    Spotify->>Timeline: Scroll down
    Timeline->>THM: View Cyber Security Stats
    THM->>Showcase: Browse Project Cards (Hover Elevation)
    Showcase->>Tech: Infinite Icon Marquee Scroll
    Tech->>Footer: Submit Reachout / Social Links
```

---

## 8. Summary of Key Files

- **Global Styles & Tokens**: [`src/app/globals.css`](/src/app/globals.css)
- **Root Layout & Fonts**: [`src/app/layout.tsx`](/src/app/layout.tsx)
- **Home View Composition**: [`src/components/HomeContent.tsx`](/src/components/HomeContent.tsx)
- **Navigation Component**: [`src/components/Navigation.tsx`](/src/components/Navigation.tsx)
- **Theme Provider**: [`src/components/theme-provider.tsx`](/src/components/theme-provider.tsx)
- **Neumorphic Button Component**: [`src/components/NeumorphButton.tsx`](/src/components/NeumorphButton.tsx)
- **Gradual Blur Backdrop Component**: [`src/components/GradualBlur.tsx`](/src/components/GradualBlur.tsx)
- **Spotify Player Component**: [`src/components/SpotifyPlayer.tsx`](/src/components/SpotifyPlayer.tsx)
