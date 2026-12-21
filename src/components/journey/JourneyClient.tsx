'use client';

import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import PageNavigation from '@/components/Navigation';
import DiagonalPattern from '@/components/DiagonalPattern';
import CallToAction from '@/components/CallToAction';
import { JourneyConfig, JourneyViewMode, JourneyYear } from '@/config';
import PathModeSwitcher from './PathModeSwitcher';
import ParallaxTimeline from './ParallaxTimeline';

interface JourneyClientProps {
  config: JourneyConfig;
}

const ALL_YEARS: JourneyYear[] = [2022, 2023, 2024, 2025, 2026];

export default function JourneyClient({ config }: JourneyClientProps) {
  const [activeMode, setActiveMode] = useState<JourneyViewMode>('combined');
  const [activeYear, setActiveYear] = useState<JourneyYear>(2022);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let frameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };
    frameId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(frameId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('section[data-year]')
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const yearValue = Number(visible[0].target.getAttribute('data-year'));
          if (ALL_YEARS.includes(yearValue as JourneyYear)) {
            setActiveYear(yearValue as JourneyYear);
          }
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [activeMode]);

  const handleSelectYear = (year: JourneyYear) => {
    setActiveYear(year);
    const target = document.getElementById(`year-${year}`);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300 relative"
      style={{ fontFamily: 'var(--font-hk-grotesk)' }}
    >
      <div className="relative mx-auto max-w-4xl min-h-screen">
        <DiagonalPattern side="left" topOffset="0" />
        <DiagonalPattern side="right" topOffset="0" />

        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          <div className="text-base sm:px-12 px-4 pt-4 sm:pt-6">
              <div className="mb-5">
                <PageNavigation />
              </div>

              <div className="mb-4">
                <h1 className="text-2xl sm:text-3xl font-[family-name:var(--font-instrument-serif)] italic font-medium mb-1 text-neutral-900 dark:text-neutral-100 tracking-tight">
                  {config.title}
                </h1>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                  {config.subtitle}
                </p>
              </div>

              <PathModeSwitcher
                activeMode={activeMode}
                onModeChange={setActiveMode}
                years={ALL_YEARS}
                activeYear={activeYear}
                onSelectYear={handleSelectYear}
              />

              <ParallaxTimeline
                years={ALL_YEARS}
                milestones={config.milestones}
                activeMode={activeMode}
              />

              <div className="pt-8 pb-20 sm:pb-24">
                <CallToAction preText="Want to talk about security or engineering work?" />
              </div>
          </div>
        </div>
      </div>
    </div>
  );
}
