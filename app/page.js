import VideoIntro from "../components/VideoIntro/VideoIntro";
import AboutSummary from "../components/AboutSummary/AboutSummary";
import SkillsDashboard from "../components/SkillsDashboard/SkillsDashboard";
import ExperienceTimeline from "../components/ExperienceTimeline/ExperienceTimeline";
import CredentialsAndAwards from "../components/CredentialsAndAwards/CredentialsAndAwards";

export default function Home() {
  return (
    <main>
      <VideoIntro />
      <div id="next-section">
        <AboutSummary />
      </div>
      <SkillsDashboard />
      <ExperienceTimeline />
      <CredentialsAndAwards />
    </main>
  );
}
