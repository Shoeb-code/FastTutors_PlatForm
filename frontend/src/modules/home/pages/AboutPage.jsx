import AboutHero from "../components/about/AboutHero";
import AudiencePerspectives from "../components/about/AudiencePerspectives";
import AboutMission from "../components/about/AboutMission";
import HowFastTutorsWorks from "../components/about/HowFastTutorsWorks";
import EducationGallery from "../components/about/EducationGallery";
import AboutValues from "../components/about/AboutValues";
import AboutCTA from "../components/about/AboutCTA";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <AboutHero />
      <AudiencePerspectives />
      <AboutMission />
      <HowFastTutorsWorks />
      <EducationGallery />
      <AboutValues />
      <AboutCTA />
    </div>
  );
}
