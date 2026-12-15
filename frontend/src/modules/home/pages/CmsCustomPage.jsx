import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../../services/api.js";
import SectionRenderer from "../../../components/sections/SectionRenderer.jsx";
import { CmsFaqSection } from "../../../components/sections/CmsCustomSection.jsx";

export default function CmsCustomPage() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loadedSlug, setLoadedSlug] = useState(null);
  const [notFound, setNotFound] = useState(false);

  const loading = loadedSlug !== slug;

  useEffect(() => {
    let active = true;

    api
      .get(`/public/cms/pages/${encodeURIComponent(slug || "")}`)
      .then((res) => {
        if (!active) return;
        const data = res.data?.data;
        if (!data) {
          setNotFound(true);
          setPage(null);
          return;
        }
        setNotFound(false);
        setPage(data);

        if (data.seo?.title || data.title) {
          document.title = data.seo?.title || `${data.title} | FastTutors`;
        }
        if (data.seo?.description) {
          const desc = document.head.querySelector('meta[name="description"]');
          if (desc) desc.setAttribute("content", data.seo.description);
        }
        if (data.seo?.noIndex) {
          const robots = document.head.querySelector('meta[name="robots"]');
          if (robots) robots.setAttribute("content", "noindex, nofollow");
        }
      })
      .catch(() => {
        if (!active) return;
        setNotFound(true);
        setPage(null);
      })
      .finally(() => {
        if (active) setLoadedSlug(slug);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <div className="min-h-[60vh] bg-white" aria-busy="true" />;
  }

  if (notFound || !page) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center bg-white px-4 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
          404 · NOT FOUND
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#192B3A]">
          This page is unavailable.
        </h1>
        <p className="mt-2 max-w-md text-sm text-[#65717C]">
          The page you are looking for may not exist or has not been published yet.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex h-11 items-center rounded-xl bg-[#192B3A] px-5 text-sm font-semibold text-white hover:bg-[#B9684D]"
        >
          Back to Homepage
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#192B3A] overflow-x-hidden">
      <SectionRenderer sections={page.sections || []} />
      {Array.isArray(page.faqs) && page.faqs.length > 0 && (
        <CmsFaqSection
          theme="white"
          content={{
            eyebrow: "QUESTIONS",
            title: "Frequently asked questions.",
            items: page.faqs,
          }}
        />
      )}
    </div>
  );
}
