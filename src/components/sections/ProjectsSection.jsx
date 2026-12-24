"use client";

import Image from "next/image";
import { SectionHeader } from "../ui/SectionHeader";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import { ArrowIndicator } from "../ui/ArrowIndicator";
import { projects } from "@/lib/projects";
import Link from "next/link";

export const ProjectsSection = ({ id }) => {
  const { playHover, playPress } = useSound();
  return (
    <section id={id} className="flex flex-col pt-25 md:pt-20 scroll-mt-12 md:scroll-mt-0">
      <SectionHeader
        sectionName={"Projects"}
        subtitle={"Things I've shipped for problems people actually have."}
        action="/projects"
        actionLabel="All projects"
      />
      <div className="flex flex-col w-full">
        {projects.slice(0, 3).map((project) => (
          <Link
            key={project.name}
            className="flex flex-col md:flex-row md:items-center gap-3.5 md:gap-5 w-full pb-4 border-b border-line-soft group pt-6 hover:cursor-pointer"
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
            href={`/projects/${project.slug}`}
          >
            <div
              className={`border border-line px-6 pt-6 rounded-lg overflow-hidden md:grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 transition-all ease-gentle duration-200 ${project.background}`}
            >
              <div className="relative min-w-full rounded-t-lg h-60 md:h-35 md:max-w-60 md:min-w-60">
                <Image
                  src={project.media}
                  alt={project.name}
                  fill
                  loading="eager"
                  className="object-top object-cover transform group-hover:scale-105 transition-all ease-gentle duration-200 group-focus-visible:scale-105 rounded-t-lg"
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 md:flex-1 items-start w-full">
              <div className="w-full flex flex-col gap-1 items-start">
                <div className="flex items-center md:items-start justify-between flex-row-reverse md:flex-col w-full gap-1">
                  <div className="text-muted font-mono text-[11px] flex gap-3">
                    {project.tags.map((tag, index) => (
                      <span key={index}>{tag}</span>
                    ))}
                  </div>
                  <h4 className="font-semibold flex items-center gap-1 text-[18px]">
                    {project.name}
                    <ArrowIndicator className="ml-0! md:hidden block" />
                  </h4>
                </div>
                <p className="text-muted text-[14px] text-start">
                  {project.description}
                </p>
              </div>
              <div className="text-muted text-[14px] text-start group-hover:text-text md:flex items-center ease-gentle duration-200 transition-colors hidden gap-1">
                Read case study <ArrowIndicator />{" "}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
