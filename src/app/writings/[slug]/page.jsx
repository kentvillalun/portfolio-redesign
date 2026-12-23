import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { writings } from "@/lib/writings";
import { notFound } from "next/navigation";
import Image from "next/image";
import { formatDate } from "@/lib/formatDate";
import { TableOfContents } from "@/components/ui/TableOfContents";
import { PostNavigation } from "@/components/ui/PostNavigation";
import { slugify } from "@/lib/slugify";

export default async function WritingsDetailedPage({ params }) {
  const { slug } = await params;

  const index = writings.findIndex((item) => item.slug === slug);

  if (index === -1) notFound();

  const isExist = writings[index];
  const nextPost = writings[(index - 1 + writings.length) % writings.length];

  const { sections } = await import(`@/lib/content/writings/${slug}`);

  const hasContents = sections.filter((s) => s.heading).length > 1;

  return (
    <div className="pt-10 pb-20 flex flex-col w-full md:gap-10 gap-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Writings", href: "/writings" },
          { label: isExist.title },
        ]}
      />

      <div className="relative h-60 md:h-90 w-full border border-line overflow-hidden rounded-lg">
        <Image
          src={isExist.photo}
          fill
          className="object-cover" 
          alt={isExist.title}
          preload
        />
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="font-semibold text-[28px]">{isExist.title}</h1>
        <p className="text-muted text-[12px] font-mono uppercase">
          {formatDate(isExist.date)} · {isExist.readTime} min read
        </p>
      </div>

      {hasContents && <TableOfContents sections={sections} />}

      <div className="flex flex-col gap-6 pb-10 border-b border-line">
        {sections.map((s, i) => (
          <div className="flex flex-col gap-3 scroll-mt-30" key={i} id={slugify(s.heading)}>
            {s.heading && (
              <h2 className="font-semibold text-[20px]/[26px]">{s.heading}</h2>
            )}
            <div className="flex flex-col gap-3">
              {s.paragraphs.map((p, i) => (
                <p
                  className="text-[18px]/[30px] font-serif text-text/85"
                  key={i}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <PostNavigation
        title={nextPost?.title}
        nextLink={nextPost ? `/writings/${nextPost.slug}` : ""}
        rightButtonLabel={"All writings"}
        rightButtonLink="/writings"
        photoUrl={nextPost?.photo ?? ""}
        description={nextPost?.excerpt ?? ""}
      />
    </div>
  );
}
