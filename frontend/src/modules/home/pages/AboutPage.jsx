// src/modules/home/pages/AboutPage.jsx

import AboutCTA from "../components/about/AboutCTA";
import AboutHero from "../components/about/AboutHero";
import AboutMission from "../components/about/AboutMission";
import HowFastTutorsWorks from "../components/about/HowFastTutorsWorks";
import ParentBenefits from "../components/about/ParentBenefits";
import TrustSafety from "../components/about/TrustSafety";
import TutorBenefits from "../components/about/TutorBenefits";
import VisionSection from "../components/about/VisionSection";




export default function AboutPage() {

  return (
    <main className="bg-slate-50">

      {/* Hero */}
      <AboutHero />

      {/* Mission */}
      <AboutMission />

      {/* Parents */}
      <ParentBenefits />

      {/* Tutors */}
      <TutorBenefits />

      {/* How Platform Works */}
      <HowFastTutorsWorks />

      {/* Trust */}
      <TrustSafety />

      {/* Vision */}
      <VisionSection />

      {/* CTA */}
      <AboutCTA />
    </main>
  );
}