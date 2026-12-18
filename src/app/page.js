import { HeroSection } from "@/components/sections/HeroSection";
import { WritingsSection } from "@/components/sections/WritingsSection";

export default function Home() {
  return (
    <div className="flex flex-col w-full gap-20">
      <HeroSection id={"home"}/>
      <WritingsSection id={"Writings"} />
    </div>
  );
}
