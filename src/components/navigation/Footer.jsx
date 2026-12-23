"use client";

import {
  LinkedinLogoIcon,
  GithubLogoIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  ArrowUpIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { homeItems } from "@/lib/navItems";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";

const navLinks = [...homeItems, { label: "About me", href: "/about" }];

const links = [
  {
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/kentvillalun/",
    icon: LinkedinLogoIcon,
  },
  {
    label: "GitHub profile",
    href: "https://github.com/kentvillalun",
    icon: GithubLogoIcon,
  },
  {
    label: "Send email",
    href: "mailto:villalunkent03@gmail.com",
    icon: EnvelopeSimpleIcon,
  },
  {
    label: "Download resume",
    href: "/resume.pdf",
    icon: FileTextIcon,
    download: true,
  },
];

export const Footer = () => {
  const { playPress, playHover } = useSound();
  return (
    <footer className="mt-20 flex flex-col gap-6 border-t border-line pt-6 pb-10 md:flex-row md:justify-between">
      <div className="flex flex-col gap-3 justify-between">
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-1">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[13px] text-muted hover:text-text transition-colors ease-gentle duration-200"
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="text-[13px] text-muted">
          © {new Date().getFullYear()} Kent Villalun
        </p>
        {/* <p className="text-[13px] text-muted">Theme transition by Skiper UI</p> */}
      </div>

      <div className="flex flex-col gap-3 md:items-end justify-between">
        <div className="flex flex-row gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={link.label}
              title={link.label}
              target="_blank"
              download={link.download}
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-line hover:bg-surface/50 transition-colors ease-gentle duration-200 focus-visible:ring-2 focus-visible:ring-text"
            >
              <link.icon size={16} />
            </a>
          ))}
        </div>
        <button
          type="button"
          className="flex items-center gap-1 text-[13px] text-muted hover:text-text transition-colors ease-gentle duration-200 hover:cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onPointerEnter={playHover}
          onPointerDown={playPress}
          ref={hapticTrigger}
        >
          Back to top
          <ArrowUpIcon size={14} />
        </button>
      </div>
    </footer>
  );
};
