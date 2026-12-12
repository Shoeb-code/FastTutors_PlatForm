import { usePageContent } from "../../../hooks/usePageContent";
import { useAuth } from "../../../context/AuthContext";
import BecomeTutorHero from "../components/becomeTutor/BecomeTutorHero";
import EarningPlan from "../components/becomeTutor/EarningPlan";
import TutorBenefits from "../components/becomeTutor/TutorBenefits";
import HowItWorks from "../components/becomeTutor/HowItWorks";
import TutorProfilePreview from "../components/becomeTutor/TutorProfilePreview";
import WhoCanTeach from "../components/becomeTutor/WhoCanTeach";
import TrustCredibility from "../components/becomeTutor/TrustCredibility";
import BecomeTutorFAQ from "../components/becomeTutor/BecomeTutorFAQ";
import BecomeTutorCTA from "../components/becomeTutor/BecomeTutorCTA";

export default function BecomeTutorPage() {
  const { content } = usePageContent("become-tutor");
  const { user, isAuthenticated } = useAuth();
  const isTutorUser = Boolean(isAuthenticated && user?.role === "tutor");

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <BecomeTutorHero content={content?.hero} isTutorUser={isTutorUser} />
      <EarningPlan content={content?.earnings} />
      <TutorBenefits content={content?.benefits} />
      <HowItWorks content={content?.process} />
      <TutorProfilePreview
        content={content?.profilePreview}
        isTutorUser={isTutorUser}
      />
      <WhoCanTeach content={content?.categories} />
      <TrustCredibility content={content?.credibility} />
      <BecomeTutorFAQ content={content?.faqs} />
      <BecomeTutorCTA content={content?.cta} isTutorUser={isTutorUser} />
    </div>
  );
}
