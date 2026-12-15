import api from "./api.js";
import { homePageContent } from "../content/pages/homeContent";
import { findTutorsPageContent } from "../content/pages/findTutorsContent";
import { becomeTutorPageContent } from "../content/pages/becomeTutorContent";
import { recentTuitionsPageContent } from "../content/pages/recentTuitionsContent";
import { pricingPageContent } from "../content/pages/pricingContent";
import { subjectPageContent } from "../content/pages/subjectPageContent";
import { tutorProfileContent } from "../content/pages/tutorProfileContent";
import { cityTutorsContent } from "../content/pages/cityTutorsContent";
import { parentLoginContent } from "../content/pages/parentLoginContent";
import { aboutPageContent } from "../content/pages/aboutContent";

const LOCAL_PAGE_REGISTRY = {
  home: homePageContent,
  about: aboutPageContent,
  "find-tutors": findTutorsPageContent,
  "become-tutor": becomeTutorPageContent,
  "recent-tuitions": recentTuitionsPageContent,
  pricing: pricingPageContent,
  "subject-tuitions": subjectPageContent,
  "tutor-profile": tutorProfileContent,
  "tutors-by-city": cityTutorsContent,
  "parent-login": parentLoginContent,
};

const pageCache = new Map();

function mergePublishedWithLocal(slug, localContent, cmsData) {
  if (!cmsData) return localContent;
  const base = localContent || {};

  // Merge homepage / section-based pages cleanly, preserving local assets when omitted in CMS
  let mergedSections = base.sections;
  if (Array.isArray(cmsData.sections) && cmsData.sections.length > 0) {
    const localSections = Array.isArray(base.sections) ? base.sections : [];
    mergedSections = cmsData.sections.map((cmsSec) => {
      const localMatch = localSections.find(
        (ls) => ls.id === cmsSec.sectionId || ls.type === cmsSec.type
      );
      return {
        ...cmsSec,
        id: cmsSec.sectionId || localMatch?.id,
        content: localMatch
          ? { ...localMatch.content, ...(cmsSec.content || {}) }
          : cmsSec.content || {},
      };
    });
  }

  // Merge structured page contentPayload cleanly
  const payload = cmsData.contentPayload || {};
  const merged = {
    ...base,
    ...payload,
    page: slug,
    seo: {
      ...(base.seo || {}),
      ...(cmsData.seo || {}),
    },
    ...(mergedSections ? { sections: mergedSections } : {}),
  };

  // Merge nested structured sections shallowly so unspecified subkeys stay intact
  for (const key of Object.keys(payload)) {
    if (
      payload[key] &&
      typeof payload[key] === "object" &&
      !Array.isArray(payload[key]) &&
      base[key] &&
      typeof base[key] === "object"
    ) {
      merged[key] = { ...base[key], ...payload[key] };
    }
  }

  // Apply published FAQs from FAQ Manager when assigned to this slug
  if (Array.isArray(cmsData.faqs) && cmsData.faqs.length > 0) {
    merged.faqs = {
      ...(merged.faqs || { eyebrow: "FAQ", title: "Frequently asked questions." }),
      items: cmsData.faqs,
    };
  }

  return merged;
}

/**
 * Synchronous lookup for instant first paint (prevents layout shift / LCP delay)
 */
export function getPageContentSync(slug) {
  if (pageCache.has(slug)) {
    return pageCache.get(slug);
  }
  return LOCAL_PAGE_REGISTRY[slug] || null;
}

/**
 * Fetches published CMS content from `/api/public/cms/pages/:slug` and merges over local defaults.
 * Draft content is never exposed here because the public endpoint only serves published snapshots.
 */
export async function getPageContent(slug) {
  const localContent = LOCAL_PAGE_REGISTRY[slug] || null;

  if (pageCache.has(slug)) {
    return pageCache.get(slug);
  }

  try {
    const res = await api.get(`/public/cms/pages/${encodeURIComponent(slug)}`);
    const cmsData = res.data?.data;
    const merged = mergePublishedWithLocal(slug, localContent, cmsData);
    if (merged) {
      pageCache.set(slug, merged);
      return merged;
    }
  } catch {
    // Graceful fallback to local defaults if page isn't published or offline
  }

  if (!localContent) {
    throw new Error(`Page content not found for slug: "${slug}"`);
  }
  return localContent;
}
