'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, GraduationCap } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { educationConfig, EducationItem } from '@/config';

interface EducationContentProps {
  items?: EducationItem[];
}

export default function EducationContent({
  items = educationConfig
}: EducationContentProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpanded = (key: string) => {
    setExpanded(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-4 dark:text-white/70 text-black/70 pb-4">
      {items.map((edu, idx) => {
        const itemKey = `${edu.institution}-${idx}`;
        const isExpanded = expanded[itemKey];

        return (
          <div key={itemKey} className="rounded-lg p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center overflow-hidden shrink-0">
                  {(edu.imageUrl || edu.logoUrl) ? (
                    <Image 
                      src={(edu.imageUrl || edu.logoUrl)!} 
                      alt={edu.institution}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                      unoptimized
                    />
                  ) : (
                    <GraduationCap className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium dark:text-white text-black text-sm sm:text-lg">
                    {edu.href ? (
                      <Link 
                        href={edu.href} 
                        target="_blank" 
                        className="hover:text-[#006FEE] transition-colors"
                      >
                        {edu.institution}
                      </Link>
                    ) : (
                      edu.institution
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-70">
                    {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 pl-[3.25rem] sm:pl-0">
                <div className="sm:text-right shrink-0">
                  <p className="text-xs sm:text-sm opacity-50">
                    {edu.duration}
                  </p>
                </div>

                {((edu.achievements && edu.achievements.length > 0) || edu.description) && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => toggleExpanded(itemKey)}
                        className="shrink-0 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? 'Collapse details' : 'Expand details'}
                      >
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {isExpanded ? 'Collapse details' : 'Expand details'}
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>

            {((edu.achievements && edu.achievements.length > 0) || edu.description) && (
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isExpanded ? 'max-h-[1000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  {edu.description && (
                    <p className="text-xs sm:text-sm opacity-80 mb-3 leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <ul className="space-y-2.5 text-xs sm:text-sm opacity-80">
                      {edu.achievements.map((achievement, aIdx) => (
                        <li key={aIdx} className="flex gap-2.5">
                          <span className="text-[#006FEE] shrink-0 mt-1.5">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
