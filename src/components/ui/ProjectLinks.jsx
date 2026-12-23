"use client";

import { useSound } from "@/hooks/useSound";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import { hapticTrigger } from "ios-haptics";

export const ProjectsLinks = ({ links }) => {
  const { playHover, playPress } = useSound();

  return (
    <div className="flex flex-col gap-2 pb-7 border-b border-line w-full">
      <p className="text-[14px]">Want to see it for yourself?</p>
      <div className="flex items-center gap-5">
        {links.map((l) => (
          <Link
            href={l.href}
            key={l.name}
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
            target="_blank"
            className="md:text-muted hover:text-text transition-colors duration-200 ease-gentle focus-visible:text-text font-medium text-[14px] flex items-center gap-1"
          >
            {l.name} <ArrowUpRightIcon />
          </Link>
        ))}
      </div>
    </div>
  );
};
