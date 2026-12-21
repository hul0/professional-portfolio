'use client';

import { motion } from 'framer-motion';
import { JourneyViewMode, JourneyYear } from '@/config';

interface PathModeSwitcherProps {
  activeMode: JourneyViewMode;
  onModeChange: (mode: JourneyViewMode) => void;
  years: JourneyYear[];
  activeYear: JourneyYear;
  onSelectYear: (year: JourneyYear) => void;
}

const MODE_OPTIONS: { id: JourneyViewMode; label: string }[] = [
  { id: 'combined', label: 'All' },
  { id: 'cybersecurity', label: 'Cybersecurity' },
  { id: 'computer-science', label: 'Computer Science' },
];

export default function PathModeSwitcher({
  activeMode,
  onModeChange,
  years,
  activeYear,
  onSelectYear,
}: PathModeSwitcherProps) {
  return (
    <div className="sticky top-0 z-30 -mx-4 px-4 py-3 bg-background/85 backdrop-blur-md border-b border-border/50">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Minimalist Track Tabs */}
        <div
          role="tablist"
          aria-label="Journey path filter"
          className="flex items-center gap-4 sm:gap-5"
        >
          {MODE_OPTIONS.map((option) => {
            const isActive = activeMode === option.id;
            const isCyber = option.id === 'cybersecurity';
            const isCs = option.id === 'computer-science';

            return (
              <button
                key={option.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onModeChange(option.id)}
                className={`relative pb-1 text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? isCyber
                      ? 'text-red-600 dark:text-red-400 font-medium'
                      : isCs
                        ? 'text-blue-600 dark:text-blue-400 font-medium'
                        : 'text-neutral-950 dark:text-white font-medium'
                    : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                <span>{option.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="journey-tab-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className={`absolute left-0 right-0 -bottom-px h-[2px] rounded-full ${
                      isCyber
                        ? 'bg-red-600 dark:bg-red-500'
                        : isCs
                          ? 'bg-blue-600 dark:bg-blue-400'
                          : 'bg-neutral-900 dark:bg-white'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean Year Anchors */}
        <nav aria-label="Jump to year" className="flex items-center gap-2.5 sm:gap-3">
          {years.map((year) => {
            const isCurrent = activeYear === year;
            return (
              <button
                key={year}
                type="button"
                onClick={() => onSelectYear(year)}
                className={`text-[11px] sm:text-xs font-mono transition-colors cursor-pointer ${
                  isCurrent
                    ? activeMode === 'cybersecurity'
                      ? 'text-red-600 dark:text-red-400 font-semibold'
                      : activeMode === 'computer-science'
                        ? 'text-blue-600 dark:text-blue-400 font-semibold'
                        : 'text-neutral-950 dark:text-white font-semibold'
                    : 'text-neutral-400 dark:text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                {year}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
