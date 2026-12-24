"use client";

import { useSound } from "@/hooks/useSound";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { hapticTrigger } from "ios-haptics";
import Image from "next/image";
import Link from "next/link";
import { ArrowIndicator } from "./ArrowIndicator";

export const PostNavigation = ({
  rightButtonLabel,
  title,
  rightButtonLink = "",
  nextLink = "",
  description,
  photoUrl,
  variant = "writings",
  projects,
}) => {
  const { playHover, playPress } = useSound();

  if (variant === "writings")
    return (
      <nav
        aria-label="Post navigation"
        className="flex flex-col items-start justify-between w-full gap-7 pt-7 border-t border-line"
      >
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase text-muted">
            Keep reading
          </span>
          <span className="font-semibold text-[20px]">More Writings</span>
        </div>

        <div className="flex flex-col w-full items-center gap-5">
          {nextLink && (
            <Link
              className="group flex flex-col gap-1 w-full group"
              href={nextLink}
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
            >
              <div className="flex flex-col md:flex-row md:items-center gap-3.5 w-full">
                <div className="relative w-full h-60 md:h-30 md:max-w-45 border border-line rounded-lg overflow-hidden">
                  <Image
                    src={photoUrl}
                    className="object-cover md:grayscale transition-all group-hover:grayscale-0 duration-200 ease-gentle group-hover:scale-105 group-focus-visible:grayscale-0 group-focus-visible:scale-105"
                    alt={title}
                    prerender={photoUrl}
                    fill
                  />
                </div>
                <div className="flex flex-col gap-1">
                  {/* <div className="font-mono uppercase text-muted text-[11px]">
                    Next
                  </div> */}
                  <div className="font-semibold flex items-center text-[18px] md:group-hover:no-underline group-hover:underline underline-offset-[3px] transition-all duration-200 ease-gentle">
                    {title} <ArrowIndicator className="hidden md:block" />
                  </div>
                  <p className="text-muted text-[14px]">{description}</p>
                </div>
              </div>
            </Link>
          )}
          <Link
            className="ml-auto font-medium text-[13px] hover:bg-surface/50 focus-visible:bg-surface/50 transition-colors duration-200 ease-gentle rounded-lg py-1.75 px-3 border border-line text-nowrap"
            href={rightButtonLink}
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
          >
            {rightButtonLabel}
          </Link>
        </div>
      </nav>
    );

  return (
    <nav
      aria-label="Post navigation"
      className="flex flex-col items-start justify-between w-full gap-7 pt-7 border-t border-line"
    >
      <div className="flex flex-col gap-1.5 text-start">
        <span className="text-muted font-mono text-[11px] uppercase">Keep exploring</span>
        <span className="font-semibold text-[20px]">More of my work</span>
      </div>
      <div className="flex flex-col gap-5">
        <div className="grid md:grid-cols-2 grid-cols-1 gap-7 md:gap-4">
          {projects.map((project) => (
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
                      <ArrowIndicator />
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
          ))}
        </div>
        <Link
          className="ml-auto font-medium text-[13px] hover:bg-surface/50 focus-visible:bg-surface/50 transition-colors duration-200 ease-gentle rounded-lg py-1.75 px-3 border border-line text-nowrap"
          href={rightButtonLink}
          onPointerEnter={playHover}
          onPointerDown={playPress}
          ref={hapticTrigger}
        >
          {rightButtonLabel}
        </Link>
      </div>
    </nav>
  );
};
