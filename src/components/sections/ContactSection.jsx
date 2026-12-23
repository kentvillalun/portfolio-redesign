"use client";

import { useState } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { SectionHeader } from "../ui/SectionHeader";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";

const EMAIL = "villalunkent03@gmail.com";

const actionClass =
  "text-[13px] md:text-muted text-text hover:text-text transition-colors items-center ease-gentle duration-200 flex flex-row gap-1 hover:cursor-pointer";

const rows = [
  {
    label: "Looking for",
    value: "Freelance and part-time dev opportunities.",
  },
  { label: "Email", value: EMAIL, copy: true },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kentvillalun",
    href: "https://www.linkedin.com/in/kentvillalun/",
    actionLabel: "Open",
  },
  {
    label: "GitHub",
    value: "github.com/kentvillalun",
    href: "https://github.com/kentvillalun",
    actionLabel: "Open",
  },
  {
    label: "Resume",
    value: "Resume (PDF)",
    href: "/resume.pdf",
    actionLabel: "Download",
    download: true,
  },
];

export const ContactSection = ({ id }) => {
  const [copied, setCopied] = useState(false);
  const { playHover, playPress } = useSound();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="flex flex-col md:pt-20 pt-25" id={id}>
      <SectionHeader
        isAction={false}
        sectionName={"Contact"}
        subtitle={"Have a role or a project in mind? Let's talk."}
      />
      <div className="flex flex-col pt-2">
        {rows.map((row) => (
          <div
            className="flex items-center gap-4 py-3.5 border-b border-line-soft w-full"
            key={row.label}
          >
            <span className="w-25 md:w-40 shrink-0 font-mono text-[11px] uppercase text-muted">
              {row.label}
            </span>
            <p className="min-w-0 flex-1 wrap-break-word text-[15px] text-text">
              {row.value}
            </p>
            {row.copy && (
              <button
                type="button"
                className={actionClass}
                onClick={handleCopy}
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
              >
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            )}
            {row.href && (
              <a
                className={actionClass}
                href={row.href}
                target="_blank"
                download={row.download}
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
              >
                {row.actionLabel} <ArrowRightIcon />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
