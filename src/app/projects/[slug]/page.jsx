import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PostNavigation } from "@/components/ui/PostNavigation";
import { ProjectsLinks } from "@/components/ui/ProjectLinks";
import { projects } from "@/lib/projects";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function ProjectDetailedPage({ params }) {
  const { slug } = await params;

  const index = projects.findIndex((item) => item.slug === slug);

  if (index === -1) notFound();

  const isExist = projects[index];

  if (!isExist) notFound();
  
  const nextProjects = [1, 2]
    .map((offset) => projects[(index + offset) % projects.length])
    .filter(Boolean);

  const { content } = await import(`@/lib/content/projects/${slug}`);

  const eyebrows = content?.eyebrows ?? [];

 
  return (
    <div className="pt-10 pb-20 flex flex-col w-full md:gap-10 gap-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: isExist.name },
        ]}
      />

      <div className="relative h-60 md:h-100 w-full border border-line overflow-hidden rounded-lg">
        <Image
          src={isExist.media}
          fill
          className="object-cover object-top"
          alt={isExist.name}
          preload
        />
      </div>

      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {eyebrows.map((e, i) => (
              <span className="font-mono text-[11px] text-muted" key={i}>
                {e}
              </span>
            ))}
          </div>
          <h1 className="font-semibold text-[28px]">{content?.name}</h1>
          <p className="text-muted text-[16px]">{content?.description}</p>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {content?.stacks?.map((s, i) => (
            <span
              className="py-1 px-2.5 rounded-full border border-line text-[12px] text-nowrap"
              key={i}
            >
              {s}
            </span>
          ))}
        </div>
        <ProjectsLinks links={content?.links} />
        <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-5">
          <div className="flex flex-col gap-1.5 items-start">
            <span className="font-mono text-[11px] uppercase text-muted">
              Role
            </span>
            <p className="">{content.role}</p>
          </div>
          <div className="flex flex-col gap-1.5 items-start">
            <span className="font-mono text-[11px] uppercase text-muted">
              For
            </span>
            <p className="">{content.for}</p>
          </div>
        </div>
      </div>

      {content.screenshots && (
        <div className="flex flex-col gap-4">
          <h2 className="font-semibold text-[20px]">What it looks like</h2>
          <div className="py-3.25 border-t border-line scroll-smooth overflow-x-auto flex gap-3 w-full scrollbar-thin">
            {content.screenshots.map((s) => (
              <div
                className={`relative rounded-lg overflow-hidden shrink-0 ${s.landscape ? "w-full" : "w-37.5 md:w-47.5"}`}
                tabIndex={0}
                key={s.title}
              >
                <Image
                  className="w-full h-auto "
                  src={s.href}
                  alt={s.title}
                  width={0}
                  height={0}
                  sizes={
                    s.landscape
                      ? "(min-width: 1024px) 736px, (min-width: 768px) 640px, calc(100vw - 32px)"
                      : "(min-width: 768px) 190px, 150px"
                  }
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {content.sections.map((s) => (
        <div className="flex flex-col gap-4" key={s.title}>
          <h2 className="font-semibold text-[20px]">{s.title}</h2>
          <div className="py-3.25 border-t border-line">
            {s.paragraphs && (
              <div className="flex flex-col gap-4">
                {s.paragraphs.map((p, i) => {
                  const isSolution = s.solutionIndex === i;
                  return (
                    <p
                      className={`text-text text-[15px] ${isSolution && "font-semibold"}`}
                      key={i}
                    >
                      {p}
                    </p>
                  );
                })}
              </div>
            )}

            {s.items && (
              <s.listTag
                className={`${
                  s.listTag?.toLowerCase() === "ul"
                    ? "list-disc list-outside pl-6"
                    : "list-decimal pl-4"
                }   text-[15px] space-y-1.5 marker:text-current`}
              >
                {s.items.map((item, i) => (
                  <li key={i}>
                    {s.listTag === "ol" && <span>{item}</span>}
                    {s.listTag === "ul" && (
                      <>
                        <span className="font-semibold">{item.name} </span>
                        <span>{item.description}</span>
                      </>
                    )}
                  </li>
                ))}
              </s.listTag>
            )}
          </div>
        </div>
      ))}

      <PostNavigation
        variant="projects"
        rightButtonLabel={"All projects"}
        rightButtonLink="/projects"
        projects={nextProjects}
      />
    </div>
  );
}
