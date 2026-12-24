"use client";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHeader } from "@/components/ui/PageHeader";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import { projects } from "@/lib/projects";
import Link from "next/link";
import { ArrowIndicator } from "@/components/ui/ArrowIndicator";
import Image from "next/image";

export default function ProjectsPage() {
  const { playPress, playHover } = useSound();

  return (
    <div className="pt-10 pb-20 flex flex-col w-full md:gap-10 gap-6">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />

      <div className="flex flex-col">
        <PageHeader
          title={"Projects"}
          subtitle={"Things I've shipped for problems people actually have."}
        />

        <div className={`grid md:grid-cols-2 gap-8 md:gap-6 grid-cols-1 py-6`}>
          {projects.map((project) => {
            return (
              <Link
                key={project.name}
                className={`w-full group hover:cursor-pointer flex flex-col gap-3`}
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
                href={`/projects/${project.slug}`}
              >
                <div
                  className={`border border-line px-6 pt-6 rounded-lg overflow-hidden md:grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0 transition-all ease-gentle duration-200 ${project.background}`}
                >
                  <div className="relative min-w-full rounded-t-lg h-60 md:h-50">
                    <Image
                      src={project.media}
                      alt={project.name}
                      fill
                      loading="eager"
                      className="object-top object-cover transform group-hover:scale-105 transition-all ease-gentle duration-200 group-focus-visible:scale-105 rounded-t-lg"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-3 md:flex-1 items-start">
                  <div className="flex flex-col gap-1 items-start">
                    <div className="flex items-center justify-between w-full gap-1">
                      <h4 className="font-semibold flex items-center gap-1">
                        <p className="text-[18px]">{project.name}</p>
                        <ArrowIndicator className="ml-0!"/>
                      </h4>
                      <div className="text-muted font-mono text-[11px] flex gap-3">
                        {project.tags.map((tag, index) => (
                          <span key={index}>{tag}</span>
                        ))}
                      </div>
                    </div>
                    <p className="text-muted text-[14px] text-start">
                      {project.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
