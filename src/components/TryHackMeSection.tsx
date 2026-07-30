'use client';

import Image from 'next/image';
import Link from 'next/link';
import { SiTryhackme } from 'react-icons/si';
import { ExternalLink, ShieldAlert, Award, Terminal } from 'lucide-react';
import NeumorphButton from './NeumorphButton';

interface TryHackMeSectionProps {
  username?: string;
}

export default function TryHackMeSection({ username = 'hulo' }: TryHackMeSectionProps) {
  const profileUrl = `https://tryhackme.com/p/${username}`;
  const badgeImageUrl = `https://tryhackme-badges.s3.amazonaws.com/${username}.png`;

  return (
    <div className="sm:px-12 py-2">
      <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SiTryhackme className="w-5 h-5 text-[#212C42] dark:text-[#88CC14]" />
          <h2 className="text-base sm:text-xl opacity-70 font-[family-name:var(--font-instrument-serif)]">
            TryHackMe Profile
          </h2>
        </div>
        <Link
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors inline-flex items-center gap-1"
        >
          <span>@{username}</span>
          <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      <div className="px-4">
        <div className="rounded-xl border border-neutral-200/80 dark:border-neutral-800 bg-white/40 dark:bg-neutral-900/40 backdrop-blur-xs p-4 sm:p-6 transition-colors duration-200 hover:border-neutral-300 dark:hover:border-neutral-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Profile badge image */}
            <div className="relative w-full md:w-auto max-w-[360px] aspect-[360/100] min-h-[90px] rounded-lg overflow-hidden shrink-0 flex items-center justify-center">
              <Image
                src={badgeImageUrl}
                alt={`TryHackMe badge for ${username}`}
                width={360}
                height={90}
                className="w-full h-auto object-contain max-h-[80px]"
                unoptimized
              />
            </div>

            {/* Content summary */}
            <div className="flex-1 flex flex-col gap-3 text-left w-full">
              <div className="flex items-center gap-2 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                <ShieldAlert className="w-4 h-4 text-[#88CC14]" />
                <span>Cybersecurity Practice</span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Active practitioner on TryHackMe solving hands-on rooms, web penetration testing labs, privilege escalation challenges, and CTFs.
              </p>

              <div className="flex flex-wrap gap-1.5 mt-1">
                {['Penetration Testing', 'Web Security', 'Privilege Escalation', 'CTF', 'Network Defense'].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] sm:text-xs px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800/80 text-neutral-700 dark:text-neutral-300 font-medium border border-neutral-200/60 dark:border-neutral-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-neutral-200/60 dark:border-neutral-800/60 flex justify-center sm:justify-end">
            <Link href={profileUrl} target="_blank" rel="noopener noreferrer">
              <NeumorphButton className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                <SiTryhackme className="w-3.5 h-3.5" />
                <span>TryHackMe Profile</span>
                <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
              </NeumorphButton>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
