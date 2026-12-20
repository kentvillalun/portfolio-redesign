"use client";

import Image from "next/image";
import { SectionHeader } from "../ui/SectionHeader";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";

const projects = [
  {
    name: "Ecoaid",
    description:
      "Makes recycling worth it for residents and easy to run for barangays.",
    tags: ["Environment", "PWA"],
    media: "/projects/ecoaid.png",
  },
  {
    name: "Busina",
    description:
      "Live bus locations, seats availability and leave-now alerts for provincial highway commuters.",
    tags: ["Transport", "PWA"],
    media: "/projects/busina.png",
  },
  {
    name: "SplitPals",
    description:
      "Split a group bill by who ordered what, then send each person their share.",
    tags: ["Finance", "PWA"],
    media: "/projects/splitpals.png",
  },
];

export const ProjectsSection = ({ id }) => {
  const { playHover, playPress } = useSound();
  return (
    <section id={id} className="flex flex-col pt-25 md:pt-20">
      <SectionHeader
        sectionName={"Projects"}
        subtitle={"Things I've shipped for problems people actually have."}
      />
      <div className="flex flex-col w-full">
        {projects.map((project) => (
          <button
            key={project.name}
            className="flex flex-col md:flex-row gap-3.5 md:gap-5 w-full pb-4 border-b border-line-soft group pt-6 hover:bg-surface/50 transition-colors ease-out duration-200 focus-visible:bg-surface/50"
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
          >
            <div className="relative min-w-full border border-line overflow-hidden rounded-md h-60 md:h-25 md:max-w-48 md:min-w-48">
              <Image
                src={project.media}
                alt={project.name}
                fill
                loading="eager"
                className="object-cover transform group-hover:scale-105 transition-all ease-out duration-200 group-focus-visible:scale-105"
              />
            </div>
            <div className="flex flex-col gap-1 md:flex-1 items-start">
              <div className="text-muted font-mono text-[11px] uppercase group-hover:text-text transition-all ease-out duration-200 group-focus-visible:text-text">
                {project.tags.join(" · ")}
              </div>
              <h4 className="font-semibold text-[18px] underline-offset-[3px] group-focus-visible:underline group-hover:underline transition-all ease-out duration-200">
                {project.name}
              </h4>
              <p className="text-muted text-[14px] text-start group-hover:text-text transition-all ease-out duration-200 group-focus-visible:text-text">
                {project.description}
              </p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};
