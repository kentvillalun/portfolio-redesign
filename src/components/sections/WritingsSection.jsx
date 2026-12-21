"use client";

import { SectionHeader } from "../ui/SectionHeader";
import Image from "next/image";
import { formatDate } from "@/lib/formatDate";
import { useSound } from "@/hooks/useSound";
import { hapticTrigger } from "ios-haptics";
import { writings } from "@/lib/writings";
import Link from "next/link";



const sorted = [...writings].sort(
  (x, y) => new Date(y.date) - new Date(x.date),
);

const [latest, ...rest] = sorted;

export const WritingsSection = ({ id }) => {


  const { playHover, playPress } = useSound();

  return (
    <>
      <section id={id} className="flex flex-col pt-25 md:pt-20">
        <SectionHeader
          sectionName={"Writings"}
          subtitle={"What I figured out the hard way."}
          action={"/writings"}
          actionLabel="All writings"
        />

        <div className="flex flex-col">
          <Link
            className="flex flex-col gap-3 group pb-4 border-b border-line-soft transition hover:bg-surface/50 ease-out duration-200 pt-6 focus-visible:bg-surface/50 hover:cursor-pointer"
            onPointerEnter={playHover}
            onPointerDown={playPress}
            ref={hapticTrigger}
            href={`/writings/${latest.slug}`}
          >
            <div className="relative h-50 w-full border border-line overflow-hidden rounded-lg">
              <Image
                src={latest.photo}
                fill
                className="object-cover transform group-hover:scale-105 transition-all ease-out duration-200"
                alt={latest.title}
              />
            </div>
            <div className="flex flex-col gap-1 items-start">
              <p className="text-muted font-mono text-[12px] group-hover:text-text transition-all ease-in-out duration-200 group-focus-visible:text-text">
                {formatDate(latest.date)} · {latest.readTime} min read
              </p>
              <h3 className="font-medium text-[15px] text-text underline-offset-[3px] group-hover:underline transition-all ease-in-out duration-150 group-focus-visible:underline text-start">
                {latest.title}
              </h3>
              <p className="text-muted text-[14px] group-hover:text-text transition-all ease-in-out duration-200 group-focus-visible:text-text text-start">
                {latest.excerpt}
              </p>
            </div>
          </Link>

          {rest.map((writing) => (
            <Link
              key={writing.slug}
              className="flex flex-col gap-1 py-4 border-b border-line-soft group items-start hover:bg-surface/50 focus-visible:bg-surface/50 transition-colors ease-out duration-200 hover:cursor-pointer"
              onPointerEnter={playHover}
              onPointerDown={playPress}
              ref={hapticTrigger}
              href={`writings/${writing.slug}`}
            >
              <div className="flex flex-col gap-1 md:flex-row-reverse md:items-center justify-between w-full items-start">
                <p className="text-muted font-mono text-[12px] group-hover:text-text transition-colors ease-out duration-200 text-nowrap group-focus-visible:text-text">
                  {formatDate(writing.date)} · {writing.readTime} min read
                </p>
                <h3 className="font-medium text-[15px] text-text text-start underline-offset-[3px] group-hover:underline group-focus-visible:underline">
                  {writing.title}
                </h3>
              </div>
              <p className="text-muted text-[14px] group-hover:text-text transition-all ease-out duration-200 text-start group-focus-visible:text-text">
                {writing.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
};
