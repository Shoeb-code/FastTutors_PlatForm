import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeoForPath } from "./seoConfig";
import { becomeTutorPageContent } from "../../content/pages/becomeTutorContent";
import { pricingPageContent } from "../../content/pages/pricingContent";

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

  useEffect(() => {
    const seo = getSeoForPath(pathname);

    document.title = seo.title;
    upsertMeta("name", "description", seo.description);
    upsertMeta("name", "robots", seo.robots);
    upsertCanonical(seo.canonical);

    upsertMeta("property", "og:title", seo.title);
    upsertMeta("property", "og:description", seo.description);
    upsertMeta("property", "og:url", seo.canonical);

    upsertMeta("name", "twitter:title", seo.title);
    upsertMeta("name", "twitter:description", seo.description);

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
  }, [pathname]);

  return null;
}
