'use client';

import Link from 'next/link';
import DiagonalPattern from './DiagonalPattern';
import BannerSection from './BannerSection';
import ProfileHeader from './ProfileHeader';
import ContentSection from './ContentSection';
import ContentParagraph from './ContentParagraph';
import SectionBorder from './SectionBorder';
import ExperienceContent from './ExperienceContent';
import EducationContent from './EducationContent';
import CertificationsContent from './CertificationsContent';
import TryHackMeSection from './TryHackMeSection';
import { AchievementCard } from './AchievementCard';
import Reachout from './Reachout';
import CallToAction from './CallToAction';
import ContributionsDisplay from './ContributionsDisplay';
import TechStackMarquee from './TechStackMarquee';
import { Reveal } from './Reveal';
import { projectsConfig, blogsConfig, achievementsConfig, siteConfig } from '@/config';
import { MasonryProjectCard } from './MasonryProjectCard';
import { BlogCard } from './BlogCard';
import NeumorphButton from './NeumorphButton';
import SpotifyPlayer from './SpotifyPlayer';

import { useState, useEffect } from 'react';
import { BlogPost } from '@/types/blog';

interface HomeContentProps {
  blogs?: BlogPost[];
}

export default function NewHeroSection({ blogs: initialBlogs }: HomeContentProps = {}) {
  const authorHandle = `@${siteConfig.author.handle}`;
  const [blogsList, setBlogsList] = useState<BlogPost[]>(initialBlogs && initialBlogs.length > 0 ? initialBlogs : blogsConfig);

  useEffect(() => {
    if (!initialBlogs || initialBlogs.length === 0) {
      fetch('/api/blogs')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data.length > 0) {
            setBlogsList(data);
          }
        })
        .catch(() => { });
    }
  }, [initialBlogs]);

  return (
    <div className="min-h-screen transition-colors duration-300 relative" style={{ fontFamily: 'var(--font-hk-grotesk)' }}>
      <div className="relative mx-auto max-w-4xl">
        {/* Diagonal Patterns */}
        <DiagonalPattern side="left" />
        <DiagonalPattern side="right" />

        {/* Main Content */}
        <div className="mx-auto sm:w-[calc(100%-120px)] w-full max-w-4xl sm:px-0">
          {/* Banner Section */}
          <Reveal delay={0.1}>
            <BannerSection />
          </Reveal>

          {/* Profile Header */}
          <Reveal delay={0.2}>
            <ProfileHeader />
          </Reveal>

          {/* Content Prose */}
          <div className="prose dark:prose-invert max-w-none">
            <div className="text-base">
              {/* Current Role Section */}
              <Reveal delay={0.1}>
                <ContentSection
                  subtitle="Cybersecurity Enthusiast • Full Stack Developer"
                  title=''
                  className="mt-6"
                >
                  <div></div>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              {/* About Section */}
              <Reveal delay={0.1}>
                <ContentSection className="pb-6 sm:pb-8 pt-4 sm:pt-6 px-2 sm:px-0">
                  <ContentParagraph className="mb-2 text-base sm:text-lg">
                    I&apos;m a Computer Science undergraduate student interested in software engineering, cybersecurity, and open-source development.
                  </ContentParagraph>
                  <ContentParagraph className="mb-2 text-base sm:text-lg">
                    I enjoy building practical software, exploring new technologies, and learning by working on real-world problems.
                  </ContentParagraph>

                  <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-3">
                    <Link href="/journey">
                      <NeumorphButton className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/90 hover:text-neutral-950 dark:hover:text-white">
                        <span>Explore My 2022–2026 Journey</span>
                        <span>→</span>
                      </NeumorphButton>
                    </Link>
                  </div>

                  <div className="mt-5 -mb-3 sm:mt-6 sm:px-0">
                    <SpotifyPlayer />
                  </div>
                </ContentSection>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-6" />
              </Reveal>

              {/* Experience Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="text-base sm:text-xl mb-3 opacity-70 mt-4 sm:mt-6 px-4 font-[family-name:var(--font-instrument-serif)]">Professional Experience</h2>
                  <div className="px-4">
                    <ExperienceContent />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-4" />
              </Reveal>

              {/* Education Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="text-base sm:text-xl mb-3 opacity-70 mt-4 sm:mt-6 px-4 font-[family-name:var(--font-instrument-serif)]">Education</h2>
                  <div className="px-4">
                    <EducationContent />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-4" />
              </Reveal>

              {/* Certifications Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <h2 className="text-base sm:text-xl mb-3 opacity-70 mt-4 sm:mt-6 px-4 font-[family-name:var(--font-instrument-serif)]">Certifications</h2>
                  <div className="px-4">
                    <CertificationsContent />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-4" />
              </Reveal>

              {/* TryHackMe Section */}
              <Reveal delay={0.1}>
                <TryHackMeSection username="hulo" />
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-4" />
              </Reveal>

              {/* Achievements Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6">
                    <h2 className="text-base sm:text-xl opacity-70 font-[family-name:var(--font-instrument-serif)]">Achievements</h2>
                  </div>
                  <div className="px-4 space-y-3">
                    {achievementsConfig.slice(0, 2).map((achievement) => (
                      <AchievementCard key={achievement.id} achievement={achievement} />
                    ))}
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <Link href="/achievements">
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View All</span>
                        <span>→</span>
                      </NeumorphButton>
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-4" />
              </Reveal>

              {/* Proof of Work */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6">
                    <h2 className="text-base sm:text-xl opacity-70 font-[family-name:var(--font-instrument-serif)]">Proof of Work</h2>
                  </div>
                  <div className="px-4">
                    <div className="grid grid-cols-1 gap-4 sm:gap-3 sm:grid-cols-2 group">
                      {projectsConfig.slice(0, 6).map((project) => (
                        <MasonryProjectCard key={project.id} project={project} />
                      ))}
                    </div>
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <Link href="/projects">
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View All</span>
                        <span>→</span>
                      </NeumorphButton>
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* GitHub Contributions */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 px-0 mt-4">
                  <h2 className="text-base font-[family-name:var(--font-instrument-serif)] sm:text-xl opacity-40 leading-relaxed -tracking-[0.01em] mb-4 px-4">
                    GitHub Contributions <span className="opacity-40">●</span> {authorHandle}
                  </h2>
                  <div className="mb-4 sm:mb-6">
                    <ContributionsDisplay
                      username={siteConfig.author.handle}
                      variant="compact"
                      className="w-full"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Tech Stack Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 mt-4 sm:mt-6 mb-4 sm:mb-6">
                  <div className="px-4">
                    <TechStackMarquee className="w-full" />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Thoughts Section */}
              <Reveal delay={0.1}>
                <div className="sm:px-12 py-2">
                  <div className="px-4 mb-4 sm:mb-6 mt-4 sm:mt-6">
                    <h2 className="text-base sm:text-xl opacity-50 font-[family-name:var(--font-instrument-serif)]">Curated Reads</h2>
                  </div>
                  <div className="px-4">
                    <div className="space-y-0">
                      {blogsList.slice(0, 3).map((blog) => (
                        <BlogCard key={blog.id} blog={blog} />
                      ))}
                    </div>
                  </div>
                  <div className="px-4 flex justify-center mt-6 sm:mt-8 mb-4 sm:mb-6">
                    <Link href="/blogs">
                      <NeumorphButton className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm text-neutral-800 dark:text-white/80 hover:text-neutral-900 dark:hover:text-white">
                        <span>View All</span>
                        <span>→</span>
                      </NeumorphButton>
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Call to action */}
              <Reveal delay={0.1}>
                <div className="px-4 sm:px-12">
                  <CallToAction />
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <SectionBorder className="mt-0 pt-0" />
              </Reveal>

              {/* Reachout Section */}
              <Reveal delay={0.1}>
                <div className="mt-4 sm:mt-6">
                  <Reachout />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
