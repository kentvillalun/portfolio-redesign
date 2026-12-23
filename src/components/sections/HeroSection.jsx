"use client";

import Image from "next/image";
import PixelTransition from "../PixelTransition";
import {
  LinkedinLogoIcon,
  GithubLogoIcon,
  EnvelopeSimpleIcon,
  FileTextIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react/ssr";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import Link from "next/link"

const links = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kentvillalun/",
    icon: LinkedinLogoIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/kentvillalun",
    icon: GithubLogoIcon,
  },
  {
    label: "Email",
    href: "mailto:villalunkent03@gmail.com",
    icon: EnvelopeSimpleIcon,
  },
  { label: "Resume", href: "/resume.pdf", icon: FileTextIcon },
];

export const HeroSection = ({ id }) => {
  const { playHover, playPress } = useSound();
  return (
    <section className="flex flex-col pt-32 md:pt-20 gap-7" id={id}>
      <div className="flex flex-col gap-5 md:gap-10 md:flex-row md:items-center">
        <div
          data-intro
          className="max-w-50 max-h-50 hover:cursor-pointer"
          onPointerEnter={playHover}
          onPointerDown={playPress}
        >
          <PixelTransition
            firstContent={
              <Image
                src={"/hero-halftone.webp"}
                alt="Kent halftone image"
                fill
                className="object-cover"
                loading="eager"
              />
            }
            secondContent={
              <Image
                src={"/hero-grayscale.webp"}
                alt="Kent halftone image"
                fill
                className="object-cover"
                loading="eager"
              />
            }
            gridSize={55}
            pattern="random"
            pixelColor="var(--bg)"
          />
        </div>
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-medium">Kent Villalun</h2>
          <p className="text-muted text-[15px]">
            I'm a full-stack developer building web apps with React, Next.js and
            Node. I plan before I code, keep it readable, and won't ship
            anything I can't explain.
          </p>
          <div className="flex flex-row gap-2">
            {links.map((link) => {
              const isResume = link.label === "Resume";
              return (
                <a
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  className={`flex h-8 items-center justify-center gap-1.5 rounded-lg border border-line transition-colors ease-gentle duration-200 hover:bg-surface/50 ${isResume ? "px-2.5" : "w-8"}`}
                  target="_blank"
                  download={isResume}
                  onPointerEnter={playHover}
                  onPointerDown={playPress}
                  ref={hapticTrigger}
                >
                  <link.icon size={16} />
                  {isResume && (
                    <span className="text-[13px] font-medium">
                      {link.label}
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </div>
      </div>
      {/* Latest work */}
      <Link
        data-intro
        className="relative overflow-hidden grid grid-cols-3 w-full bg-linear-to-b from-[#14532D] to-[#092517] rounded-lg border border-white/10 group hover:-translate-y-1 transform transition-all ease-gentle duration-200 active:scale-95 hover:cursor-pointer h-auto"
        onPointerEnter={playHover}
        onPointerDown={playPress}
        ref={hapticTrigger}
        href={"/projects/ecoaid"}
      >
        <div className="py-3 px-4 flex flex-col gap-1 w-full md:col-span-2 col-span-3">
          <div className="flex items-center justify-between">
            <p className="uppercase font-mono text-[12px] text-[#A8C4B3]">
              Latest Work
            </p>
            <div className="flex items-center gap-1">
              <p className="font-medium text-[13px] text-[#f4f4f5]">
                Take a look
              </p>
              <ArrowRightIcon className="text-[#f4f4f5]" size={14} />
            </div>
          </div>
          <p className="font-semibold text-[18px] text-[#f4f4f5]">Ecoaid</p>
          <p className="text-[#A8C4B3] text-[13px]">
            Makes recycling worth it for residents and easy to run for
            barangays.
          </p>
        </div>
        <div className="absolute right-4.75 top-3 w-45.5 aspect-9/16 transform group-hover:scale-105 group-hover:top-3 transition-all ease-gentle duration-200 hidden md:flex">
          <Image
            src={"/ecoaid-hero.webp"}
            fill
            className="object-contain"
            alt="Ecoaid capture page"
            loading="eager"
          />
        </div>
      </Link>
    </section>
  );
};
