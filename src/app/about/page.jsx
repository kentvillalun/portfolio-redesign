"use client";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Carousel_002 } from "@/components/ui/skiper-ui/skiper48";
import Link from "next/link";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useState } from "react";
import { ArrowIndicator } from "@/components/ui/ArrowIndicator";

const about = [
  "I'm Kent Villalun, a graduating BS Information Technology student. I build full-stack web apps with React, Next.js, Node and PostgreSQL, and I build them to be used, not just submitted.",
  "Before I write code, I plan: the schema and the real requirements come first. I want my code readable and easy to maintain, never clever, and I won't ship anything I can't explain line by line. I also care about how the small interactions feel for the person using it.",
  "I learn fastest under a challenge, so I keep joining competitions, hackathons and pitching events. Busina came out of that: the idea lost at a startup challenge, my team rebuilt it in about four days, and it won Champion at the 15th IT Skills Olympics. Right now I'm growing toward software engineering and mobile development with React Native, and I'm open to freelance projects.",
];

const images = [
  {
    src: "/carousel/photo-1.webp",
    alt: "Presenting Ecoaid on a projector screen, standing at a laptop in a classroom.",
  },
  {
    src: "/carousel/photo-2.webp",
    alt: "Working on an orange robotic arm at a table during an IoT build.",
  },
  {
    src: "/carousel/photo-3.webp",
    alt: "Breadboard, sensors and jumper wires spread out on a bed while wiring an IoT prototype.",
  },
  {
    src: "/carousel/photo-4.webp",
    alt: "Two laptops with code open and three iced drinks on a table during a coding session.",
  },
  {
    src: "/carousel/photo-5.webp",
    alt: "Code editor and a mobile app preview open side by side on a monitor in a dark room.",
  },
];

const services = [
  {
    name: "Web Development",
    description:
      "Websites and web apps from the database to the screen, built with React, Next.js, Node and PostgreSQL.",
  },
  {
    name: "Mobile Development",
    description: "Apps made for phones.",
  },
  {
    name: "Web Design",
    description:
      "Interfaces and clickable Figma prototypes, so an idea can be seen before it is built.",
  },
];

const process = [
  {
    name: "Talk.",
    description: "A free chat about what you need.",
  },
  {
    name: "Scope.",
    description: " A written list of what is included and how long it takes.",
  },
  {
    name: "Build.",
    description: "Work starts once the scope is agreed.",
  },
  {
    name: "Deliver.",
    description: "One round of revisions is included.",
  },
];

export default function AboutPage() {
  const { playHover, playPress } = useSound();

  return (
    <div className="flex flex-col gap-10 pt-10 pb-20">
      <div className="flex flex-col gap-6">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "About me" }]}
        />

        <div className="relative px-12">
          <Carousel_002 images={images} showPagination={true} showNavigation autoplay />
        </div>

        <div className="flex flex-col gap-6">
          {about.map((a, i) => (
            <p className="text-text text-[16px]" key={i}>
              {a}
            </p>
          ))}
        </div>
      </div>
      <div className="flex flex-col">
        <SectionHeader
          sectionName={"Featured project"}
          subtitle={"Something I'm especially proud of building."}
          actionLabel="All projects"
          action="/projects"
        />
        <Link
          data-intro
          className="relative overflow-hidden grid grid-cols-3 w-full bg-linear-to-b from-[#14532D] to-[#092517] rounded-lg border border-white/10 group hover:-translate-y-1 transform transition-all ease-gentle duration-200 active:scale-95 hover:cursor-pointer h-auto mt-4"
          onPointerEnter={playHover}
          onPointerDown={playPress}
          ref={hapticTrigger}
          href={"/projects/ecoaid"}
        >
          <div className="py-3 px-4 flex flex-col gap-1 w-full md:col-span-2 col-span-3">
            <div className="flex items-center justify-between">
              <p className="uppercase font-mono text-[12px] text-[#A8C4B3]">
                Featured project
              </p>
              <div className="flex items-center gap-1">
                <p className="font-medium text-[13px] text-[#f4f4f5]">
                  Take a look
                </p>
                <ArrowRightIcon className="text-[#f4f4f5]" size={14} />
              </div>
            </div>
            <p className="font-semibold text-[18px] text-[#f4f4f5]">Ecoaid</p>
            <p className="text-[#A8C4B3] text-[13px]">
              Makes recycling worth it for residents and easy to run for
              barangays.
            </p>
          </div>
          <div className="absolute right-4.75 top-3 w-45.5 aspect-9/16 transform group-hover:scale-105 group-hover:top-3 transition-all ease-gentle duration-200 hidden md:flex">
            <Image
              src={"/ecoaid-hero.webp"}
              fill
              className="object-contain"
              alt="Ecoaid capture page"
              loading="eager"
            />
          </div>
        </Link>
      </div>

      <div className="flex flex-col">
        <SectionHeader
          sectionName={"Services"}
          subtitle={"What I can build for you."}
          isAction={false}
        />
        <div className="group/list">
          {services.map((s, i) => {
            const isLast = services.length - 1 === i;

            return (
              <div
                key={i}
                className={`group/row flex flex-col gap-1 py-3.5 text-[14px] ${!isLast && "border-b border-line-soft"}`}
                onPointerEnter={playHover}
              >
                <div className="font-semibold text-text transition-colors duration-200 ease-gentle group-hover/list:text-muted group-hover/row:text-text!">
                  {s.name}
                </div>
                <div className="text-muted transition-colors duration-200 ease-gentle group-hover/row:text-text">
                  {s.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col">
        <SectionHeader
          sectionName={"How it works"}
          subtitle={"From first message to finished site."}
          isAction={false}
        />

        <div className="flex flex-col gap-4 pt-4">
          <div className="flex items-center gap-2 ">
            {process.map((p, i) => {
              const isLast = process.length - 1 === i;

              return (
                <div className="flex items-center gap-2 font-semibold" key={i}>
                  <p className="text-[16px]">{p.name.replaceAll(".", "")}</p>
                  {!isLast && <ArrowRightIcon size={14} />}
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-1.5">
            {process.map((p, i) => (
              <div className="text-[14px]" key={i}>
                <span className="text-text font-semibold">{p.name} </span>
                <span className="text-muted">{p.description}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-6">
            <p className="text-[15px] ">
              Have a project in mind? Tell me what you need.
            </p>
            <Link
              href={"mailto:villalunkent03@gmail.com"}
              target="_blank"
              className="text-muted text-[15px] group flex items-center hover:text-text transition-colors duration-200 ease-gentle text-nowrap"
              onPointerEnter={playHover}
              onPointerDown={playPress}
            >
              Email me <ArrowIndicator className="ml-0!" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
