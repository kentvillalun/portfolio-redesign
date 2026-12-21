"use client";

import { useSound } from "@/hooks/useSound";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { hapticTrigger } from "ios-haptics";
import Link from "next/link";

export const PostNavigation = ({
  rightButtonLabel,
  nextButtonLabel,
  rightButtonLink = "",
  nextButtonLink = "",
}) => {
  const { playHover, playPress } = useSound();
  return (
    <nav
      aria-label="Post navigation"
      className="flex items-center justify-between w-full gap-10"
    >
      {nextButtonLink && (
        <Link
          className="group flex flex-col gap-1"
          href={nextButtonLink}
          onPointerEnter={playHover}
          onPointerDown={playPress}
          ref={hapticTrigger}
        >
          <div className="font-mono text-[11px] uppercase text-muted group-hover:text-text group-focus-visible:text-text transition-colors duration-200 ease-out">
            Next
          </div>
          <div className="flex items-center gap-1">
            <div className="text-[15px] font-medium">{nextButtonLabel}</div>
            <ArrowRightIcon size={18} aria-hidden="true" />
          </div>
        </Link>
      )}
      <Link
        className="ml-auto font-medium text-[13px] hover:bg-surface/50 focus-visible:bg-surface/50 transition-colors duration-200 ease-out rounded-lg py-1.75 px-3 border border-line text-nowrap"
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
