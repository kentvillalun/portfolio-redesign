"use client"

import { useSound } from "@/hooks/useSound";
import { SectionHeader } from "../ui/SectionHeader";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiMysql,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
  SiRender,
} from "@icons-pack/react-simple-icons";

const skills = [
  {
    label: "Frontend",
    techStack: [
      {
        name: "HTML5",
        icon: SiHtml5,
      },
      {
        name: "CSS",
        icon: SiCss,
      },
      {
        name: "JavaScript",
        icon: SiJavascript,
      },
      {
        name: "React",
        icon: SiReact,
      },
      {
        name: "Next.js",
        icon: SiNextdotjs,
      },
      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
      },
    ],
  },
  {
    label: "Backend",
    techStack: [
      {
        name: "Node.js",
        icon: SiNodedotjs,
      },
      {
        name: "Express",
        icon: SiExpress,
      },
      {
        name: "Java",
        learning: true,
      },
    ],
  },
  {
    label: "Data",
    techStack: [
      {
        name: "PostgreSQL",
        icon: SiPostgresql,
      },
      {
        name: "Prisma",
        icon: SiPrisma,
      },
      {
        name: "MySQL",
        icon: SiMysql,
      },
    ],
  },
  {
    label: "Tools",
    techStack: [
      {
        name: "Git",
        icon: SiGit,
      },
      {
        name: "GitHub",
        icon: SiGithub,
      },
      {
        name: "VS Code",
      },
      {
        name: "Thunder Client",
      },
      {
        name: "Figma",
        icon: SiFigma,
      },
      {
        name: "Canva",
      },
      {
        name: "Vercel",
        icon: SiVercel,
      },
      {
        name: "Render",
        icon: SiRender,
      },
    ],
  },
];

export const StacksSection = ({ id }) => {
  const { playHover } = useSound()
  return (
    <section className="flex flex-col pt-25 md:pt-20 scroll-mt-12 md:scroll-mt-0" id={id}>
      <SectionHeader
        isAction={false}
        sectionName={"Stack"}
        subtitle={"The tech and tools I work with."}
      />
      <div className="flex flex-col w-full max-w-full pt-2">
        {skills.map((skill) => (
          <div
            className="py-4 flex flex-col md:flex-row md:items-center md:justify-start gap-2 border-b border-line-soft"
            key={skill.label}
          >
            <h4 className="font-mono text-[11px] uppercase text-muted min-w-27.5">
              {skill.label}
            </h4>
            <div className="flex flex-row gap-5 flex-wrap gap-y-2">
              {skill.techStack.map((item) => (
                <div className="flex flex-row gap-2 items-center md:text-muted md:hover:text-text transition-colors ease-gentle duration-200" key={item.name} onPointerEnter={playHover}>
                  {item.icon && <item.icon size={15} />}
                  <span className="text-[14px]">{item.name}</span>
                  {item.learning && (
                    <span className="font-mono text-[10px]">learning</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
