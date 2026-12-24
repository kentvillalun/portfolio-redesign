"use client";

import { useThemeCycle } from "@/hooks/useThemeCycle";
import { homeItems, pageItems } from "@/lib/navItems";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowClockwiseIcon,
  ArrowRightIcon,
  SpeakerSimpleXIcon,
  SpeakerSimpleHighIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";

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

export const MobileHeader = () => {
  const { current, handleToggleTheme } = useThemeCycle({
    start: "bottom-center",
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const {
    playHover,
    playPress,
    toggleSound,
    sound,
    playMenuClose,
    playMenuOpen,
  } = useSound();

  const SoundIcon = sound ? SpeakerSimpleHighIcon : SpeakerSimpleXIcon;
  return (
    <nav className="p-4 pb-0 fixed top-0 w-full bg-bg flex md:hidden flex-col z-50">
      <div className="w-full pb-4 border-b border-line">
        <div className="flex flex-row items-center justify-between w-full">
          <Link
            className="text-[15px] font-semibold"
            href={"/#home"}
            onPointerDown={playPress}
            ref={hapticTrigger}
          >
            Kent Villalun
          </Link>
          <div className="flex flex-row gap-2">
            {/* <button
              className="rounded-md border border-line p-2.5 hover:cursor-pointer"
              onClick={handleToggleTheme}
              aria-label="Toggle theme"
            >
              <current.icon size={18} />
            </button> */}

            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="flex size-10 flex-col items-center justify-center gap-1 rounded-lg border border-line hover:cursor-pointer"
              onClick={() => {
                setIsMenuOpen((prev) => !prev);
                if (isMenuOpen) {
                  return playMenuClose();
                } else {
                  return playMenuOpen();
                }
              }}
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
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
            className="min-h-svh relative mt-4 h-svh"
            variants={list}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
          >
            <div className="flex flex-col items-start justify-between w-full min-h-full ">
              <div className="flex flex-col w-full">
                {homeItems.map((row) => (
                  <MotionLink
                    key={row.label}
                    href={row.href}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] text-muted transition-colors duration-150 ease-out hover:text-text"
                    variants={item}
                    onClick={() => setIsMenuOpen(false)}
                    onPointerEnter={playHover}
                    onPointerDown={playPress}
                    ref={hapticTrigger}
                  >
                    <row.icon size={16} />
                    {row.label}
                  </MotionLink>
                ))}
                {pageItems.map((page) => {
                  const isActive =
                    pathname === page.href ||
                    pathname.startsWith(`${page.href}/`);
                  return (
                    <MotionLink
                      key={page.href}
                      href={page.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-[14px] transition-colors duration-150 ease-out hover:text-text ${isActive ? "font-medium text-text" : "text-muted"}`}
                      variants={item}
                      onClick={() => setIsMenuOpen(false)}
                      onPointerEnter={playHover}
                      onPointerDown={playPress}
                      ref={hapticTrigger}
                    >
                      {page.label}
                      {/* <ArrowRightIcon size={14} /> */}
                    </MotionLink>
                  );
                })}
                <motion.a
                  className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] text-muted transition-colors duration-150 ease-out hover:text-text"
                  download
                  href="/resume.pdf"
                  target="_blank"
                  variants={item}
                  onClick={() => setIsMenuOpen(false)}
                  onPointerEnter={playHover}
                  onPointerDown={playPress}
                >
                  Resume
                </motion.a>
              </div>
              <motion.div
                className="flex flex-row gap-2 w-full mb-30"
                variants={item}
              >
                <button
                  type="button"
                  className="flex w-full items-center gap-2.5 rounded-lg border border-line px-3 py-2 text-[13px] hover:bg-surface hover:cursor-pointer transition-colors ease-out duration-200 group"
                  onClick={handleToggleTheme}
                  onPointerEnter={playHover}
                  onPointerDown={playPress}
                  ref={hapticTrigger}
                >
                  <current.icon size={16} />
                  <span className="text-muted">Theme</span>
                  <span className="font-medium">{current.label}</span>
                  <ArrowClockwiseIcon
                    size={14}
                    className="ml-auto text-muted group-hover:text-text transition-colors ease-out duration-200"
                  />
                </button>
                <button
                  className="rounded-lg border border-line px-2.5 hover:cursor-pointer hover:bg-surface transition-colors ease-out duration-200 text-muted hover:text-text"
                  aria-label="Toggle sound"
                  type="button"
                  onClick={toggleSound}
                  onPointerEnter={playHover}
                  ref={hapticTrigger}
                >
                  <SoundIcon size={16} />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
