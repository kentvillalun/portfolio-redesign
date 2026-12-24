"use client";

import { SectionHeader } from "../ui/SectionHeader";
import Image from "next/image";
import { formatDate } from "@/lib/formatDate";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import { writings } from "@/lib/writings";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr"



const sorted = [...writings].sort(
  (x, y) => new Date(y.date) - new Date(x.date),
);

const [latest, ...rest] = sorted;

export const WritingsSection = ({ id }) => {


  const { playHover, playPress } = useSound();

  return (
    <>
      <section id={id} className="flex flex-col pt-25 md:pt-20 scroll-mt-12 md:scroll-mt-0">
        <SectionHeader
          sectionName={"Writings"}
          subtitle={"What I figured out the hard way."}
          action={"/writings"}
          actionLabel="All writings"
        />

        <div className="flex flex-col">
          <Link
            className="flex flex-col gap-3 group pb-4 border-b border-line-soft duration-200 pt-6 hover:cursor-pointer"
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
            href={`/writings/${latest.slug}`}
          >
            <div className="relative h-50 md:h-60 w-full border border-line overflow-hidden rounded-lg md:grayscale transition-all group-hover:grayscale-0 duration-200 ease-gentle">
              <Image
                src={latest.photo}
                fill
                className="object-cover group-hover:scale-105 transition-all ease-gentle duration-200 group-active:scale-105"
                alt={latest.title}
              />
            </div>
            <div className="flex flex-col gap-1 items-start">
              <p className="text-muted font-mono text-[12px]">
                {formatDate(latest.date)} · {latest.readTime} min read
              </p>
              <h3 className="font-medium flex items-center gap-1 text-[15px] text-text text-start">
                {latest.title} <ArrowRightIcon className="opacity-0 transition-all ease-gentle duration-200 group-hover:opacity-100 transform group-hover:translate-x-1 group-active:opacity-100 group-active:translate-x-1" />
              </h3>
              <p className="text-muted text-[14px] text-start">
                {latest.excerpt}
              </p>
            </div>
          </Link>

          {rest.map((writing) => (
            <Link
              key={writing.slug}
              className="flex flex-col gap-1 py-4 border-b border-line-soft group items-start hover:cursor-pointer"
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
              href={`writings/${writing.slug}`}
            >
              <div className="flex flex-col gap-1 md:flex-row-reverse md:items-center justify-between w-full items-start">
                <p className="text-muted font-mono text-[12px] text-nowrap">
                  {formatDate(writing.date)} · {writing.readTime} min read
                </p>
                <h3 className="font-medium text-[15px] flex items-center gap-1 text-text text-start">
                  {writing.title} <ArrowRightIcon className="opacity-0 transition-all ease-gentle duration-200 group-hover:opacity-100 transform group-hover:translate-x-1 group-active:opacity-100 group-active:translate-x-1 group-focus-visible:opacity-100 group-focus-visible:translate-x-1" />
                </h3>
              </div>
              <p className="text-muted text-[14px] text-start">
                {writing.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};
