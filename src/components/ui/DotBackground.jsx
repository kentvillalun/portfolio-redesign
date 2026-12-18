"use client"

import { useTheme } from "next-themes";

export default function DotBackground() {
  const { theme } = useTheme()

  const opacity = theme === "light" ? "opacity-80" : "opacity-30"
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <div className={`sticky top-0 h-svh bg-[radial-gradient(var(--line-soft)_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] ${opacity}`} />
    </div>
  );
}
