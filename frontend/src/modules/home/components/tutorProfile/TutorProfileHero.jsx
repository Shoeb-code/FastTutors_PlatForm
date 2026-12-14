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
  GraduationCap,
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
  const isLongBio = bio.length > 210;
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

  const primaryPrice =
    hourlyRate > 0
      ? { amount: `₹${hourlyRate.toLocaleString("en-IN")}`, unit: "/ hour" }
      : monthlyRate > 0
      ? { amount: `₹${monthlyRate.toLocaleString("en-IN")}`, unit: "/ month" }
      : { amount: "Fee on Request", unit: null };

  const credentialsRows = [
    experience > 0 && {
      key: "exp",
      icon: Award,
      label: "Experience",
      value: `${experience}+ Years`,
    },
    highestQualification && {
      key: "qual",
      icon: GraduationCap,
      label: "Qualification",
      value: highestInstitution
        ? `${highestQualification} · ${highestInstitution}`
        : highestQualification,
    },
    languages.length > 0 && {
      key: "lang",
      icon: Globe,
      label: "Languages",
      value: languages.join(", "),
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
        className="border-b border-[#E6E2DA] bg-white pt-6 pb-10 sm:pt-8 sm:pb-12 min-[1200px]:pt-9 min-[1200px]:pb-14"
      >
        <div className="profile-page-container">
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-7">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#65717C] sm:text-[13px]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#192B3A]">
                  {breadcrumbs?.homeLabel || "Home"}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#E6E2DA]" />
              </li>
              <li>
                <Link to="/find-tutors" className="transition-colors hover:text-[#192B3A]">
                  {breadcrumbs?.directoryLabel || "Find Tutors"}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-[#E6E2DA]" />
              </li>
              <li aria-current="page" className="truncate font-semibold text-[#192B3A]">
                {tutorName}
              </li>
            </ol>
          </nav>

          {/* Editorial 3-Column Profile Composition */}
          <div className="profile-hero-grid">
            {/* LEFT COLUMN: Editorial Tutor Portrait + Compact Credentials */}
            <div className="profile-left-col">
              <div className="profile-portrait-frame profile-order-photo">
                {tutor?.profilePhoto && !imgError ? (
                  <img
                    src={tutor.profilePhoto}
                    alt={`${tutorName} - Tutor on FastTutors`}
                    width={300}
                    height={330}
                    loading="eager"
                    decoding="async"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="profile-portrait-fallback flex items-center justify-center bg-[#192B3A] text-4xl font-bold text-white sm:text-5xl">
                    {getInitials(tutorName)}
                  </div>
                )}
              </div>

              {credentialsRows.length > 0 && (
                <div className="profile-credentials-panel profile-order-credentials divide-y divide-[#E6E2DA]">
                  {credentialsRows.map((item) => {
                    const IconComp = item.icon;
                    return (
                      <div
                        key={item.key}
                        className="flex items-start gap-3 px-4 py-4 sm:px-[18px]"
                      >
                        <IconComp
                          className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#B9684D]"
                          strokeWidth={1.9}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-medium uppercase tracking-wider text-[#65717C]">
                            {item.label}
                          </p>
                          <p className="mt-0.5 break-words text-[14.5px] font-semibold leading-snug text-[#192B3A] sm:text-[15px]">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* CENTER COLUMN: Identity, Subject Expertise, About, Classes & Levels */}
            <div className="profile-center-col profile-center-body">
              <div className="profile-order-identity min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#192B3A] sm:text-[34px] min-[1200px]:text-[40px]">
                    {tutorName}
                  </h1>

                  {isVerified && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/75 px-3 py-1 text-xs font-semibold text-[#192B3A]">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verified</span>
                    </span>
                  )}
                </div>

                {headline && (
                  <p className="mt-[6px] text-[19px] font-semibold leading-snug text-[#B9684D] sm:text-[21px] min-[1200px]:text-[23px]">
                    {headline}
                  </p>
                )}

                {/* Location & Teaching Mode Metadata */}
                <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium text-[#65717C] sm:text-[16px]">
                  {locationText && (
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin
                        className="h-[17px] w-[17px] shrink-0 text-[#B9684D]"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span>{locationText}</span>
                    </span>
                  )}

                  {teachingModes.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 capitalize">
                      <Laptop
                        className="h-[17px] w-[17px] shrink-0 text-[#192B3A]"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                      <span>{teachingModes.join(" · ")}</span>
                    </span>
                  )}

                  {totalReviews > 0 && averageRating > 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 py-0.5 text-sm font-semibold text-[#192B3A]">
                      <Star className="h-3.5 w-3.5 fill-[#B9684D] text-[#B9684D]" aria-hidden="true" />
                      <span>
                        {averageRating.toFixed(1)} ({totalReviews}{" "}
                        {totalReviews === 1 ? "review" : "reviews"})
                      </span>
                    </span>
                  )}
                </div>

                {/* B. Subject Expertise */}
                {subjects.length > 0 && (
                  <div className="mt-6">
                    <h2 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#65717C]">
                      SUBJECT EXPERTISE
                    </h2>
                    <div className="mt-3 flex flex-wrap items-center gap-2.5">
                      {subjects.map((subj) => (
                        <span
                          key={subj}
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-full border border-[#E6E2DA] bg-[#F3F1EC] px-4 py-1.5 text-[14px] font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/35 hover:bg-[#F7F5F0] sm:text-[14.5px]"
                        >
                          <BookOpen
                            className="h-4 w-4 shrink-0 text-[#B9684D]"
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                          <span>{subj}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* C & D: About the Tutor + Classes & Levels */}
              {(bio || classes.length > 0 || expertise.length > 0) && (
                <div className="profile-order-details min-w-0">
                  {bio && (
                    <div className="mt-6 border-t border-[#E6E2DA] pt-6">
                      <h2 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#65717C]">
                        ABOUT THE TUTOR
                      </h2>
                      <p
                        className={`mt-2.5 max-w-prose whitespace-pre-line text-[16px] leading-[1.7] text-[#192B3A]/90 sm:text-[16.5px] ${
                          !bioExpanded && isLongBio ? "line-clamp-4" : ""
                        }`}
                      >
                        {bio}
                      </p>
                      {isLongBio && (
                        <button
                          type="button"
                          onClick={() => setBioExpanded((prev) => !prev)}
                          className="mt-2 inline-flex min-h-[36px] items-center text-sm font-semibold text-[#B9684D] hover:underline cursor-pointer"
                        >
                          {bioExpanded ? "Show Less" : "Read More"}
                        </button>
                      )}
                    </div>
                  )}

                  {(classes.length > 0 || expertise.length > 0) && (
                    <div className="mt-6 space-y-5 border-t border-[#E6E2DA] pt-6">
                      {classes.length > 0 && (
                        <div>
                          <h2 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#65717C]">
                            CLASSES &amp; LEVELS
                          </h2>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {classes.map((cls) => (
                              <span
                                key={cls}
                                className="inline-flex items-center rounded-lg border border-[#E6E2DA] bg-white px-3 py-1 text-[13.5px] font-medium text-[#192B3A]"
                              >
                                {cls}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {expertise.length > 0 && (
                        <div>
                          <h2 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#65717C]">
                            BOARDS &amp; SPECIALTIES
                          </h2>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {expertise.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-3 py-1 text-[13.5px] font-medium text-[#192B3A]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* RIGHT COLUMN: Premium Booking / Conversion Card (360px Desktop) */}
            <aside
              aria-label="Tuition fee and contact actions"
              className="profile-right-col"
            >
              <div className="profile-conversion-card">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E6E2DA] bg-[#F7F5F0] p-6">
                  <div className="min-w-0">
                    <p className="text-[12px] font-bold uppercase tracking-[1.4px] text-[#B9684D]">
                      TUITION FEE
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-2">
                      <span className="text-[36px] font-bold leading-none tracking-tight text-[#192B3A] tabular-nums sm:text-[40px]">
                        {primaryPrice.amount}
                      </span>
                      {primaryPrice.unit && (
                        <span className="whitespace-nowrap text-[15.5px] font-medium text-[#65717C] sm:text-[16px]">
                          {primaryPrice.unit}
                        </span>
                      )}
                    </div>
                  </div>

                  {freeDemo && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/85 px-3 py-1 text-xs font-semibold text-[#192B3A]">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Free Demo</span>
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <dl className="space-y-3.5 text-[15px]">
                    {hourlyRate > 0 && monthlyRate > 0 && (
                      <div className="profile-fee-row">
                        <dt className="shrink-0 text-[#65717C]">Monthly Package</dt>
                        <dd className="text-right text-[15.5px] font-semibold text-[#192B3A] tabular-nums">
                          ₹{monthlyRate.toLocaleString("en-IN")} / month
                        </dd>
                      </div>
                    )}

                    {teachingModes.length > 0 && (
                      <div className="profile-fee-row">
                        <dt className="shrink-0 text-[#65717C]">Teaching Mode</dt>
                        <dd className="text-right text-[15.5px] font-semibold capitalize text-[#192B3A]">
                          {teachingModes.join(", ")}
                        </dd>
                      </div>
                    )}

                    {tutor?.location?.city && (
                      <div className="profile-fee-row">
                        <dt className="shrink-0 text-[#65717C]">City</dt>
                        <dd className="text-right text-[15.5px] font-semibold text-[#192B3A]">
                          {tutor.location.city}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => setContactModalOpen(true)}
                      className="flex h-[58px] w-full items-center justify-center gap-2 rounded-[12px] bg-[#192B3A] px-5 text-[16px] font-semibold text-white transition-colors hover:bg-[#B9684D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 cursor-pointer"
                    >
                      <Phone className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden="true" />
                      <span>Contact Tutor</span>
                    </button>

                    <div className="mt-3.5 grid grid-cols-2 gap-[13px]">
                      <button
                        type="button"
                        onClick={handleShortlist}
                        className={`flex h-[50px] items-center justify-center gap-2 rounded-[12px] border px-3 text-[14.5px] font-semibold transition-colors cursor-pointer ${
                          saved
                            ? "border-[#DDE5DC] bg-[#DDE5DC]/65 text-[#192B3A]"
                            : "border-[#E6E2DA] bg-white text-[#192B3A] hover:border-[#192B3A]"
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="h-[17px] w-[17px] text-[#192B3A]" aria-hidden="true" />
                            <span>Shortlisted</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="h-[17px] w-[17px] text-[#B9684D]" aria-hidden="true" />
                            <span>Shortlist</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={handleShare}
                        className="flex h-[50px] items-center justify-center gap-2 rounded-[12px] border border-[#E6E2DA] bg-white px-3 text-[14.5px] font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] cursor-pointer"
                      >
                        <Share2 className="h-[17px] w-[17px] text-[#B9684D]" aria-hidden="true" />
                        <span>Share Profile</span>
                      </button>
                    </div>
                  </div>

                  <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs font-medium text-[#65717C]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#B9684D]" aria-hidden="true" />
                    <span>Direct connect via FastTutors</span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
