"use client";

import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import Link from "next/link";

export const Breadcrumb = ({ items = [] }) => {
  const { playHover, playPress } = useSound();

  return (
    <nav
      className="text-[12px] flex items-center text-muted gap-2"
      aria-label="Breadcrumb"
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1;
        return (
          <div key={item.label} className="flex gap-2">
            <Link
              href={item.href ?? ""}
              className={`${isLast ? "text-text" : "text-muted hover:text-text transition-colors ease-out duration-200"}`}
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
            >
              {item.label}
            </Link>
            {!isLast && <p className="">/</p>}
          </div>
        );
      })}
    </nav>
  );
};
