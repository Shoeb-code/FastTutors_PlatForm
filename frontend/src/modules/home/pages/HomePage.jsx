import AchievementSection from "../components/AchievementSection";
import CitiesSection from "../components/CitiesSection";
import HeroSection from "../components/HeroSection";
import ModernTestimonials from "../components/ModernTestimonials";
import TestimonialsSection from "../components/TestimonialsSection";
import WhyChooseSection from "../components/WhyChooseSection";

export default function HomePage() {
    return (
      <div>
        <HeroSection />
        <TestimonialsSection />
        <WhyChooseSection />
        <AchievementSection />
        <ModernTestimonials />
        <CitiesSection />
      </div>
    );
  }