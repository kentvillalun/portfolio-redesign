"use client";

import { useRouter } from "next/navigation";
import { SectionHeader } from "../ui/SectionHeader";
import Image from "next/image";
import { formatDate } from "@/lib/formatDate";

const writings = [
  {
    id: 1,
    date: "2026-08-01",
    readTime: 2,
    title: `The Illusion of "Just Apply"`,
    excerpt:
      "I sent a lot of applications and got one reply. It was still worth it.",
    photo: "/writings-1.webp",
  },
  {
    id: 2,
    date: "2026-09-01",
    readTime: 4,
    title: `Being a Software Engineer Isn't Just Architecture. It's Communication.`,
    excerpt:
      "Explaining clearly and treating feedback as a loop is part of the engineering.",
    photo: "/writings-2.webp",
  },
  {
    id: 3,
    date: "2026-11-04",
    readTime: 3,
    title: "We Never Had a Winning Setup. We Had a Team.",
    excerpt: "Short on funds, parts and time, but still won gold medal",
    photo: "/writings-3.webp",
  },
];

const sorted = [...writings].sort(
  (x, y) => new Date(y.date) - new Date(x.date),
);

const [latest, ...rest] = sorted;

export const WritingsSection = ({ id }) => {
  const router = useRouter();

  return (
    <>
      <section id={id} className="flex flex-col gap-6">
        <SectionHeader
          sectionName={"Writings"}
          subtitle={"What I figured out the hard way."}
          action={() => router.push("/writings")}
        />

        <div className="flex flex-col gap-3">
          <article className="flex flex-col gap-3 group pb-4 border-b border-line-soft">
            <div className="relative h-50 w-full border border-line overflow-hidden rounded-md">
              <Image
                src={latest.photo}
                fill
                className="object-cover transform group-hover:scale-105 transition-all ease-in-out duration-200"
                alt={latest.title}
              />
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-muted font-mono text-[12px] group-hover:text-text transition-all ease-in-out duration-200">
                {formatDate(latest.date)} · {latest.readTime} min read
              </p>
              <h3 className="font-medium text-[15px] text-text">
                {latest.title}
              </h3>
              <p className="text-muted text-[14px] group-hover:text-text transition-all ease-in-out duration-200">
                {latest.excerpt}
              </p>
            </div>
          </article>

          {rest.map((writing) => (
            <article
              key={writing.id}
              className="flex flex-col gap-1 pb-4 border-b border-line-soft group"
            >
              <div className="flex flex-col gap-1 md:flex-row-reverse md:items-center justify-between w-full">
                <p className="text-muted font-mono text-[12px] group-hover:text-text transition-all ease-in-out duration-200">
                  {formatDate(writing.date)} · {writing.readTime} min read
                </p>
                <h3 className="font-medium text-[15px] text-text">
                  {writing.title}
                </h3>
              </div>
              <p className="text-muted text-[14px] group-hover:text-text transition-all ease-in-out duration-200">
                {writing.excerpt}
              </p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
