import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";
import { getAllTutorsApi, getTutorByIdApi } from "../service/tuitionApi";
import { usePageContent } from "../../../hooks/usePageContent";
import TutorProfilePageSkeleton from "../components/tutorProfile/TutorProfilePageSkeleton";
import TutorProfileHero from "../components/tutorProfile/TutorProfileHero";
import TutorSectionNav from "../components/tutorProfile/TutorSectionNav";
import TutorOverviewSection from "../components/tutorProfile/TutorOverviewSection";
import TutorSubjectsSection from "../components/tutorProfile/TutorSubjectsSection";
import TutorCredentialsSection from "../components/tutorProfile/TutorCredentialsSection";
import TutorPreferencesSection from "../components/tutorProfile/TutorPreferencesSection";
import TutorReviewsSection from "../components/tutorProfile/TutorReviewsSection";
import TutorContactCTA from "../components/tutorProfile/TutorContactCTA";
import SimilarTutorsSection from "../components/tutorProfile/SimilarTutorsSection";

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

function TutorProfileContent({ id }) {
  const navigate = useNavigate();
  const { content: cms } = usePageContent("tutor-profile");

  const [tutor, setTutor] = useState(null);
  const [similarTutors, setSimilarTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [apiError, setApiError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);
  const [contactModalOpen, setContactModalOpen] = useState(false);

  useEffect(() => {
    let active = true;

    const loadTutor = async () => {
      if (!id) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      try {
        const response = await getTutorByIdApi(id);
        if (!active) return;

        const tutorData =
          response?.data?.tutor ||
          response?.tutor ||
          (response?.data?._id ? response.data : null) ||
          (response?._id ? response : null);

        if (!tutorData) {
          setTutor(null);
          setNotFound(true);
          setApiError(null);
          setLoading(false);
          return;
        }

        setTutor(tutorData);
        setNotFound(false);
        setApiError(null);
        setLoading(false);

        const primarySubject = Array.isArray(tutorData.subjects)
          ? tutorData.subjects.find(Boolean)
          : null;

        try {
          let candidatesRes = await getAllTutorsApi({
            page: 1,
            limit: 6,
            ...(primarySubject ? { subject: primarySubject } : {}),
          });
          if (!active) return;

          let list = (candidatesRes?.tutors || candidatesRes?.data?.tutors || []).filter(
            (item) => item?._id && item._id !== tutorData._id
          );

          if (list.length === 0 && primarySubject) {
            candidatesRes = await getAllTutorsApi({ page: 1, limit: 4 });
            if (!active) return;
            list = (candidatesRes?.tutors || candidatesRes?.data?.tutors || []).filter(
              (item) => item?._id && item._id !== tutorData._id
            );
          }

          setSimilarTutors(list.slice(0, 3));
        } catch {
          if (active) setSimilarTutors([]);
        }
      } catch (err) {
        if (!active) return;
        const status = err?.response?.status;
        const msg =
          err?.response?.data?.message ||
          err?.message ||
          "Unable to load tutor profile.";

        if (status === 404 || /not found/i.test(msg)) {
          setNotFound(true);
          setApiError(null);
        } else {
          setNotFound(false);
          setApiError(msg);
        }
        setTutor(null);
        setLoading(false);
      }
    };

    loadTutor();

    return () => {
      active = false;
    };
  }, [id, reloadTick]);

  useEffect(() => {
    if (loading) return;

    const canonicalUrl = `${SITE_URL}/tutors/${encodeURIComponent(id || "")}`;

    if (notFound || apiError || !tutor) {
      const title = notFound
        ? "Tutor Profile Not Found | FastTutors"
        : "Tutor Profile Unavailable | FastTutors";
      const desc =
        "This tutor profile could not be loaded or is no longer available on FastTutors.";

      document.title = title;
      upsertMetaTag("name", "description", desc);
      upsertMetaTag("name", "robots", "noindex, nofollow");
      upsertCanonicalLink(canonicalUrl);
      upsertMetaTag("property", "og:title", title);
      upsertMetaTag("property", "og:description", desc);
      upsertMetaTag("property", "og:url", canonicalUrl);
      upsertMetaTag("name", "twitter:title", title);
      upsertMetaTag("name", "twitter:description", desc);
      return;
    }

    const tutorName = tutor?.userId?.name || tutor?.name || "Tutor";
    const subjects = Array.isArray(tutor?.subjects)
      ? tutor.subjects.filter(Boolean).slice(0, 3)
      : [];
    const city = tutor?.location?.city?.trim();

    const subjectPart = subjects.length > 0 ? `${subjects.join(", ")} ` : "";
    const locationPart = city ? ` in ${city}` : "";
    const seoTitle = `${tutorName} – ${subjectPart}Tutor${locationPart} | FastTutors`;

    const seoDesc = `Explore ${tutorName}'s teaching profile on FastTutors. View qualifications, experience, subjects, teaching preferences, and tuition fees.`;
    const isIndexable = tutor?.status !== "blocked";

    document.title = seoTitle;
    upsertMetaTag("name", "description", seoDesc);
    upsertMetaTag("name", "robots", isIndexable ? "index, follow" : "noindex, nofollow");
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

    if (isIndexable) {
      const personEntity = {
        "@type": "Person",
        name: tutorName,
        url: canonicalUrl,
        ...(tutor?.bio?.trim() ? { description: tutor.bio.trim() } : {}),
        ...(tutor?.profilePhoto ? { image: tutor.profilePhoto } : {}),
        ...(subjects.length > 0 ? { knowsAbout: subjects } : {}),
        ...(city || tutor?.location?.state || tutor?.location?.country
          ? {
              address: {
                "@type": "PostalAddress",
                ...(city ? { addressLocality: city } : {}),
                ...(tutor?.location?.state
                  ? { addressRegion: tutor.location.state }
                  : {}),
                ...(tutor?.location?.country
                  ? { addressCountry: tutor.location.country }
                  : {}),
              },
            }
          : {}),
      };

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
                name: "Find Tutors",
                item: `${SITE_URL}/find-tutors`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: tutorName,
                item: canonicalUrl,
              },
            ],
          },
          {
            "@type": "ProfilePage",
            name: seoTitle,
            description: seoDesc,
            url: canonicalUrl,
            mainEntity: personEntity,
          },
        ],
      });
      document.head.appendChild(script);
    }
  }, [id, loading, notFound, apiError, tutor]);

  const handleRetry = () => {
    setLoading(true);
    setApiError(null);
    setNotFound(false);
    setReloadTick((prev) => prev + 1);
  };

  if (loading) {
    return <TutorProfilePageSkeleton />;
  }

  if (apiError || notFound || !tutor) {
    const isError = Boolean(apiError);
    const statesCopy = cms?.states || {};

    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/60 p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E6E2DA] bg-white text-[#B9684D]">
            <AlertCircle className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-xl font-bold tracking-tight text-[#192B3A]">
            {isError
              ? statesCopy.errorTitle || "Unable to Load Tutor Profile"
              : statesCopy.notFoundTitle || "Tutor Profile Not Found"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#65717C]">
            {isError
              ? apiError
              : statesCopy.notFoundDescription ||
                "This tutor profile could not be found or may no longer be available."}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#E6E2DA] bg-white px-4 py-2.5 text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Go Back</span>
            </button>
            {isError ? (
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>{statesCopy.retryLabel || "Try Again"}</span>
              </button>
            ) : (
              <Link
                to="/find-tutors"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-[#192B3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D]"
              >
                {statesCopy.browseLabel || "Browse Find Tutors"}
              </Link>
            )}
          </div>
        </div>
      </main>
    );
  }

  const sectionCopy = cms?.sections || {};

  return (
    <main className="min-h-screen overflow-x-clip bg-white pb-20">
      <TutorProfileHero
        tutor={tutor}
        breadcrumbs={cms?.breadcrumbs}
        contactModalOpen={contactModalOpen}
        setContactModalOpen={setContactModalOpen}
      />

      <TutorSectionNav />

      <div className="profile-page-container space-y-8 pt-8 lg:pt-10">
        <TutorOverviewSection tutor={tutor} sectionCopy={sectionCopy} />

        <TutorSubjectsSection tutor={tutor} sectionCopy={sectionCopy} />

        <TutorCredentialsSection tutor={tutor} sectionCopy={sectionCopy} />

        <TutorPreferencesSection
          tutor={tutor}
          sectionCopy={sectionCopy}
          onContactClick={() => setContactModalOpen(true)}
        />

        <TutorReviewsSection tutor={tutor} sectionCopy={sectionCopy} />

        <TutorContactCTA
          ctaCopy={cms?.contactCta}
          onContactClick={() => setContactModalOpen(true)}
        />

        <SimilarTutorsSection
          tutors={similarTutors}
          title={sectionCopy.similarTitle}
        />
      </div>
    </main>
  );
}

export default function TutorProfilePage() {
  const { id } = useParams();
  return <TutorProfileContent key={id || "default"} id={id} />;
}
