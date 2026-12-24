"use client";

import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { SectionHeader } from "../ui/SectionHeader";
import Link from "next/link";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import { ArrowIndicator } from "../ui/ArrowIndicator";

const achievements = [
  {
    name: "Champion, 15th IT Skills Olympics",
    description:
      "IoT application development category, with the team behind Busina.",
    date: "Nov 2026",
    actionLabel: "See Busina",
    href: "/projects/busina"
  },
  {
    name: "Dean's Lister",
    description: "University of Northern Philippines, multiple academic years.",
    date: "2023 — 2025",
  },
];

export const AchievementsSection = ({ id }) => {
  const { playHover, playPress } = useSound();
  return (
    <section className="flex flex-col pt-25 md:pt-20 scroll-mt-12 md:scroll-mt-0" id={id}>
      <SectionHeader
        isAction={false}
        sectionName={"Achievements"}
        subtitle={"Small milestones along the way."}
      />
      <div className="flex flex-col pt-2">
        {achievements.map((item) => (
          <div
            className="flex flex-col gap-1.5 py-4 border-b border-line-soft text-muted items-start w-full"
            key={item.name}
          >
            <div className="flex items-center justify-between w-full">
              <h4 className="font-medium text-[15px] text-text">{item.name}</h4>
              <span className="font-mono  text-[12px]">{item.date}</span>
            </div>
            <p className="text-[14px]">{item.description}</p>
            {item.actionLabel && (
              <Link
                className="text-[13px] md:text-muted text-text hover:text-text transition-colors items-center ease-gentle duration-200 flex flex-row gap-1 group "
                href={item.href}
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
              >
                {item.actionLabel} <ArrowIndicator />
              </Link>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
