import HeroDiscovery from "./HeroDiscovery/HeroDiscovery";
import SubjectDiscovery from "./SubjectDiscovery/SubjectDiscovery";
import ParentShowcase from "./ParentShowcase/ParentShowcase";
import TeacherShowcase from "./TeacherShowcase/TeacherShowcase";
import HowItWorks from "./HowItWorks/HowItWorks";
import FeatureShowcase from "./FeatureShowcase/FeatureShowcase";
import LearningGallery from "./LearningGallery/LearningGallery";
import FinalCTA from "./FinalCTA/FinalCTA";
import {
  CmsCtaSection,
  CmsFaqSection,
  CmsFeaturesSection,
  CmsHeroSection,
  CmsImageGallerySection,
  CmsImageTextSection,
  CmsRichTextSection,
} from "./CmsCustomSection";

const sectionRegistry = {
  "hero-discovery": HeroDiscovery,
  "subject-discovery": SubjectDiscovery,
  "parent-showcase": ParentShowcase,
  "teacher-showcase": TeacherShowcase,
  "how-it-works": HowItWorks,
  "feature-showcase": FeatureShowcase,
  "learning-gallery": LearningGallery,
  "final-cta": FinalCTA,
  hero: CmsHeroSection,
  "image-text": CmsImageTextSection,
  features: CmsFeaturesSection,
  cta: CmsCtaSection,
  faq: CmsFaqSection,
  "rich-text": CmsRichTextSection,
  "image-gallery": CmsImageGallerySection,
};

export default function SectionRenderer({ sections = [] }) {
  if (!Array.isArray(sections)) return null;

  const activeSections = sections
    .filter((section) => section && section.enabled !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <>
      {activeSections.map((section) => {
        const Component = sectionRegistry[section.type];
        if (!Component) {
          return null;
        }
        const key = section.id || section.sectionId || `${section.type}-${section.order}`;
        return (
          <Component
            key={key}
            id={key}
            theme={section.theme}
            content={section.content}
          />
        );
      })}
    </>
  );
}
