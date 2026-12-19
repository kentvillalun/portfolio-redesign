"use client";

import { useThemeCycle } from "@/hooks/useThemeCycle";
import { homeItems } from "@/lib/navItems";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export const MobileHeader = () => {
  const { current, handleToggleTheme } = useThemeCycle({ start: "top-right" });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const MotionLink = motion.create(Link);

  const list = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.18, staggerChildren: 0.035 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: 8 },
    show: { opacity: 1, y: 0 },
  };
  return (
    <nav className="p-4 pb-0 fixed top-0 w-full bg-bg flex md:hidden flex-col z-50">
      <div className="w-full pb-4 border-b border-line">
        <div className="flex flex-row items-center justify-between w-full">
          <Link className="text-[15px] font-semibold" href={"/#home"}>Kent Villalun</Link>
          <div className="flex flex-row gap-2">
            <button
              className="rounded-md border border-line p-2.5 hover:cursor-pointer"
              onClick={handleToggleTheme}
              aria-label="Toggle theme"
            >
              <current.icon size={18} />
            </button>

            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="flex size-10 flex-col items-center justify-center gap-1 rounded-md border border-line hover:cursor-pointer"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <motion.span
                className="block h-px w-4 bg-text"
                animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 5 : 0 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-px w-4 bg-text"
                animate={{ opacity: isMenuOpen ? 0 : 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block h-px w-4 bg-text"
                animate={{
                  rotate: isMenuOpen ? -45 : 0,
                  y: isMenuOpen ? -5 : 0,
                }}
                transition={{ duration: 0.2 }}
              />
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="min-h-svh relative mt-4"
            variants={list}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
          >
            {homeItems.map((row) => (
              <MotionLink
                key={row.label}
                href={row.href}
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] text-muted transition-colors duration-150 ease-out hover:text-text"
                variants={item}
                onClick={() => setIsMenuOpen(false)}
              >
                <row.icon size={16} />
                {row.label}
              </MotionLink>
            ))}
            <MotionLink
              href={"/about"}
              className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] text-muted transition-colors duration-150 ease-out hover:text-text"
              variants={item}
              onClick={() => setIsMenuOpen(false)}
            >
              About me
            </MotionLink>
            <motion.a
              className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[14px] text-muted transition-colors duration-150 ease-out hover:text-text"
              download
              href="/resume.pdf"
              target="_blank"
              variants={item}
              onClick={() => setIsMenuOpen(false)}
            >
              Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
