import BecomeTutorCTA from "../components/becomeTutor/BecomeTutorCTA";
import BecomeTutorHero from "../components/becomeTutor/BecomeTutorHero";
import EarningPlan from "../components/becomeTutor/EarningPlan";
import HowItWorks from "../components/becomeTutor/HowItWorks";
import TutorBenefits from "../components/becomeTutor/TutorBenefits";
import TutorTerms from "../components/becomeTutor/TutorTerms";


export default function BecomeTutorPage() {
    return (
      <div className="min-h-screen bg-slate-50">
        <BecomeTutorHero />
        <TutorBenefits />
        <EarningPlan />
        <HowItWorks />
        <TutorTerms />
        <BecomeTutorCTA />
      </div>
    );
  }