import AchievementSection from "../components/homepage/AchievementSection";
import CitiesSection from "../components/homepage/CitiesSection";
import HeroSection from "../components/homepage/HeroSection";
import ModernTestimonials from "../components/homepage/ModernTestimonials";
import TestimonialsSection from "../components/homepage/TestimonialsSection";
import WhyChooseSection from "../components/homepage/WhyChooseSection";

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