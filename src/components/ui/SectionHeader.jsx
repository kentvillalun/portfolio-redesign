"use client";

import { useSound } from "@/hooks/useSound";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { hapticTrigger } from "ios-haptics";
import Link from "next/link";

export const SectionHeader = ({
  sectionName,
  subtitle,
  useArrow = true,
  action = "#",
  actionLabel = "View all",
  isAction = true,
  isExternal = false,
}) => {
  const { playHover, playPress } = useSound();

  return (
    <header
      data-intro
      className="flex items-start justify-between w-full pb-4 border-b border-line gap-1 flex-col"
    >
      <h3 className="font-semibold text-[20px]">{sectionName}</h3>
      <div className="flex flex-row items-center justify-between w-full">
        <p
          className={`text-muted text-[14px] ${isAction ? "max-w-65 md:max-w-lg" : "w-full"}`}
        >
          {subtitle}
        </p>

        {isAction && (
          <Link
            className="flex items-center text-[13px] gap-1 text-muted hover:text-text transition-all ease-in-out duration-150 hover:cursor-pointer"
            href={action}
            target={isExternal ? "_blank" : undefined}
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
          >
            {actionLabel}
            {useArrow && <ArrowRightIcon size={14} />}
          </Link>
        )}
      </div>
    </header>
  );
};
