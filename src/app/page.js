import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { WritingsSection } from "@/components/sections/WritingsSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full gap-20">
      <HeroSection id={"home"}/>
      <WritingsSection id={"writings"} />
      <ProjectsSection id={"projects"} />
    </div>
  );
}
