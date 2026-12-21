"use client";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHeader } from "@/components/ui/PageHeader";
import { useSound } from "@/hooks/useSound";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const links = [
  {
    name: "Home",
    description: "Start from the top.",
    href: "/",
  },
  {
    name: "Projects",
    description: "What I've built and what I learned.",
    href: "/projects",
  },
  {
    name: "Writings",
    description: "Notes on what I figured out along the way.",
    href: "/writings",
  },
  {
    name: "About me",
    description: "What I am and how I work.",
    href: "/about",
  },
];

export default function NotFound() {
  const { playHover, playPress } = useSound();

  return (
    <div className="pt-10 pb-20 flex flex-col w-full md:gap-10 gap-6">
      <Breadcrumb
        items={[
          {
            label: "Home",
            href: "/",
          },
          { label: "Not Found" },
        ]}
      />

      <div className="flex flex-col w-full gap-6">
        <PageHeader
          withBorder={false}
          title={"Nothing here"}
          subtitle={"That page doesn't exist. Try one of these instead."}
        />
        <div className="flex flex-col">
          {links.map((link) => (
            <Link
              href={link.href}
              key={link.name}
              className="flex items-center justify-between py-3.5 border-b border-line-soft group text-muted hover:text-text focus-visible:text-text transition-colors ease-out duration-200"
              onPointerEnter={playHover}
              onPointerDown={playPress}
            >
              <div className="flex flex-col md:flex-row items-start md:items-center md:gap-2">
                <p className="text-[15px] text-text">{link.name}</p>
                <p className="text-[14px] ">{link.description}</p>
              </div>
              <ArrowRightIcon size={14} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
