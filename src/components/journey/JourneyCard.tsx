'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { JourneyMilestone } from '@/config';

interface JourneyCardProps {
  milestone: JourneyMilestone;
  index: number;
  side: 'left' | 'right';
}

export default function JourneyCard({
  milestone,
  index,
  side,
}: JourneyCardProps) {
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isCyber = milestone.path === 'cybersecurity';
  const isRightAnchor = side === 'right';

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  });

  // Differential parallax depth on the content block while the curve anchor stays exact
  const yParallax = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : isCyber ? [22, -22] : [10, -10]
  );

  // Compute deterministic snaky horizontal offset for the node dot on sm+ viewports:
  // Cybersecurity snakes deeper across the column; CS weaves along a gentler complementary curve.
  const desktopDotLeft = isCyber
    ? index % 2 === 0
      ? 'sm:left-[14%]'
      : 'sm:left-[84%]'
    : index % 2 === 0
      ? 'sm:left-[26%]'
      : 'sm:left-[72%]';

  // Mobile (<640px): gentle left-rail wave so copy keeps generous readable width
  const mobileDotLeft = isCyber
    ? index % 2 === 0
      ? 'left-[14px]'
      : 'left-[30px]'
    : index % 2 === 0
      ? 'left-[22px]'
      : 'left-[10px]';

  // Position text on the wider side of the dot with clean breathing room on sm+ screens
  const desktopContentPlacement = isRightAnchor
    ? isCyber
      ? 'sm:pr-[22%] sm:pl-0 sm:text-right'
      : 'sm:pr-[33%] sm:pl-0 sm:text-right'
    : isCyber
      ? 'sm:pl-[20%] sm:pr-0'
      : 'sm:pl-[32%] sm:pr-0';

  const alignRightDesktop = isRightAnchor;

  return (
    <div
      ref={rowRef}
      className="relative py-5 sm:py-7"
    >
      {/* Fixed Flow Node Anchor pinned directly onto the snaky SVG strand */}
      <span
        data-journey-node={milestone.path}
        aria-hidden="true"
        className={`absolute top-8 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center rounded-full bg-background ${mobileDotLeft} ${desktopDotLeft} ${
          isCyber ? 'w-4 h-4' : 'w-2.5 h-2.5'
        }`}
      >
        {isCyber ? (
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 dark:bg-[#88CC14] shadow-[0_0_10px_rgba(16,185,129,0.45)] dark:shadow-[0_0_12px_rgba(136,204,20,0.5)]" />
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500" />
        )}
      </span>

      {/* Borderless, Tint-Free Parallax Content Block */}
      <motion.article
        style={{ y: yParallax }}
        className={`relative z-10 pl-12 ${desktopContentPlacement} will-change-transform`}
      >
        {/* Meta Row */}
        <div
          className={`flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] font-mono ${
            alignRightDesktop ? 'sm:justify-end' : 'justify-start'
          }`}
        >
          <span
            className={
              isCyber
                ? 'text-emerald-700 dark:text-[#88CC14] font-medium uppercase tracking-wider'
                : 'text-neutral-500 dark:text-neutral-400 uppercase tracking-wider'
            }
          >
            {isCyber ? 'Cybersecurity' : 'Computer Science'}
          </span>
          <span className="text-neutral-300 dark:text-neutral-700">/</span>
          <span className="text-neutral-500 dark:text-neutral-400">
            {milestone.period}
          </span>
        </div>

        {/* Title */}
        <h3
          className={`mt-1 font-medium tracking-tight leading-snug ${
            isCyber
              ? 'text-lg sm:text-xl text-neutral-950 dark:text-white'
              : 'text-base sm:text-lg text-neutral-800 dark:text-neutral-200'
          }`}
        >
          {milestone.title}
        </h3>

        {/* Single-line Recruiter Impact */}
        <p className="mt-1.5 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-md inline-block">
          {milestone.impact}
        </p>

        {/* Inline Skills (plain text, zero bordered pill clutter) */}
        <p className="mt-2 text-[11px] font-mono text-neutral-400 dark:text-neutral-500">
          {milestone.skills.join(' · ')}
        </p>

        {/* Subtle Journal & Proof Actions */}
        <div
          className={`mt-3 flex flex-wrap items-center gap-4 ${
            alignRightDesktop ? 'sm:justify-end' : 'justify-start'
          }`}
        >
          <button
            type="button"
            onClick={() => setIsJournalOpen((prev) => !prev)}
            aria-expanded={isJournalOpen}
            className={`inline-flex items-center gap-1 text-xs transition-colors cursor-pointer ${
              isCyber
                ? 'text-emerald-700 dark:text-[#88CC14] hover:text-emerald-900 dark:hover:text-[#b7eb57]'
                : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
            }`}
          >
            <span>{isJournalOpen ? 'Close journal' : 'Read journal'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isJournalOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {milestone.href && milestone.hrefLabel && (
            <Link
              href={milestone.href}
              target={milestone.href.startsWith('http') ? '_blank' : undefined}
              rel={milestone.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1 text-xs text-neutral-400 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              <span>{milestone.hrefLabel}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          )}
        </div>

        {/* Expandable 2022-2026 Journal Note */}
        <AnimatePresence initial={false}>
          {isJournalOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div
                className={`mt-3 space-y-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-md ${
                  alignRightDesktop
                    ? 'sm:ml-auto sm:border-r sm:pr-3.5 sm:border-l-0 sm:pl-0 border-l pl-3.5 border-neutral-200 dark:border-neutral-800'
                    : 'border-l pl-3.5 border-neutral-200 dark:border-neutral-800'
                }`}
              >
                {milestone.journal.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </div>
  );
}
