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
    <main className="min-h-screen bg-slate-50 overflow-hidden">
      
      {/* HERO SECTION */}
      <AboutHero />

      {/* CORE MISSION STATEMENT (UPDATED WITH PADDING CONTAINER) */}
      <section className="bg-white py-14 sm:py-20 md:py-24 border-b border-slate-100">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <AboutMission />
        </div>
      </section>

      {/* STAKEHOLDER BENEFIT CHIPS (DUAL-GRID) */}
      <section className="py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24">
          <ParentBenefits />
          
          <div className="border-t border-slate-200/60 my-6" />
          
          <TutorBenefits />
        </div>
      </section>

      {/* PLATFORM ARCHITECTURE / HOW IT WORKS */}
      <section className="bg-white py-14 sm:py-20 md:py-24 border-y border-slate-200/60 shadow-inner">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <HowFastTutorsWorks />
        </div>
      </section>

      {/* TRUST, VERIFICATION & SAFETY LAYERS */}
      <section className="py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <TrustSafety />
        </div>
      </section>

      {/* FUTURE VISION MATRIX */}
      <section className="bg-slate-900 text-white py-14 sm:py-20 md:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <VisionSection />
        </div>
      </section>

      {/* FINAL ENGAGEMENT CONVERSION CALL TO ACTION */}
      <AboutCTA />
      
    </main>
  );
}