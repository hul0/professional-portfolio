'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { JourneyMilestone, JourneyViewMode, JourneyYear } from '@/config';
import JourneyCard from './JourneyCard';

interface ParallaxTimelineProps {
  years: JourneyYear[];
  milestones: JourneyMilestone[];
  activeMode: JourneyViewMode;
}

interface Point {
  x: number;
  y: number;
}

interface SvgPathsState {
  width: number;
  height: number;
  cyberPath: string;
  csPath: string;
}

function buildSnakyPath(points: Point[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p1 = points[i];
    const p2 = points[i + 1];
    const midY = (p1.y + p2.y) / 2;
    d += ` C ${p1.x} ${midY}, ${p2.x} ${midY}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function YearWatermark({ year }: { year: JourneyYear }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-32, 36]
  );

  return (
    <div ref={ref} className="relative h-0 pointer-events-none select-none">
      <motion.span
        style={{ y }}
        aria-hidden="true"
        className="block text-[5.5rem] sm:text-[9rem] leading-none font-[family-name:var(--font-instrument-serif)] italic text-neutral-900/[0.045] dark:text-white/[0.045] text-right pr-1"
      >
        {year}
      </motion.span>
    </div>
  );
}

export default function ParallaxTimeline({
  years,
  milestones,
  activeMode,
}: ParallaxTimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [svgPaths, setSvgPaths] = useState<SvgPathsState>({
    width: 0,
    height: 0,
    cyberPath: '',
    csPath: '',
  });

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 80%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const measurePaths = useCallback(() => {
    const container = timelineRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const getPoints = (selector: string): Point[] => {
      const nodes = Array.from(container.querySelectorAll<HTMLElement>(selector));
      return nodes.map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top + rect.height / 2,
        };
      });
    };

    const cyberPoints = getPoints('[data-journey-node="cybersecurity"]');
    const csPoints = getPoints('[data-journey-node="computer-science"]');

    setSvgPaths({
      width: containerRect.width,
      height: containerRect.height,
      cyberPath: buildSnakyPath(cyberPoints),
      csPath: buildSnakyPath(csPoints),
    });
  }, []);

  useEffect(() => {
    const container = timelineRef.current;
    if (!container) return;

    const frame = window.requestAnimationFrame(measurePaths);
    const observer = new ResizeObserver(() => {
      window.requestAnimationFrame(measurePaths);
    });
    observer.observe(container);
    window.addEventListener('resize', measurePaths);

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', measurePaths);
    };
  }, [measurePaths, activeMode, milestones]);

  // Filter and maintain consistent snaky alternation per track
  const visibleMilestones = milestones.filter(
    (m) => activeMode === 'combined' || m.path === activeMode
  );

  // Track per-path indices so each snaky curve alternates smoothly left <-> right
  const pathIndexCounter: Record<'cybersecurity' | 'computer-science', number> = {
    cybersecurity: 0,
    'computer-science': 0,
  };

  return (
    <div ref={timelineRef} className="relative pt-4 pb-12">
      {/* Snaky Dual-Strand SVG Parallax Layer */}
      {svgPaths.width > 0 && svgPaths.height > 0 && (
        <svg
          aria-hidden="true"
          width={svgPaths.width}
          height={svgPaths.height}
          viewBox={`0 0 ${svgPaths.width} ${svgPaths.height}`}
          fill="none"
          className="pointer-events-none absolute inset-0 overflow-visible z-0"
        >
          {/* Computer Science Snaky Companion Strand */}
          {svgPaths.csPath && activeMode !== 'cybersecurity' && (
            <>
              <path
                d={svgPaths.csPath}
                stroke="currentColor"
                strokeWidth={1.25}
                strokeDasharray="4 6"
                className="text-neutral-300/60 dark:text-neutral-700/60"
              />
              <motion.path
                d={svgPaths.csPath}
                stroke="currentColor"
                strokeWidth={1.5}
                strokeDasharray="4 6"
                strokeLinecap="round"
                className="text-neutral-600 dark:text-neutral-400"
                style={{
                  pathLength: prefersReducedMotion ? 1 : smoothProgress,
                }}
              />
            </>
          )}

          {/* Cybersecurity Special Core Snaky Strand */}
          {svgPaths.cyberPath && activeMode !== 'computer-science' && (
            <>
              <path
                d={svgPaths.cyberPath}
                stroke="currentColor"
                strokeWidth={2}
                className="text-emerald-600/15 dark:text-[#88CC14]/15"
              />
              <motion.path
                d={svgPaths.cyberPath}
                stroke="currentColor"
                strokeWidth={6}
                strokeLinecap="round"
                className="text-emerald-500/15 dark:text-[#88CC14]/15"
                style={{
                  pathLength: prefersReducedMotion ? 1 : smoothProgress,
                }}
              />
              <motion.path
                d={svgPaths.cyberPath}
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                className="text-emerald-600 dark:text-[#88CC14]"
                style={{
                  pathLength: prefersReducedMotion ? 1 : smoothProgress,
                }}
              />
            </>
          )}
        </svg>
      )}

      {/* Chronological 2022-2026 Chapters */}
      <div className="relative z-10 space-y-6 sm:space-y-10">
        {years.map((year) => {
          const yearItems = visibleMilestones.filter((m) => m.year === year);
          if (yearItems.length === 0) return null;

          // Keep Cybersecurity first inside Combined mode for priority rhythm
          const orderedItems =
            activeMode === 'combined'
              ? [...yearItems].sort((a, b) =>
                  a.path === b.path ? 0 : a.path === 'cybersecurity' ? -1 : 1
                )
              : yearItems;

          return (
            <section
              key={year}
              id={`year-${year}`}
              data-year={year}
              className="relative scroll-mt-20 pt-4 sm:pt-6"
            >
              <YearWatermark year={year} />

              <div className="mb-2 sm:mb-3">
                <span className="text-xs font-mono tracking-widest text-neutral-400 dark:text-neutral-500">
                  {year}
                </span>
              </div>

              <div className="space-y-2 sm:space-y-4">
                {orderedItems.map((milestone) => {
                  const trackIdx = pathIndexCounter[milestone.path];
                  pathIndexCounter[milestone.path] += 1;
                  const side = trackIdx % 2 === 0 ? 'left' : 'right';

                  return (
                    <JourneyCard
                      key={milestone.id}
                      milestone={milestone}
                      index={trackIdx}
                      side={side}
                    />
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
