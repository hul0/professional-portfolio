'use client';

import Image from "next/image";
import { FaGithub, FaLinkedin, FaPaperclip, FaXTwitter, FaDev } from "react-icons/fa6";
import { SiTryhackme, SiLeetcode } from "react-icons/si";
import { IoMdMail } from "react-icons/io";
import NeumorphButton from "./NeumorphButton";
import { Tooltip } from "./ui/tooltip-card";
import { siteConfig, socialLinksConfig, profileConfig, SocialLinksConfig } from "@/config";

interface ReachoutProps {
  title?: string;
  subtitle?: string;
  socialLinks?: SocialLinksConfig;
}

export default function Reachout({
  title = "Let's connect",
  subtitle = "Find me on these platforms",
  socialLinks = socialLinksConfig
}: ReachoutProps) {
  const authorName = siteConfig.author.name;
  const authorHandle = `@${siteConfig.author.handle}`;

  return (
    <div className="sm:px-12 px-4 pb-24 sm:pb-28">
      <div className="text-center sm:text-left w-full">
        <div className="mb-4 sm:mb-6">
          <h2 className="font-[family-name:var(--font-instrument-serif)] text-lg sm:text-xl font-medium mb-2 opacity-70 mt-4 sm:mt-6">
            {title}
          </h2>
          <p className="opacity-20 text-md sm:text-lg mb-3 sm:mb-4">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4">
          {socialLinks.github && (
            <a
              className="touch-manipulation active:opacity-75"
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                WebkitTapHighlightColor: "transparent",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
              }}
            >
              <Tooltip
                content={
                  <div className="w-[300px] sm:w-[340px]">
                    <div className="rounded-2xl border border-neutral-200 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900">
                      <div className="flex items-center gap-3">
                        <Image
                          src={profileConfig.profileImage}
                          alt={authorName}
                          width={56}
                          height={56}
                          className="h-14 w-14 rounded-full object-cover"
                        />
                        <div>
                          <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                            {authorName}
                          </p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            {authorHandle}
                          </p>
                        </div>
                      </div>
                      <p className="mt-3 text-xs text-neutral-700 dark:text-neutral-300">
                        Build what you wish existed
                      </p>
                    </div>
                  </div>
                }
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaGithub className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    GitHub
                  </span>
                </NeumorphButton>
              </Tooltip>
            </a>
          )}

          {socialLinks.tryhackme && (
            <a
              className="touch-manipulation active:opacity-75"
              href={socialLinks.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                WebkitTapHighlightColor: "transparent",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
              }}
            >
              <Tooltip content="TryHackMe Profile (hulo)" padded>
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <SiTryhackme className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    TryHackMe
                  </span>
                </NeumorphButton>
              </Tooltip>
            </a>
          )}

          {socialLinks.leetcode && (
            <a
              className="touch-manipulation active:opacity-75"
              href={socialLinks.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                WebkitTapHighlightColor: "transparent",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
              }}
            >
              <Tooltip content="LeetCode Profile (hul0)" padded>
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <SiLeetcode className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    LeetCode
                  </span>
                </NeumorphButton>
              </Tooltip>
            </a>
          )}

          {socialLinks.devto && (
            <a
              className="touch-manipulation active:opacity-75"
              href={socialLinks.devto}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                WebkitTapHighlightColor: "transparent",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
              }}
            >
              <Tooltip content="Dev.to Articles (@hul0)" padded>
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaDev className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    Dev.to
                  </span>
                </NeumorphButton>
              </Tooltip>
            </a>
          )}

          {socialLinks.twitter && (
            <a
              className="touch-manipulation active:opacity-75"
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                WebkitTapHighlightColor: "transparent",
                WebkitTouchCallout: "none",
                WebkitUserSelect: "none",
                userSelect: "none",
              }}
            >
              <Tooltip
                content={
                  <Image
                    width={1206}
                    height={1220}
                    src="/twt.png"
                    alt="Twitter"
                    className="rounded-sm max-w-full h-auto"
                    unoptimized
                  />
                }
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaXTwitter className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    Twitter
                  </span>
                </NeumorphButton>
              </Tooltip>
            </a>
          )}

          {socialLinks.linkedin && (
            <Tooltip
              content={
                <Image
                  width={1596}
                  height={1108}
                  src="/linkedin.webp"
                  alt="LinkedIn"
                  className="rounded-sm max-w-full h-auto"
                  unoptimized
                />
              }
            >
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaLinkedin className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    LinkedIn
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}

          {socialLinks.mail && (
            <Tooltip content={socialLinks.mail.replace('mailto:', '')} padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.mail}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <IoMdMail className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    Mail
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}

          {socialLinks.resume && (
            <Tooltip content="View my resume" padded>
              <a
                className="touch-manipulation active:opacity-75"
                href={socialLinks.resume}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  WebkitTapHighlightColor: "transparent",
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                  userSelect: "none",
                }}
              >
                <NeumorphButton className="flex items-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-3 sm:py-2">
                  <FaPaperclip className="text-[20px] sm:text-[18px] text-neutral-800 dark:text-white/80 shrink-0" />
                  <span className="hidden sm:inline text-sm font-medium text-neutral-800 dark:text-white/80">
                    Resume
                  </span>
                </NeumorphButton>
              </a>
            </Tooltip>
          )}
        </div>

        {/* Footer Section */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col items-center space-y-2 sm:flex-row sm:justify-between sm:items-center sm:space-y-0 text-center sm:text-left">
            <div className="text-sm sm:text-md dark:text-white/40 text-black/40">
              © {new Date().getFullYear()} {authorName}.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
