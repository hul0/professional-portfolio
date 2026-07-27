'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Award, ExternalLink } from 'lucide-react';
import { certificationsConfig, CertificationItem } from '@/config';

interface CertificationsContentProps {
  items?: CertificationItem[];
}

export default function CertificationsContent({
  items = certificationsConfig
}: CertificationsContentProps) {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4 dark:text-white/70 text-black/70 pb-4">
      {items.map((cert) => (
        <div key={cert.id} className="rounded-lg p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center overflow-hidden shrink-0">
                {(cert.imageUrl || cert.logoUrl) ? (
                  <Image 
                    src={(cert.imageUrl || cert.logoUrl)!} 
                    alt={cert.issuer}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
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
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
