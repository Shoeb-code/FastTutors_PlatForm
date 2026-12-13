import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  BadgeCheck,
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  Globe,
  Laptop,
  MapPin,
  Phone,
  Share2,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../../../../context/AuthContext.jsx";
import ShareModal from "../../../../shared/components/ShareModal.jsx";
import ParentLoginModal from "../../../../shared/components/ParentLoginModal.jsx";
import UnlockTutorContactModal from "../../../parent/components/UnlockTutorContactModal.jsx";
import {
  addTutorToCart,
  isTutorSaved,
  removeTutorFromCart,
} from "../../../../shared/utils/cartManager.js";
import {
  Certificate3D,
  EducationCap3D,
  ExperienceTrophy3D,
  LocationPin3D,
  SubjectsBook3D,
  TeachingLaptop3D,
} from "./TutorProfile3DIcons";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function TutorProfileHero({
  tutor = {},
  breadcrumbs,
  contactModalOpen,
  setContactModalOpen,
}) {
  const { user, isAuthenticated } = useAuth();
  const [shareOpen, setShareOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [bioExpanded, setBioExpanded] = useState(false);

  const tutorId = tutor?._id || tutor?.id;
  const tutorName = tutor?.userId?.name || tutor?.name || "Tutor Profile";
  const headline = tutor?.headline?.trim();
  const bio = tutor?.bio?.trim() || "";
  const isLongBio = bio.length > 180;
  const isVerified = Boolean(tutor?.isVerified);
  const hourlyRate = Number(tutor?.pricing?.hourlyRate || 0);
  const monthlyRate = Number(tutor?.pricing?.monthlyRate || 0);
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);
  const experience = Number(tutor?.experience || 0);
  const averageRating = Number(tutor?.averageRating || 0);
  const totalReviews = Number(tutor?.totalReviews || 0);

  const subjects = Array.isArray(tutor?.subjects)
    ? tutor.subjects.filter(Boolean)
    : [];
  const teachingModes = Array.isArray(tutor?.teachingModes)
    ? tutor.teachingModes.filter(Boolean)
    : [];
  const classes = Array.isArray(tutor?.classes)
    ? tutor.classes.filter(Boolean)
    : [];
  const expertise = Array.isArray(tutor?.expertise)
    ? tutor.expertise.filter(Boolean)
    : [];
  const languages = Array.isArray(tutor?.languages)
    ? tutor.languages.filter(Boolean)
    : typeof tutor?.languages === "string"
    ? tutor.languages
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean)
    : [];

  const educationList = Array.isArray(tutor?.education)
    ? tutor.education.filter((e) => e?.degree || e?.institution)
    : [];
  const highestQualification =
    educationList.length > 0
      ? [educationList[0].degree, educationList[0].specialization]
          .filter(Boolean)
          .join(" in ")
      : null;
  const highestInstitution =
    educationList.length > 0 ? educationList[0].institution : null;

  const workList = Array.isArray(tutor?.workExperience)
    ? tutor.workExperience.filter(
        (w) => Boolean(w?.organization?.trim()) || Boolean(w?.role?.trim())
      )
    : [];
  const latestWorkSummary =
    workList.length > 0
      ? [workList[0].role, workList[0].organization].filter(Boolean).join(" · ")
      : null;

  const areasList = Array.isArray(tutor?.location?.areas)
    ? tutor.location.areas.filter(Boolean)
    : [];
  const locationParts = [
    ...areasList,
    tutor?.location?.city,
    tutor?.location?.state,
  ].filter(Boolean);
  const locationText =
    locationParts.length > 0
      ? locationParts.join(", ")
      : tutor?.location?.country || "";

  useEffect(() => {
    const parentId = user?._id || user?.id;
    const syncSaved = () => {
      if (tutorId) {
        setSaved(isTutorSaved(tutorId, null, parentId));
      }
    };
    syncSaved();
    window.addEventListener("fasttutors_cart_updated", syncSaved);
    return () => window.removeEventListener("fasttutors_cart_updated", syncSaved);
  }, [tutorId, user]);

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${tutorName} - FastTutors`,
          text: `Check out ${tutorName}'s tutor profile on FastTutors`,
          url: window.location.href,
        })
        .catch(() => setShareOpen(true));
    } else {
      setShareOpen(true);
    }
  };

  const handleShortlist = async () => {
    if (!isAuthenticated || user?.role !== "parent") {
      setLoginModalOpen(true);
      return;
    }
    const parentId = user?._id || user?.id;
    if (saved) {
      await removeTutorFromCart(tutorId, true, parentId);
      setSaved(false);
      toast.success(`${tutorName} removed from your shortlist`);
    } else {
      await addTutorToCart(tutor, true, parentId);
      setSaved(true);
      toast.success(`${tutorName} added to your shortlist`);
    }
  };

  const handleLoginSuccess = async (parent) => {
    const parentId = parent?._id || parent?.id;
    await addTutorToCart(tutor, true, parentId);
    setSaved(true);
    toast.success(`Welcome ${parent?.name || ""}! ${tutorName} added to your shortlist.`);
  };

  const handleContactClick = () => {
    setContactModalOpen(true);
  };

  const primaryPrice =
    hourlyRate > 0
      ? { amount: `₹${hourlyRate.toLocaleString("en-IN")}`, unit: "/ hour" }
      : monthlyRate > 0
      ? { amount: `₹${monthlyRate.toLocaleString("en-IN")}`, unit: "/ month" }
      : { amount: "Fee on Request", unit: null };

  const underPhotoItems = [
    experience > 0 && {
      key: "exp",
      icon: ExperienceTrophy3D,
      label: "Teaching Experience",
      value: `${experience}+ Years${latestWorkSummary ? ` · ${latestWorkSummary}` : ""}`,
    },
    highestQualification && {
      key: "qual",
      icon: Certificate3D,
      label: "Qualification",
      value: highestInstitution
        ? `${highestQualification}, ${highestInstitution}`
        : highestQualification,
    },
    languages.length > 0 && {
      key: "lang",
      icon: SubjectsBook3D,
      label: "Languages",
      value: languages.join(", "),
    },
  ].filter(Boolean);

  const middleDetailItems = [
    classes.length > 0 && {
      key: "classes",
      icon: EducationCap3D,
      label: "Classes & Levels",
      value: classes.join(", "),
    },
    expertise.length > 0 && {
      key: "expertise",
      icon: SubjectsBook3D,
      label: "Boards & Highlights",
      value: expertise.join(", "),
    },
    teachingModes.length > 0 && {
      key: "modes",
      icon: TeachingLaptop3D,
      label: "Teaching Preferences",
      value: teachingModes
        .map((m) => m.charAt(0).toUpperCase() + m.slice(1))
        .join(", "),
    },
    (areasList.length > 0 || tutor?.location?.pincode) && {
      key: "areas",
      icon: LocationPin3D,
      label: "Preferred Areas",
      value: [
        ...areasList,
        tutor?.location?.city,
        tutor?.location?.pincode ? `(${tutor.location.pincode})` : null,
      ]
        .filter(Boolean)
        .join(", "),
    },
  ].filter(Boolean);

  return (
    <>
      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        tutorName={tutorName}
        profileUrl={window.location.href}
      />

      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
        tutorName={tutorName}
      />

      <UnlockTutorContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        tutor={tutor}
      />

      <section
        aria-label="Tutor profile overview"
        className="border-b border-slate-200/80 bg-white pt-6 pb-10 sm:pt-8 sm:pb-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-500 sm:text-sm">
              <li>
                <Link to="/" className="hover:text-slate-900">
                  {breadcrumbs?.homeLabel || "Home"}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li>
                <Link to="/find-tutors" className="hover:text-slate-900">
                  {breadcrumbs?.directoryLabel || "Find Tutors"}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </li>
              <li aria-current="page" className="truncate font-semibold text-slate-900">
                {tutorName}
              </li>
            </ol>
          </nav>

          {/* 3-COLUMN BALANCED DESKTOP / 2-COL TABLET / 1-COL MOBILE HERO */}
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[270px_minmax(0,1fr)_320px] xl:grid-cols-[300px_minmax(0,1fr)_350px] xl:gap-10">
            {/* LEFT COLUMN: LARGE PROFILE IMAGE + COMPACT DETAILS UNDERNEATH */}
            <div className="flex flex-col items-center md:items-start">
              <div className="relative w-fit">
                <div className="rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 via-white to-blue-50/70 p-2 shadow-sm">
                  {tutor?.profilePhoto && !imgError ? (
                    <img
                      src={tutor.profilePhoto}
                      alt={`${tutorName} - Tutor on FastTutors`}
                      onError={() => setImgError(true)}
                      className="aspect-square h-60 w-60 rounded-2xl object-cover sm:h-64 sm:w-64 md:h-[224px] md:w-[224px] lg:h-[252px] lg:w-[252px] xl:h-[284px] xl:w-[284px]"
                    />
                  ) : (
                    <div className="flex aspect-square h-60 w-60 items-center justify-center rounded-2xl bg-[#1E1B4B] text-4xl font-bold text-white sm:h-64 sm:w-64 md:h-[224px] md:w-[224px] lg:h-[252px] lg:w-[252px] xl:h-[284px] xl:w-[284px]">
                      {getInitials(tutorName)}
                    </div>
                  )}
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -right-3 rounded-2xl border border-indigo-100 bg-white p-1 shadow-md"
                >
                  <EducationCap3D className="h-9 w-9 sm:h-10 sm:w-10" />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -left-3 rounded-2xl border border-blue-100 bg-white p-1 shadow-md"
                >
                  <SubjectsBook3D className="h-9 w-9 sm:h-10 sm:w-10" />
                </div>
              </div>

              {underPhotoItems.length > 0 && (
                <div className="mt-5 w-full max-w-[300px] divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-slate-50/60 px-4 py-1 md:max-w-none">
                  {underPhotoItems.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div key={item.key} className="flex items-start gap-3 py-3">
                        <IconComp className="h-8 w-8 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold leading-snug text-slate-900 sm:text-[13px]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* MIDDLE COLUMN: TUTOR IDENTITY + EXPERTISE & BIO FILLING SPACE */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl lg:text-[34px] lg:leading-[1.15]">
                  {tutorName}
                </h1>

                {isVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Verified</span>
                  </span>
                )}
              </div>

              {headline && (
                <p className="mt-1.5 text-center text-base font-medium text-slate-600 md:text-left sm:text-lg">
                  {headline}
                </p>
              )}

              {/* Metadata Row */}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-slate-600 md:justify-start">
                {locationText && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
                    <span>{locationText}</span>
                  </span>
                )}

                {experience > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <span className="font-medium text-slate-800">
                      {experience}+ yrs experience
                    </span>
                  </span>
                )}

                {totalReviews > 0 && averageRating > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50/80 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                    <span>
                      {averageRating.toFixed(1)} ({totalReviews}{" "}
                      {totalReviews === 1 ? "review" : "reviews"})
                    </span>
                  </span>
                )}
              </div>

              {/* Subject Tags */}
              {subjects.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                  {subjects.map((subj) => (
                    <span
                      key={subj}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-900 sm:text-sm"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                      <span>{subj}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* Short Bio / Introduction */}
              {bio && (
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Professional Introduction
                  </p>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed text-slate-700 ${
                      !bioExpanded && isLongBio ? "line-clamp-3" : ""
                    }`}
                  >
                    {bio}
                  </p>
                  {isLongBio && (
                    <button
                      type="button"
                      onClick={() => setBioExpanded((prev) => !prev)}
                      className="mt-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
                    >
                      {bioExpanded ? "Show Less" : "Read More"}
                    </button>
                  )}
                </div>
              )}

              {/* Compact 2-Column Structured Expertise & Preferences Grid */}
              {middleDetailItems.length > 0 && (
                <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                  {middleDetailItems.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div key={item.key} className="flex items-start gap-3">
                        <IconComp className="h-9 w-9 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs font-medium leading-relaxed text-slate-800 sm:text-[13.5px]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Compact Status Line when optional narrative fields exist or verified/languages note */}
              {languages.length > 0 && underPhotoItems.length === 0 && (
                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <Globe className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                  <span>Speaks {languages.join(", ")}</span>
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: TUITION SUMMARY PANEL */}
            <aside className="md:col-span-2 lg:col-span-1">
              <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)]">
                <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                      Tuition Fee
                    </p>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-3xl font-bold tracking-tight text-[#1E1B4B] tabular-nums">
                        {primaryPrice.amount}
                      </span>
                      {primaryPrice.unit && (
                        <span className="text-sm font-medium text-slate-500">
                          {primaryPrice.unit}
                        </span>
                      )}
                    </div>
                  </div>

                  {freeDemo && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      <span>Free Demo</span>
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-2.5 text-xs text-slate-600 sm:text-sm">
                  {hourlyRate > 0 && monthlyRate > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Monthly Option</span>
                      <span className="font-semibold text-slate-900">
                        ₹{monthlyRate.toLocaleString("en-IN")} / month
                      </span>
                    </div>
                  )}

                  {teachingModes.length > 0 && (
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-slate-500">
                        <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Teaching Mode</span>
                      </span>
                      <span className="font-semibold capitalize text-slate-900">
                        {teachingModes.join(", ")}
                      </span>
                    </div>
                  )}

                  {tutor?.location?.city && (
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-slate-500">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>City</span>
                      </span>
                      <span className="font-semibold text-slate-900">
                        {tutor.location.city}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={handleContactClick}
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1E1B4B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Contact Tutor</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleShortlist}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        saved
                          ? "border-indigo-300 bg-indigo-50 text-indigo-800"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {saved ? (
                        <>
                          <Check className="h-4 w-4" aria-hidden="true" />
                          <span>Shortlisted</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-4 w-4" aria-hidden="true" />
                          <span>Shortlist</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleShare}
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:text-sm"
                    >
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      <span>Share Profile</span>
                    </button>
                  </div>
                </div>

                <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                  <span>Direct connect via FastTutors</span>
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
