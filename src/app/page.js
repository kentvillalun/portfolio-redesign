import { AchievementsSection } from "@/components/sections/AchievementsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { GithubSection } from "@/components/sections/GithubSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StacksSection } from "@/components/sections/StacksSection";
import { WritingsSection } from "@/components/sections/WritingsSection";
import { Wrapper } from "@/components/ui/Wrapper";

export default function Home() {
  return (
    <div className="flex flex-col w-full gap-5">
      <Wrapper>
        <HeroSection id={"home"} />
      </Wrapper>
      <Wrapper>
        <WritingsSection id={"writings"} />
      </Wrapper>
      <Wrapper>
        <ProjectsSection id={"projects"} />
      </Wrapper>
      <Wrapper>
        <StacksSection id={"stack"} />
      </Wrapper>
      <Wrapper>
        <AchievementsSection id={"achievements"} />
      </Wrapper>
      <Wrapper>
        <ExperienceSection id={"experience"} />
      </Wrapper>
      <Wrapper>
        <GithubSection id={"github"} />
      </Wrapper>
      <Wrapper>
        <ContactSection id={"contact"} />
      </Wrapper>
    </div>
  );
}
