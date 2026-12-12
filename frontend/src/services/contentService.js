import { homePageContent } from "../content/pages/homeContent";
import { findTutorsPageContent } from "../content/pages/findTutorsContent";
import { becomeTutorPageContent } from "../content/pages/becomeTutorContent";
import { recentTuitionsPageContent } from "../content/pages/recentTuitionsContent";
import { pricingPageContent } from "../content/pages/pricingContent";
import { subjectPageContent } from "../content/pages/subjectPageContent";

const LOCAL_PAGE_REGISTRY = {
  home: homePageContent,
  "find-tutors": findTutorsPageContent,
  "become-tutor": becomeTutorPageContent,
  "recent-tuitions": recentTuitionsPageContent,
  pricing: pricingPageContent,
  "subject-tuitions": subjectPageContent,
};

/**
 * Synchronous lookup for instant first paint (prevents layout shift / LCP delay)
 */
export function getPageContentSync(slug) {
  return LOCAL_PAGE_REGISTRY[slug] || null;
}

/**
 * Future-ready CMS content abstraction.
 * Currently resolves from local structured configs; later can fetch from `/api/cms/pages/${slug}`.
 */
export async function getPageContent(slug) {
  const localContent = LOCAL_PAGE_REGISTRY[slug];
  if (!localContent) {
    throw new Error(`Page content not found for slug: "${slug}"`);
  }
  return localContent;
}
