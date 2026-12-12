import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getSeoForPath } from "./seoConfig";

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
      const itemListElement = [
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
