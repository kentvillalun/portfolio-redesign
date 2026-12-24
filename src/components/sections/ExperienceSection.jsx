import { SectionHeader } from "../ui/SectionHeader";

const experience = [
  {
    position: "Sole Developer (Capstone Project)",
    company: "University of Northern Philippines",
    date: "2026",
    description:
      "Designed and developed Ecoaid, a barangay waste management PWA, covering system design, backend and frontend, and automating the barangay's recycling activities.",
  },
  {
    position: "Graphic Artist",
    company: "Society for Information Technology Students",
    date: "Sep 2025 — Apr 2026",
    description:
      "Designed publicity materials for the organization's programs, events and greetings, presenting several concepts to executive officers and iterating on their feedback to deliver on deadline.",
  },
  {
    position: "Class Mayor",
    company: "University of Northern Philippines",
    date: "2024 — 2026",
    description:
      "Represented the class for two academic years, collecting and managing funds and helping prepare college events.",
  },
];

export const ExperienceSection = ({ id }) => {
  return (
    <section id={id} className="flex flex-col pt-25 md:pt-20 scroll-mt-12 md:scroll-mt-0">
      <SectionHeader
        isAction={false}
        sectionName={"Experience"}
        subtitle={"Everything I've picked up along the way, in practice."}
      />
      <div className="flex flex-col pt-2">
        {experience.map((item) => (
            <div className="py-4 border-b border-line-soft flex flex-col gap-6 text-muted" key={item.position}>
                <div className="flex flex-row items-center justify-between">
                    <div className="flex flex-col md:flex-row md:gap-2">
                        <h4 className="text-text font-medium text-[15px]">{item.position}</h4>
                        <span className="text-[14px]">{item.company}</span>
                    </div>
                    <span className="font-mono text-[12px] text-nowrap">{item.date}</span>
                </div>
                <p className="text-[14px]">{item.description}</p>
            </div>
        ))}
      </div>
    </section>
  );
};
