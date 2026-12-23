"use client";

import { useSound } from "@/hooks/useSound";
import Link from "next/link";
import { hapticTrigger } from "ios-haptics";
import { slugify } from "@/lib/slugify";

export const TableOfContents = ({ sections }) => {
  const { playHover, playPress } = useSound();
  const headings = sections?.filter((s) => s.heading) ?? [];

  return (
    <nav
      aria-label="On this page"
      className="py-3.5 flex flex-col gap-2.5 border-y border-line"
    >
      <p
        aria-hidden="true"
        className="font-mono uppercase text-muted text-[11px]"
      >
        On this page
      </p>
      <ul className="flex flex-col gap-2">
        {headings.map((s) => (
          <li key={s.heading}>
            <Link
              href={`#${slugify(s.heading)}`}
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
              className="text-muted text-[14px] underline-offset-[3px] hover:text-text focus-visible:text-text focus-visible:underline transition-colors ease-gentle duration-200"
            >
              {s.heading}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};
