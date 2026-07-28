'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Trophy, ExternalLink, ChevronDown } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { AchievementItem } from '@/config';

interface AchievementCardProps {
  achievement: AchievementItem;
}

export function AchievementCard({ achievement }: AchievementCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const logoSrc = achievement.logoUrl;
  const imageSrc = achievement.imageUrl;

  return (
    <div className="rounded-lg p-4 sm:p-5 border border-neutral-200/80 dark:border-neutral-800 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-xs transition-colors duration-200 hover:border-neutral-300 dark:hover:border-neutral-700">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
        <div className="flex items-start gap-3 sm:gap-4 flex-1 min-w-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-neutral-200/50 dark:bg-neutral-800/50 p-1 flex items-center justify-center shrink-0">
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt={achievement.organization || achievement.title}
                width={44}
                height={44}
                className="w-full h-full object-contain"
                unoptimized
              />
            ) : (
              <Trophy className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm sm:text-base leading-snug">
              {achievement.link ? (
                <Link
                  href={achievement.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#006FEE] transition-colors inline-flex items-center gap-1.5"
                >
                  <span>{achievement.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                </Link>
              ) : (
                achievement.title
              )}
            </h3>

            {achievement.organization && (
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                {achievement.organization}
              </p>
            )}

            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-2.5 leading-relaxed">
              {achievement.description}
            </p>

            {achievement.tags && achievement.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {achievement.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] sm:text-xs px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 pl-[3.25rem] sm:pl-0 shrink-0 sm:self-start">
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            {achievement.date}
          </span>

          {imageSrc && (
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="shrink-0 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  aria-expanded={isExpanded}
                  aria-label={isExpanded ? 'Hide achievement image' : 'View achievement image'}
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                  />
                </button>
              </TooltipTrigger>
              <TooltipContent>
                {isExpanded ? 'Hide achievement image' : 'View achievement image'}
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      {imageSrc && (
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
            {isExpanded && (
              <div className="relative w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                <Image
                  src={imageSrc}
                  alt={`${achievement.title} preview`}
                  width={800}
                  height={600}
                  className="w-full h-auto object-contain max-h-[600px] rounded-lg"
                  unoptimized
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
