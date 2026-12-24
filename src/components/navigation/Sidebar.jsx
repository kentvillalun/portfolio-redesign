"use client";

import {
  ArrowClockwiseIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  SpeakerSimpleXIcon,
  SpeakerSimpleHighIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useThemeCycle } from "@/hooks/useThemeCycle";
import { homeItems, pageItems } from "@/lib/navItems";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import { usePathname } from "next/navigation";

const about = { name: "Kent Villalun", role: "Full-Stack Developer" };

const contactLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kentvillalun/" },
  { label: "GitHub", href: "https://github.com/kentvillalun" },
  { label: "Email", href: "mailto:villalunkent03@gmail.com" },
];

export const Sidebar = () => {
  const { current, handleToggleTheme } = useThemeCycle({
    start: "bottom-left",
  });

  const { playHover, playPress, toggleSound, sound } = useSound();
  const SoundIcon = sound ? SpeakerSimpleHighIcon : SpeakerSimpleXIcon;

  const pathname = usePathname();
  return (
    <div
      data-intro-chrome
      className="flex h-full w-60 flex-col justify-between gap-8 overflow-y-auto border-r border-line bg-bg px-5 py-6"
    >
      <div>
        <Link
          className="text-[15px] font-semibold text-text hover:text-muted transition-colors ease-gentle duration-200"
          href={"/#home"}
          onPointerDown={playPress}
          onPointerEnter={playHover}
          ref={hapticTrigger}
        >
          {about.name}
        </Link>
        <p className="text-[12px] text-muted">{about.role}</p>

        <nav aria-label="Main" className="mt-8 flex flex-col gap-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            Sections
          </p>

          {homeItems.map((item) => {
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] text-muted transition-colors duration-200 ease-gentle hover:text-text"
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
              >
                <item.icon size={16} />
                {item.label}
              </Link>
            );
          })}

          <div className="mt-2.5 flex flex-col">
            {pageItems.map((item) => {
              const isActive =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-[14px] transition-colors duration-200 ease-gentle hover:text-text ${isActive ? "font-medium text-text" : "text-muted"}`}
                  onPointerEnter={playHover}
                  onPointerDown={playPress}
                  ref={hapticTrigger}
                >
                  {item.label}
                  {/* <ArrowRightIcon size={14} /> */}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      <div className="flex flex-col gap-3.5">
        <a
          href="/resume.pdf"
          target="_blank"
          download
          className="btn-resume transform hover:-translate-y-0.5 transition-all ease-gentle duration-200"
          onPointerEnter={playHover}
          onPointerDown={playPress}
        >
          Resume
        </a>

        <div className="flex justify-between text-[12px] font-medium">
          {contactLinks.map((link, _) => (
            <div key={link.label} className="contents">
              <a
                href={link.href}
                className="text-muted hover:text-text transition-all ease-gentle duration-200 flex flex-row gap-1 items-center"
                target="_blank"
                onPointerEnter={playHover}
                onPointerDown={playPress}
              >
                {link.label}
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          ))}
        </div>

        <div className="flex flex-row gap-2">
          <button
            type="button"
            className="flex w-full items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-[13px] hover:bg-surface/50 hover:cursor-pointer transition-colors ease-gentle duration-200 group"
            onClick={handleToggleTheme}
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
          >
            <current.icon size={16} />
            {/* <span className="text-muted">Theme</span> */}
            <span className="font-medium">{current.label}</span>
            <ArrowClockwiseIcon
              size={14}
              className="ml-auto text-muted group-hover:text-text transition-colors ease-gentle duration-200"
            />
          </button>
          <button
            className="rounded-lg border border-line px-2.5 hover:cursor-pointer hover:bg-surface/50 transition-colors ease-gentle duration-200 text-muted hover:text-text"
            onClick={toggleSound}
            aria-label="Toggle theme"
            onPointerEnter={playHover}
            ref={hapticTrigger}
          >
            <SoundIcon size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
