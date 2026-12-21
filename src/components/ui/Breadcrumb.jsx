"use client";

import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import Link from "next/link";

export const Breadcrumb = ({ items = [] }) => {
  const { playHover, playPress } = useSound();

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2 text-[12px] text-muted">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;

          if (isLast) {
            return (
              <li key={item.label} className="min-w-0">
                <p className="block truncate text-text" aria-current="page">
                  {item.label}
                </p>
              </li>
            );
          }

          return (
            <li key={item.label} className="flex shrink-0 items-center gap-2">
              <Link
                href={item.href}
                className="transition-colors duration-200 ease-out hover:text-text focus-visible:text-text focus-visible:underline focus-visible:underline-offset-[3px]"
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
              >
                {item.label}
              </Link>
              <p aria-hidden="true">/</p>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
