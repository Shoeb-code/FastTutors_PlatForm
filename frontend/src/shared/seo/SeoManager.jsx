import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeoForPath } from "./seoConfig";
import { becomeTutorPageContent } from "../../content/pages/becomeTutorContent";
import { pricingPageContent } from "../../content/pages/pricingContent";
import { getPageContent } from "../../services/contentService";
import { useCmsBootstrap } from "../../hooks/useCmsBootstrap";

const STATIC_ROUTE_SLUG_MAP = {
  "/": "home",
  "/about": "about",
  "/find-tutors": "find-tutors",
  "/become-tutor": "become-tutor",
  "/recent-tuitions": "recent-tuitions",
  "/pricing": "pricing",
  "/parent-plans": "pricing",
  "/post-tuition": "post-tuition",
  "/tutors/city": "tutors-by-city",
  "/parent-login": "parent-login",
};

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function SeoManager() {
  const { pathname } = useLocation();
  const cmsBootstrap = useCmsBootstrap();

  useEffect(() => {
    let active = true;
    const seo = getSeoForPath(pathname);
    const globalSettings = cmsBootstrap?.settings;

    const applyHeadTags = (resolvedSeo) => {
      document.title =
        resolvedSeo.title ||
        globalSettings?.defaultSeoTitle ||
        seo.title;
      upsertMeta(
        "name",
        "description",
        resolvedSeo.description ||
          globalSettings?.defaultMetaDescription ||
          seo.description
      );
      upsertMeta("name", "robots", resolvedSeo.robots || seo.robots);
      upsertCanonical(resolvedSeo.canonical || seo.canonical);

      upsertMeta("property", "og:title", resolvedSeo.ogTitle || resolvedSeo.title || seo.title);
      upsertMeta(
        "property",
        "og:description",
        resolvedSeo.ogDescription || resolvedSeo.description || seo.description
      );
      upsertMeta("property", "og:url", resolvedSeo.canonical || seo.canonical);
      if (resolvedSeo.ogImage || globalSettings?.defaultOgImage) {
        upsertMeta(
          "property",
          "og:image",
          resolvedSeo.ogImage || globalSettings?.defaultOgImage
        );
      }

      upsertMeta("name", "twitter:title", resolvedSeo.ogTitle || resolvedSeo.title || seo.title);
      upsertMeta(
        "name",
        "twitter:description",
        resolvedSeo.ogDescription || resolvedSeo.description || seo.description
      );
    };

    applyHeadTags(seo);

    const cmsSlug = STATIC_ROUTE_SLUG_MAP[pathname];
    if (cmsSlug) {
      getPageContent(cmsSlug)
        .then((pageData) => {
          if (!active || !pageData?.seo) return;
          applyHeadTags({
            title: pageData.seo.title || seo.title,
            description: pageData.seo.description || seo.description,
            canonical: pageData.seo.canonicalUrl || seo.canonical,
            ogTitle: pageData.seo.ogTitle || pageData.seo.title || seo.title,
            ogDescription:
              pageData.seo.ogDescription ||
              pageData.seo.description ||
              seo.description,
            ogImage: pageData.seo.ogImage || "",
            robots: pageData.seo.noIndex ? "noindex, nofollow" : seo.robots,
          });
        })
        .catch(() => {});
    }

    // BreadcrumbList JSON-LD for non-home public pages
    const existingScript = document.getElementById("route-breadcrumb-ld");
    if (existingScript) {
      existingScript.remove();
    }

    if (pathname !== "/" && seo.robots.startsWith("index")) {
      const segments = pathname.split("/").filter(Boolean);
      const isTuitionDetail = pathname.startsWith("/tuition/");
      const isCityDirectory =
        pathname === "/tutors/city" ||
        pathname === "/tutors-by-city" ||
        pathname === "/cities" ||
        pathname.startsWith("/tutors/city/");
      const isTutorProfile =
        !isCityDirectory &&
        (pathname.startsWith("/tutors/") || pathname.startsWith("/tutor/"));
      const itemListElement = isTuitionDetail
        ? [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://fasttutors.in/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Recent Tuitions",
              item: "https://fasttutors.in/recent-tuitions",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Tuition Details",
              item: seo.canonical,
            },
          ]
        : isCityDirectory
        ? [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://fasttutors.in/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Find Tutors",
              item: "https://fasttutors.in/find-tutors",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Tutors by City",
              item: seo.canonical,
            },
          ]
        : isTutorProfile
        ? [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://fasttutors.in/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Find Tutors",
              item: "https://fasttutors.in/find-tutors",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Tutor Profile",
              item: seo.canonical,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://fasttutors.in/",
            },
            ...segments.map((seg, idx) => ({
              "@type": "ListItem",
              position: idx + 2,
              name: seg
                .replace(/-/g, " ")
                .replace(/\b\w/g, (c) => c.toUpperCase()),
              item: `https://fasttutors.in/${segments.slice(0, idx + 1).join("/")}`,
            })),
          ];

      const script = document.createElement("script");
      script.id = "route-breadcrumb-ld";
      script.type = "application/ld+json";
      const graph = [
        {
          "@type": "BreadcrumbList",
          itemListElement,
        },
      ];

      if (pathname === "/about") {
        graph.push({
          "@type": "AboutPage",
          name: seo.title,
          description: seo.description,
          url: seo.canonical,
          mainEntity: {
            "@type": "Organization",
            name: "FastTutors",
            url: "https://fasttutors.in/",
            logo: "https://fasttutors.in/favicon.svg",
          },
        });
      } else if (
        pathname === "/find-tutors" ||
        pathname === "/recent-tuitions" ||
        pathname === "/tutors/city" ||
        pathname === "/tutors-by-city" ||
        pathname === "/cities" ||
        pathname.startsWith("/tutors/city/") ||
        pathname.startsWith("/subject/") ||
        pathname.startsWith("/tuition/") ||
        pathname.startsWith("/tutors/") ||
        pathname.startsWith("/tutor/")
      ) {
        graph.push({
          "@type": "WebPage",
          name: seo.title,
          description: seo.description,
          url: seo.canonical,
        });
      } else if (pathname === "/become-tutor") {
        graph.push({
          "@type": "WebPage",
          name: seo.title,
          description: seo.description,
          url: seo.canonical,
        });
        graph.push({
          "@type": "FAQPage",
          mainEntity: (becomeTutorPageContent.faqs?.items || []).map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        });
      } else if (pathname === "/pricing" || pathname === "/parent-plans") {
        graph.push({
          "@type": "WebPage",
          name: seo.title,
          description: seo.description,
          url: seo.canonical,
        });
        graph.push({
          "@type": "FAQPage",
          mainEntity: (pricingPageContent.faqs?.items || []).map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        });
      }

      script.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@graph": graph,
      });
      document.head.appendChild(script);
    }

    return () => {
      active = false;
    };
  }, [pathname, cmsBootstrap]);

  return null;
}
