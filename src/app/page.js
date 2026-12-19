import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GithubSection } from "@/components/sections/GithubSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StacksSection } from "@/components/sections/StacksSection";
import { WritingsSection } from "@/components/sections/WritingsSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full gap-5">
      <HeroSection id={"home"}/>
      <WritingsSection id={"writings"} />
      <ProjectsSection id={"projects"} />
      <StacksSection id={"stack"} />
      <AchievementsSection id={"achievements"} />
      <ExperienceSection id={"experience"} />
      <GithubSection id={"github"} />
      <ContactSection id={"contact"} />
    </div>
  );
}
