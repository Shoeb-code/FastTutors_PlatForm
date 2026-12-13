import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { AlertCircle, BookOpen, RotateCcw } from "lucide-react";
import { toast } from "react-hot-toast";
import {
  getSubjectTuitions,
  getTuitionById,
  unlockContact,
} from "../service/tuitionApi.js";
import { useAuth } from "../../../context/AuthContext";
import TuitionDetailsSkeleton from "../components/tuitionDetails/TuitionDetailsSkeleton";
import TuitionDetailsHeader, {
  TuitionBreadcrumbBar,
} from "../components/tuitionDetails/TuitionDetailsHeader";
import TuitionOverviewGrid from "../components/tuitionDetails/TuitionOverviewGrid";
import TuitionSummarySidebar from "../components/tuitionDetails/TuitionSummarySidebar";
import SimilarTuitionsSection from "../components/tuitionDetails/SimilarTuitionsSection";

const SITE_URL = "https://fasttutors.in";

function upsertMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonicalLink(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function TuitionDetailsContent({ id }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const [tuition, setTuition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [unlocking, setUnlocking] = useState(false);
  const [contactUnlocked, setContactUnlocked] = useState(false);
  const [similarTuitions, setSimilarTuitions] = useState([]);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;

    const loadTuition = async () => {
      try {
        const res = await getTuitionById(id);
        if (!active) return;

        const tuitionData = res?.data?.tuition;
        if (!tuitionData) {
          setTuition(null);
          setNotFound(true);
          setApiError(null);
          setLoading(false);
          return;
        }

        const parentData = res?.data?.parent || null;
        setTuition({
          ...tuitionData,
          parent: parentData,
        });
        setContactUnlocked(Boolean(res?.data?.contactUnlocked));
        setNotFound(false);
        setApiError(null);
        setLoading(false);

        const subjectList = Array.isArray(tuitionData.subject)
          ? tuitionData.subject.filter(Boolean)
          : tuitionData.subject
          ? [String(tuitionData.subject)]
          : [];
        const primarySubject = subjectList[0];

        if (primarySubject) {
          try {
            const relatedRes = await getSubjectTuitions(
              encodeURIComponent(primarySubject),
              1,
              4
            );
            if (!active) return;
            const list = relatedRes?.data?.tuitions || [];
            setSimilarTuitions(
              list
                .filter((item) => item?._id && item._id !== tuitionData._id)
                .slice(0, 3)
            );
          } catch {
            if (active) setSimilarTuitions([]);
          }
        }
      } catch (err) {
        if (!active) return;
        const status = err?.response?.status;
        const msg =
          err?.response?.data?.message ||
          err?.message ||
          "Unable to load tuition details.";

        if (status === 404 || /not found/i.test(msg)) {
          setNotFound(true);
          setApiError(null);
        } else {
          setNotFound(false);
          setApiError(msg);
          toast.error("Unable to load tuition details.");
        }
        setTuition(null);
        setLoading(false);
      }
    };

    loadTuition();

    return () => {
      active = false;
    };
  }, [id, reloadTick]);

  const subjects = useMemo(() => {
    if (!tuition?.subject) return [];
    if (Array.isArray(tuition.subject)) {
      return tuition.subject.filter(Boolean);
    }
    return [String(tuition.subject)];
  }, [tuition]);

  const pageTitle = useMemo(() => {
    if (!tuition) return "Tuition Requirement";
    const subjectLabel = subjects.length > 0 ? subjects.join(" & ") : "Subject";
    if (!tuition.studentClass) return `${subjectLabel} Tuition Requirement`;
    const cls = String(tuition.studentClass).trim();
    const formattedCls = /^class\b/i.test(cls) ? cls : `Class ${cls}`;
    return `${formattedCls} ${subjectLabel} Tuition`;
  }, [tuition, subjects]);

  const locationText = useMemo(() => {
    const parts = [
      tuition?.address?.area,
      tuition?.address?.city,
      tuition?.address?.state,
    ].filter(Boolean);
    if (parts.length > 0) return parts.join(", ");
    return tuition?.address?.country || null;
  }, [tuition]);

  const postedDate = useMemo(() => {
    if (!tuition?.createdAt) return null;
    const parsed = new Date(tuition.createdAt);
    if (Number.isNaN(parsed.getTime())) return null;
    return parsed.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }, [tuition]);

  useEffect(() => {
    if (loading) return;

    const canonicalUrl = `${SITE_URL}/tuition/${encodeURIComponent(id || "")}`;

    if (notFound || apiError || !tuition) {
      const unavailableTitle = notFound
        ? "Tuition Requirement Not Found | FastTutors"
        : "Tuition Requirement Unavailable | FastTutors";
      const unavailableDesc =
        "This tuition requirement could not be loaded or is no longer available on FastTutors.";

      document.title = unavailableTitle;
      upsertMetaTag("name", "description", unavailableDesc);
      upsertMetaTag("name", "robots", "noindex, nofollow");
      upsertCanonicalLink(canonicalUrl);
      upsertMetaTag("property", "og:title", unavailableTitle);
      upsertMetaTag("property", "og:description", unavailableDesc);
      upsertMetaTag("property", "og:url", canonicalUrl);
      upsertMetaTag("name", "twitter:title", unavailableTitle);
      upsertMetaTag("name", "twitter:description", unavailableDesc);
      return;
    }

    const cityOrMode = tuition?.address?.city
      ? `in ${tuition.address.city}`
      : tuition?.teachingMode
      ? `(${tuition.teachingMode})`
      : "";

    const seoTitle = `${pageTitle}${cityOrMode ? ` ${cityOrMode}` : ""} | FastTutors`;

    const descParts = [
      pageTitle,
      tuition.board ? `${tuition.board} board` : null,
      tuition?.address?.city ? `in ${tuition.address.city}` : null,
      tuition.teachingMode ? `${tuition.teachingMode} mode` : null,
      tuition.classesPerWeek ? `${tuition.classesPerWeek} sessions/week` : null,
    ].filter(Boolean);
    const seoDesc = `${descParts.join(" · ")}. Review full tuition requirements, budget, and express interest on FastTutors.`;

    document.title = seoTitle;
    upsertMetaTag("name", "description", seoDesc);
    upsertMetaTag(
      "name",
      "robots",
      tuition.status === "closed" ? "noindex, follow" : "index, follow"
    );
    upsertCanonicalLink(canonicalUrl);
    upsertMetaTag("property", "og:title", seoTitle);
    upsertMetaTag("property", "og:description", seoDesc);
    upsertMetaTag("property", "og:url", canonicalUrl);
    upsertMetaTag("name", "twitter:title", seoTitle);
    upsertMetaTag("name", "twitter:description", seoDesc);

    const existingScript = document.getElementById("route-breadcrumb-ld");
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement("script");
    script.id = "route-breadcrumb-ld";
    script.type = "application/ld+json";
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: `${SITE_URL}/`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Recent Tuitions",
              item: `${SITE_URL}/recent-tuitions`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: pageTitle,
              item: canonicalUrl,
            },
          ],
        },
        {
          "@type": "WebPage",
          name: seoTitle,
          description: seoDesc,
          url: canonicalUrl,
        },
      ],
    });
    document.head.appendChild(script);
  }, [id, loading, notFound, apiError, tuition, pageTitle]);

  const handleRetry = () => {
    setLoading(true);
    setApiError(null);
    setNotFound(false);
    setReloadTick((prev) => prev + 1);
  };

  const handleExpressInterest = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to continue.");
      navigate("/login", {
        state: {
          redirectTo: location.pathname,
        },
      });
      return;
    }

    if (user?.role !== "tutor") {
      toast.error("Only registered tutors can unlock contact details.");
      return;
    }

    setUnlocking(true);
    try {
      const res = await unlockContact(id);
      toast.success(res?.message || "Contact details unlocked successfully!");
      setContactUnlocked(true);
      setTuition((prev) => ({
        ...prev,
        parent: res?.data?.parent || prev?.parent,
      }));
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Unable to unlock contact details."
      );
    } finally {
      setUnlocking(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: pageTitle,
          text: `Check out this ${pageTitle} requirement on FastTutors.`,
          url: window.location.href,
        });
      } catch {
        // User cancelled share
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        toast.success("Link copied to clipboard!");
      } catch {
        toast.error("Unable to copy link.");
      }
    }
  };

  if (loading) {
    return <TuitionDetailsSkeleton />;
  }

  if (apiError) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/60 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white text-[#B9684D]">
            <AlertCircle className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-xl font-bold tracking-tight text-[#192B3A]">
            Unable to load tuition details
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#65717C]">
            {apiError}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              <span>Try Again</span>
            </button>
            <Link
              to="/recent-tuitions"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E6E2DA] bg-white px-5 py-2.5 text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]"
            >
              Browse Recent Tuitions
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (notFound || !tuition) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/60 p-8 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white text-[#192B3A]">
            <BookOpen className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-xl font-bold tracking-tight text-[#192B3A]">
            Tuition Requirement Not Found
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#65717C]">
            This tuition requirement may have been filled, closed, or removed.
          </p>
          <Link
            to="/recent-tuitions"
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#192B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D]"
          >
            Back to Recent Tuitions
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <TuitionBreadcrumbBar onShare={handleShare} />

        <div className="grid grid-cols-1 gap-y-6 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-x-10 lg:gap-y-0 xl:grid-cols-[minmax(0,1fr)_370px] xl:gap-x-12">
          <div className="order-1 min-w-0 lg:col-start-1 lg:row-start-1">
            <TuitionDetailsHeader
              tuition={tuition}
              title={pageTitle}
              subjects={subjects}
              locationText={locationText}
              postedDate={postedDate}
            />
          </div>

          <div className="order-2 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <TuitionSummarySidebar
              tuition={tuition}
              subjects={subjects}
              locationText={locationText}
              unlocking={unlocking}
              contactUnlocked={contactUnlocked}
              onExpressInterest={handleExpressInterest}
            />
          </div>

          <div className="order-3 min-w-0 lg:col-start-1 lg:row-start-2">
            <TuitionOverviewGrid
              tuition={tuition}
              subjects={subjects}
              locationText={locationText}
              contactUnlocked={contactUnlocked}
            />
          </div>
        </div>

        <SimilarTuitionsSection tuitions={similarTuitions} />
      </div>
    </main>
  );
}

export default function TuitionDetailsPage() {
  const { id } = useParams();
  return <TuitionDetailsContent key={id || "default"} id={id} />;
}
