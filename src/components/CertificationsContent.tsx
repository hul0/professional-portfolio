'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Award, ExternalLink, ChevronDown } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { certificationsConfig, CertificationItem } from '@/config';

interface CertificationsContentProps {
  items?: CertificationItem[];
}

export default function CertificationsContent({
  items = certificationsConfig
}: CertificationsContentProps) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  if (!items || items.length === 0) {
    return null;
  }

  const toggleExpanded = (key: string) => {
    setExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="space-y-4 dark:text-white/70 text-black/70 pb-4">
      {items.map((cert, idx) => {
        const itemKey = `${cert.id}-${idx}`;
        const isExpanded = expanded[itemKey];

        return (
          <div key={itemKey} className="rounded-lg p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-neutral-200/50 dark:bg-neutral-800/50 p-1 flex items-center justify-center shrink-0">
                  {cert.logoUrl ? (
                    <Image 
                      src={cert.logoUrl} 
                      alt={cert.issuer}
                      width={48}
                      height={48}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  ) : (
                    <Award className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-medium dark:text-white text-black text-sm sm:text-lg flex items-center gap-2">
                    {cert.credentialUrl ? (
                      <Link 
                        href={cert.credentialUrl} 
                        target="_blank" 
                        className="hover:text-[#006FEE] transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{cert.title}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-60 shrink-0" />
                      </Link>
                    ) : (
                      cert.title
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm opacity-70">
                    {cert.issuer}
                  </p>
                  {cert.skills && cert.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {cert.skills.map((skill) => (
                        <span 
                          key={skill}
                          className="text-[10px] sm:text-xs px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 pl-[3.25rem] sm:pl-0 shrink-0">
                <p className="text-xs sm:text-sm opacity-50">
                  {cert.issueDate}
                </p>

                {cert.imageUrl && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => toggleExpanded(itemKey)}
                        className="shrink-0 p-1.5 rounded-md hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? 'Hide certificate image' : 'View certificate image'}
                      >
                        <ChevronDown 
                          className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>
                      {isExpanded ? 'Hide certificate image' : 'View certificate image'}
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </div>

            {cert.imageUrl && (
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isExpanded ? 'max-h-[1000px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  {isExpanded && (
                    <div className="relative w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                      <Image
                        src={cert.imageUrl}
                        alt={`${cert.title} certificate`}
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
      })}
    </div>
  );
}
