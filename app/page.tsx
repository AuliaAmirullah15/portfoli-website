import { AskSection } from "@/components/ask/ask-section";
import { Experience } from "@/components/experience/experience";
import { ProfileCard } from "@/components/profile-card";
import { SelectedWork } from "@/components/selected-work/selected-work";

export default function Home() {
  return (
    <main id="main-content">
      <ProfileCard />
      <SelectedWork />
      <Experience />
      <AskSection />
    </main>
  );
}
