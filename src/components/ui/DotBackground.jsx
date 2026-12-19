"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function DotBackground() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);


  const opacity = !mounted
    ? "opacity-100" 
    : resolvedTheme === "dark" 
      ? "opacity-40" 
      : "opacity-100";

  return (
    <div aria-hidden="true" data-intro="fade" className="pointer-events-none absolute inset-0 -z-10">
      <div
        className={`sticky top-0 h-svh bg-[radial-gradient(var(--line-soft)_1px,transparent_1px)] bg-size-[16px_16px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] ${opacity}`}
      />
    </div>
  );
}
