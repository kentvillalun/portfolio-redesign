"use client"

import {
  PencilSimpleLineIcon,
  SquaresFourIcon,
  StackIcon,
  TrophyIcon,
  ImageIcon,
  BriefcaseIcon,
  GithubLogoIcon,
  EnvelopeSimpleIcon,
  MonitorIcon,
  SunIcon,
  MoonIcon,
  ArrowClockwiseIcon,
} from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useThemeToggle } from "../ui/skiper-ui/skiper26";


const about = { name: "Kent Villalun", role: "Full-Stack Developer" };

const homeItems = [
  { icon: PencilSimpleLineIcon, label: "Writings", href: "/#writings" },
  { icon: SquaresFourIcon, label: "Projects", href: "/#projects" },
  { icon: StackIcon, label: "Stack", href: "/#stack" },
  { icon: TrophyIcon, label: "Achievements", href: "/#achievements" },
  { icon: ImageIcon, label: "Gallery", href: "/#gallery" },
  { icon: BriefcaseIcon, label: "Experience", href: "/#experience" },
  { icon: GithubLogoIcon, label: "GitHub", href: "/#github" },
  { icon: EnvelopeSimpleIcon, label: "Contact", href: "/#contact" },
];


const contactLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kentvillalun/" },
  { label: "GitHub", href: "https://github.com/kentvillalun" },
  { label: "Email", href: "mailto:villalunkent03@gmail.com" },
];


const themes = {
  system: { label: "System", icon: MonitorIcon },
  light: { label: "Light", icon: SunIcon },
  dark: { label: "Dark", icon: MoonIcon },
};

export const Sidebar = () => {
  const { theme } = useTheme()
  const { setCrazyLightTheme, setCrazyDarkTheme, setCrazySystemTheme} = useThemeToggle({ variant: "circle", start: "bottom-left" })


  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const current = themes[mounted ? theme : "system"] ?? themes.system

  const handleToggleTheme = () => {
    if (theme === "system") return setCrazyLightTheme()
    if (theme === "light") return setCrazyDarkTheme()
    if (theme === "dark") return setCrazySystemTheme()

  }

  console.log(theme)
  return (
    <div className="flex h-full w-60 flex-col justify-between gap-8 overflow-y-auto border-r border-line bg-bg px-5 py-6">
      <div>
        <p className="text-[15px] font-semibold">{about.name}</p>
        <p className="text-[12px] text-muted">{about.role}</p>

        <nav aria-label="Main" className="mt-8 flex flex-col gap-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
            Portfolio
          </p>

          {homeItems.map((item) => (
            <Link key={item.label} href={item.href} className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] text-muted transition-colors duration-150 ease-out hover:text-text" >
              <item.icon size={16} />
              {item.label}
            </Link>
          ))}

          <Link href="/about" className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] text-muted transition-colors duration-150 ease-out hover:text-text mt-2.5`}>
            About me
          </Link>
        </nav>
      </div>

      <div className="flex flex-col gap-3.5">
        <a href="/resume.pdf" target="_blank" download className="btn-resume transform hover:-translate-y-0.5 transition-all ease-in-out duration-200">
          Resume
        </a>

        <div className="flex justify-between text-[12px] font-medium">
          {contactLinks.map((link, index) => (
            <div key={link.label} className="contents">
              {index > 0 && (
                <span aria-hidden="true" className="text-muted">
                  ·
                </span>
              )}
              <a
                href={link.href}
                className="underline-offset-[3px] hover:underline transition-all ease-in-out duration-150"
                target="_blank"
              >
                {link.label}
              </a>
            </div>
          ))}
        </div>

        
        <button
          type="button"
          className="mt-2 flex w-full items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-[13px] hover:bg-surface"
          onClick={handleToggleTheme}
        >
          <current.icon size={16} />
          <span className="text-muted">Theme</span>
          <span className="font-medium">{current.label}</span>
          <ArrowClockwiseIcon size={14} className="ml-auto text-muted" />
        </button>

      
      </div>
    </div>
  );
};
