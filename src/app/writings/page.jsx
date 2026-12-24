"use client";

import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageHeader } from "@/components/ui/PageHeader";
import { useSound } from "@/hooks/useSound";
import { RowsIcon, SquaresFourIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { hapticTrigger } from "ios-haptics";
import { useState } from "react";
import { writings } from "@/lib/writings";
import { formatDate } from "@/lib/formatDate";
import Image from "next/image";
import Link from "next/link";
import { ArrowIndicator } from "@/components/ui/ArrowIndicator";

const sorted = [...writings].sort(
  (x, y) => new Date(y.date) - new Date(x.date),
);

export default function WritingsPage() {
  const [viewMode, setViewMode] = useState("list");
  const { playHover, playPress } = useSound();
  return (
    <div className="pt-10 pb-20 flex flex-col w-full md:gap-10 gap-6">
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Writings" }]}
      />

      <div className="flex flex-col">
        <PageHeader
          title={"Writings"}
          subtitle={"What I figured out the hard way."}
          action={
            <div
              role="group"
              aria-label="Change view"
              className="flex border border-line rounded-lg"
            >
              <button
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`py-[8.5px] px-[10.5px] hover:cursor-pointer transition-colors ease-gentle duration-200 ${viewMode === "list" ? "bg-surface/50 text-text" : "text-muted hover:text-text focus-visible:text-text"}`}
                onClick={() => setViewMode("list")}
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
              >
                <RowsIcon size={18} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`py-[8.5px] px-[10.5px] hover:cursor-pointer transition-colors ease-gentle duration-200 ${viewMode === "grid" ? "bg-surface/50 text-text" : "text-muted hover:text-text focus-visible:text-text"}`}
                onClick={() => setViewMode("grid")}
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
              >
                <SquaresFourIcon size={18} aria-hidden="true" />
              </button>
            </div>
          }
        />

        <div
          className={`${viewMode === "list" ? "flex flex-col" : "grid grid-cols-2 lg:grid-cols-3 gap-6 py-6"}`}
        >
          {sorted.map((item, i) => {
            const isFirst = i === 0;

            return (
              <Link
                key={item.slug}
                className={`flex gap-4 ${(isFirst && viewMode === 'list') ? "pt-6 pb-4" : "py-4"} ${viewMode === "grid" && "py-0!"}  group items-start hover:cursor-pointer ${viewMode === "list" ? "flex-row border-b border-line-soft" : "flex-col pb-0"} `}
                onPointerEnter={playHover}
                onPointerDown={playPress}
                ref={hapticTrigger}
                href={`/writings/${item.slug}`}
              >
                <div className={`relative  border border-line overflow-hidden rounded-lg  ${viewMode === 'list' ? "min-w-27 h-18 max-w-27 md:min-w-36 md:max-w-36 md:h-24" : "min-w-full h-34 md:h-40"}`}>
                  <Image
                    src={item.photo}
                    alt=""
                    fill
                    loading="eager"
                    className="object-cover transform group-hover:scale-105 transition-all ease-gentle duration-200 group-focus-visible:scale-105 md:grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0"
                  />
                </div>
                <div className="flex flex-col gap-1 md:items-start justify-between w-full items-start">
                  <p className="text-muted font-mono text-[12px] text-nowrap">
                    {formatDate(item.date)} · {item.readTime} min read
                  </p>
                  <h2 className={`font-medium flex items-center gap-1 text-[15px] text-text text-start ${viewMode === 'grid' && "underline-offset-[3px] group-hover:underline transition-all ease-gentle duration-200"}`}>
                    {item.title} {viewMode === 'list' && <ArrowIndicator />}
                  </h2>
                  <p className={`text-muted text-[14px] text-start hidden md:flex ${viewMode === 'grid' && "md:hidden"}`}>
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
