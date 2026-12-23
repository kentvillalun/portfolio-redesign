"use client";

import { useSound } from "@/hooks/useSound";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { hapticTrigger } from "ios-haptics";
import Image from "next/image";
import Link from "next/link";
import { ArrowIndicator } from "./ArrowIndicator";

export const PostNavigation = ({
  rightButtonLabel,
  title,
  rightButtonLink = "",
  nextLink = "",
  description,
  photoUrl
}) => {
  const { playHover, playPress } = useSound();
  return (
    <nav
      aria-label="Post navigation"
      className="flex flex-col md:flex-row items-center justify-between w-full gap-10"
    >
      {nextLink && (
        <Link
          className="group flex flex-col gap-1 w-full group"
          href={nextLink}
          onPointerEnter={playHover}
          onPointerDown={playPress}
          ref={hapticTrigger}
        >
          <div className="flex flex-col md:flex-row md:items-center gap-4.5 w-full">
            <div className="relative w-full h-60 md:h-30 md:max-w-45 border border-line rounded-lg overflow-hidden">
              <Image src={photoUrl} className="object-cover md:grayscale transition-all group-hover:grayscale-0 duration-200 ease-gentle group-hover:scale-105 group-focus-visible:grayscale-0 group-focus-visible:scale-105" alt={title} prerender fill />
            </div>
            <div className="flex flex-col gap-1">
              <div className="font-mono uppercase text-muted text-[11px]">Next</div>
              <div className="font-semibold flex items-center text-[18px]">{title} <ArrowIndicator /></div>
              <p className="text-muted text-[14px]">{description}</p>
            </div>
          </div>
          
        </Link>
      )}
      <Link
        className="ml-auto font-medium text-[13px] hover:bg-surface/50 focus-visible:bg-surface/50 transition-colors duration-200 ease-gentle rounded-lg py-1.75 px-3 border border-line text-nowrap"
        href={rightButtonLink}
        onPointerEnter={playHover}
        onPointerDown={playPress}
        ref={hapticTrigger}
      >
        {rightButtonLabel}
      </Link>
    </nav>
  );
};
