import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Coins,
  GraduationCap,
  IndianRupee,
  MapPin,
  Phone,
  UserRound,
  ShieldCheck,
  Lock,
  Building2,
  BookOpen,
  Sparkles,
  ChevronRight,
  CheckCircle2,
  Share2,
  Users,
  BriefcaseBusiness,
  MessageSquareText,
  BadgeCheck,
  Navigation,
  Globe2,
  MapPinned,
  CircleDollarSign,
} from "lucide-react";

import { toast } from "react-hot-toast";
import { getTuitionById, unlockContact } from "../service/tuitionApi.js";
import { useAuth } from "../../../context/AuthContext";

const TuitionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const [tuition, setTuition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [contactUnlocked, setContactUnlocked] = useState(false);

  const fetchTuition = async () => {
    try {
      setLoading(true);

      const res = await getTuitionById(id);

      const tuitionData = res?.data?.tuition;
      const parentData = res?.data?.parent;

      setTuition({
        ...tuitionData,
        parent: parentData,
      });

      setContactUnlocked(Boolean(res?.data?.contactUnlocked));
    } catch (error) {
      console.error("Tuition details error:", error);
      toast.error("Unable to load tuition details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTuition();
  }, [id]);

  const handleApply = async () => {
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

      toast.success(
        res?.message || "Contact details unlocked successfully!"
      );

      setContactUnlocked(true);

      setTuition((prev) => ({
        ...prev,
        parent: res?.data?.parent,
      }));
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to unlock contact details."
      );
    } finally {
      setUnlocking(false);
    }
  };

  const handleShare = async () => {
    const shareTitle = getSubjectTitle(tuition?.subject);

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle || "Tuition Opportunity",
          text: `Check out this tuition requirement for ${shareTitle}.`,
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

  const subjects = useMemo(() => {
    if (!tuition?.subject) return [];

    if (Array.isArray(tuition.subject)) {
      return tuition.subject.filter(Boolean);
    }

    return [tuition.subject];
  }, [tuition]);

  const formattedFee = useMemo(() => {
    if (!tuition?.fee) return "0";

    return Number(tuition.fee).toLocaleString("en-IN");
  }, [tuition]);

  if (loading) {
    return <LoadingState />;
  }

  if (!tuition) {
    return <UnavailableState navigate={navigate} />;
  }

  const locationText = [
    tuition?.address?.area,
    tuition?.address?.city,
    tuition?.address?.state,
  ]
    .filter(Boolean)
    .join(", ");

  const postedDate = tuition?.createdAt
    ? new Date(tuition.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Recently";

  return (
    <div className="min-h-screen bg-[#f7f8fa] pb-28 lg:pb-12">

      {/* =========================================================
          TOP NAVIGATION
      ========================================================= */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-0.5"
            />
            <span>Back</span>
          </button>

          <div className="hidden items-center gap-2 sm:flex">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
              <BookOpen size={16} />
            </div>

            <span className="text-sm font-bold tracking-tight text-slate-900">
              Tuition Requirement
            </span>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98]"
          >
            <Share2
              size={16}
              className="transition-transform group-hover:scale-105"
            />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </header>

      {/* =========================================================
          PAGE
      ========================================================= */}
      <main className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6 sm:py-7 lg:px-10 lg:py-9">

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">

          {/* =====================================================
              MAIN COLUMN
          ===================================================== */}
          <div className="min-w-0 space-y-5">

            {/* ===================================================
                HERO
            =================================================== */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="relative overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_8px_35px_rgba(15,23,42,0.045)]"
            >
              {/* Decorative background */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/[0.07] blur-3xl" />
              <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-violet-500/[0.04] blur-3xl" />

              <div className="relative p-5 sm:p-7 lg:p-9">

                {/* Status row */}
                <div className="flex flex-wrap items-center gap-2">

                  <PremiumBadge
                    icon={Sparkles}
                    text={`Class ${tuition.studentClass || "N/A"}`}
                    color="indigo"
                  />

                  <PremiumBadge
                    text={tuition.board || "Board not specified"}
                    color="slate"
                  />

                  <PremiumBadge
                    text={formatValue(tuition.teachingMode)}
                    color="emerald"
                  />

                  {tuition.status && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-bold capitalize text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {tuition.status}
                    </span>
                  )}
                </div>

                {/* Heading */}
                <div className="mt-6">

                  <div className="flex flex-wrap gap-2">
                    {subjects.map((subject, index) => (
                      <span
                        key={`${subject}-${index}`}
                        className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white shadow-sm"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>

                  <h1 className="mt-4 max-w-4xl text-[30px] font-black leading-[1.08] tracking-[-0.035em] text-slate-950 sm:text-4xl lg:text-[44px]">
                    {subjects.length > 0
                      ? subjects.join(" & ")
                      : "Tuition Requirement"}
                  </h1>

                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500 sm:text-[15px]">
                    Looking for a qualified tutor for{" "}
                    <span className="font-semibold text-slate-700">
                      Class {tuition.studentClass || "N/A"}
                    </span>{" "}
                    students under the{" "}
                    <span className="font-semibold text-slate-700">
                      {tuition.board || "specified"}
                    </span>{" "}
                    curriculum.
                  </p>
                </div>

                {/* Meta */}
                <div className="mt-7 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">

                  <HeroMeta
                    icon={MapPin}
                    label="Location"
                    value={
                      locationText ||
                      tuition?.address?.country ||
                      "Location unspecified"
                    }
                  />

                  <HeroMeta
                    icon={CalendarDays}
                    label="Posted"
                    value={postedDate}
                  />

                  <HeroMeta
                    icon={Users}
                    label="Students"
                    value={`${tuition.numberOfStudents || 1} ${
                      Number(tuition.numberOfStudents) === 1
                        ? "student"
                        : "students"
                    }`}
                  />
                </div>
              </div>
            </motion.section>

            {/* ===================================================
                KEY INFORMATION
            =================================================== */}
            <PremiumSection
              icon={Sparkles}
              title="Requirement Overview"
              subtitle="Key information about this tuition opportunity"
              delay={0.05}
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                <InfoCard
                  icon={GraduationCap}
                  label="Class / Standard"
                  value={`Class ${tuition.studentClass || "N/A"}`}
                  tone="indigo"
                />

                <InfoCard
                  icon={BookOpen}
                  label="Subjects"
                  value={
                    subjects.length
                      ? subjects.join(", ")
                      : "Not specified"
                  }
                  tone="violet"
                />

                <InfoCard
                  icon={Building2}
                  label="Board"
                  value={tuition.board || "Not specified"}
                  tone="blue"
                />

                <InfoCard
                  icon={BriefcaseBusiness}
                  label="Experience"
                  value={tuition.experienceRequired || "Not specified"}
                  tone="amber"
                />

                <InfoCard
                  icon={UserRound}
                  label="Preferred Tutor"
                  value={formatValue(tuition.preferredTutorGender || "Any")}
                  tone="rose"
                />

                <InfoCard
                  icon={Navigation}
                  label="Teaching Mode"
                  value={formatValue(tuition.teachingMode)}
                  tone="emerald"
                />
              </div>
            </PremiumSection>

            {/* ===================================================
                SCHEDULE + BUDGET
            =================================================== */}
            <PremiumSection
              icon={Clock3}
              title="Schedule & Budget"
              subtitle="Teaching frequency, availability and compensation"
              delay={0.08}
            >
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                <InfoCard
                  icon={Clock3}
                  label="Sessions / Week"
                  value={
                    tuition.classesPerWeek
                      ? `${tuition.classesPerWeek} sessions`
                      : "Flexible"
                  }
                  tone="blue"
                />

                <InfoCard
                  icon={CalendarDays}
                  label="Start Date"
                  value={
                    tuition.startDate
                      ? formatDate(tuition.startDate)
                      : "Flexible"
                  }
                  tone="violet"
                />

                <InfoCard
                  icon={CircleDollarSign}
                  label="Monthly Budget"
                  value={`₹${formattedFee}`}
                  tone="emerald"
                  highlight
                />

                <InfoCard
                  icon={CheckCircle2}
                  label="Negotiability"
                  value={tuition.isNegotiable ? "Negotiable" : "Fixed"}
                  tone={tuition.isNegotiable ? "emerald" : "slate"}
                />
              </div>
            </PremiumSection>

            {/* ===================================================
                REQUIREMENT DESCRIPTION
            =================================================== */}
            <PremiumSection
              icon={MessageSquareText}
              title="Parent's Requirement"
              subtitle="Additional information provided for the tutor"
              delay={0.11}
            >
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6">

                <div className="flex items-start gap-4">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-sm">
                    <MessageSquareText size={18} />
                  </div>

                  <p className="min-w-0 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-[15px]">
                    {tuition.description ||
                      "No additional requirements were provided by the parent."}
                  </p>
                </div>
              </div>
            </PremiumSection>

            {/* ===================================================
                LOCATION
            =================================================== */}
            <PremiumSection
              icon={MapPinned}
              title="Tuition Location"
              subtitle="Location information provided for this requirement"
              delay={0.14}
            >
              <div className="space-y-3">

                {/* Main address */}
                {tuition?.address?.fullAddress && (
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5">

                    <div className="flex items-start gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                        <MapPin size={18} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-500">
                          Full Address
                        </p>

                        <p className="mt-1 text-sm font-semibold leading-6 text-slate-800">
                          {tuition.address.fullAddress}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Address attributes */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                  <LocationCard
                    icon={Building2}
                    label="Area"
                    value={tuition?.address?.area}
                  />

                  <LocationCard
                    icon={MapPin}
                    label="City"
                    value={tuition?.address?.city}
                  />

                  <LocationCard
                    icon={Navigation}
                    label="State"
                    value={tuition?.address?.state}
                  />

                  <LocationCard
                    icon={Globe2}
                    label="Country"
                    value={tuition?.address?.country}
                  />

                  <LocationCard
                    icon={MapPinned}
                    label="Pincode"
                    value={tuition?.address?.pincode}
                  />
                </div>
              </div>
            </PremiumSection>

            {/* ===================================================
                CONTACT PROTECTION
            =================================================== */}
            <PremiumSection
              icon={ShieldCheck}
              title="Parent Contact"
              subtitle="Contact details are protected until unlocked"
              delay={0.17}
            >
              <div className="overflow-hidden rounded-2xl border border-slate-200">

                <div className="flex flex-col gap-4 bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex items-center gap-3">

                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                        contactUnlocked
                          ? "bg-emerald-100 text-emerald-600"
                          : "bg-white text-slate-400 shadow-sm"
                      }`}
                    >
                      {contactUnlocked ? (
                        <Phone size={20} />
                      ) : (
                        <Lock size={19} />
                      )}
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400">
                        Parent Phone
                      </p>

                      <p className="mt-1 text-base font-bold text-slate-900">
                        {contactUnlocked
                          ? tuition?.parent?.phone || "Contact unavailable"
                          : "+91 ••••• •••••"}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold ${
                      contactUnlocked
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-amber-200 bg-amber-50 text-amber-700"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        contactUnlocked
                          ? "bg-emerald-500"
                          : "bg-amber-500"
                      }`}
                    />

                    {contactUnlocked
                      ? "Contact Unlocked"
                      : "Contact Protected"}
                  </div>
                </div>

                {contactUnlocked && tuition?.parent && (
                  <div className="grid border-t border-slate-200 sm:grid-cols-2">

                    <ContactDetail
                      label="Parent Name"
                      value={tuition.parent.name}
                    />

                    <ContactDetail
                      label="Email Address"
                      value={tuition.parent.email}
                    />
                  </div>
                )}
              </div>
            </PremiumSection>
          </div>

          {/* =====================================================
              RIGHT SIDEBAR
          ===================================================== */}
          <aside className="hidden xl:block">

            <div className="sticky top-[88px] space-y-4">

              {/* Main conversion card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.07)]"
              >

                {/* Price header */}
                <div className="border-b border-slate-100 p-6">

                  <div className="flex items-start justify-between gap-4">

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                        Monthly Budget
                      </p>

                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-3xl font-black tracking-tight text-slate-950">
                          ₹{formattedFee}
                        </span>

                        <span className="text-xs font-semibold text-slate-400">
                          / month
                        </span>
                      </div>
                    </div>

                    {tuition.isNegotiable && (
                      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                        Negotiable
                      </span>
                    )}
                  </div>
                </div>

                {/* Unlock information */}
                <div className="p-6">

                  <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-amber-600 shadow-sm">
                        <Coins size={20} />
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-amber-700/70">
                          Unlock requirement
                        </p>

                        <p className="mt-0.5 text-xl font-black text-slate-900">
                          {tuition.fastCoins || 0}
                          <span className="ml-1 text-xs font-bold text-slate-500">
                            FastCoins
                          </span>
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-slate-600">
                      Use FastCoins to reveal the parent's contact details
                      for this tuition requirement.
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={unlocking || contactUnlocked}
                    onClick={handleApply}
                    className={`mt-5 flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold transition active:scale-[0.98] ${
                      contactUnlocked
                        ? "cursor-not-allowed border border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "bg-slate-950 text-white shadow-lg shadow-slate-950/10 hover:bg-slate-800"
                    }`}
                  >
                    {unlocking ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Unlocking...
                      </>
                    ) : contactUnlocked ? (
                      <>
                        <CheckCircle2 size={17} />
                        Contact Details Unlocked
                      </>
                    ) : (
                      <>
                        <Lock size={16} />
                        Unlock Contact Details
                        <ChevronRight size={16} />
                      </>
                    )}
                  </button>

                  <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-slate-400">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    Secure tutor access
                  </div>
                </div>
              </motion.div>

              {/* Quick summary */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
                className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                  Quick Summary
                </p>

                <div className="mt-4 space-y-3">

                  <SidebarRow
                    icon={GraduationCap}
                    label="Class"
                    value={tuition.studentClass}
                  />

                  <SidebarRow
                    icon={BookOpen}
                    label="Subjects"
                    value={subjects.join(", ") || "N/A"}
                  />

                  <SidebarRow
                    icon={MapPin}
                    label="Location"
                    value={
                      [tuition?.address?.city, tuition?.address?.state]
                        .filter(Boolean)
                        .join(", ") || "N/A"
                    }
                  />

                  <SidebarRow
                    icon={Navigation}
                    label="Mode"
                    value={formatValue(tuition.teachingMode)}
                  />

                  <SidebarRow
                    icon={Users}
                    label="Students"
                    value={tuition.numberOfStudents || 1}
                  />
                </div>
              </motion.div>

              {/* Trust */}
              <div className="rounded-[22px] border border-slate-200 bg-white p-4">
                <div className="flex items-start gap-3">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <BadgeCheck size={17} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      Verified requirement
                    </p>

                    <p className="mt-0.5 text-[11px] leading-5 text-slate-500">
                      This listing contains structured tuition information
                      submitted through the platform.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* =========================================================
          MOBILE ACTION BAR
      ========================================================= */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200/80 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-xl xl:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">

          <div className="min-w-0 shrink-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-slate-400">
              Unlock
            </p>

            <div className="mt-0.5 flex items-center gap-1">
              <Coins size={14} className="text-amber-500" />

              <span className="text-base font-black text-slate-950">
                {tuition.fastCoins || 0}
              </span>

              <span className="text-[10px] font-bold text-slate-400">
                Coins
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApply}
            disabled={unlocking || contactUnlocked}
            className={`flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold transition active:scale-[0.98] ${
              contactUnlocked
                ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                : "bg-slate-950 text-white shadow-lg"
            }`}
          >
            {unlocking ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Unlocking...
              </>
            ) : contactUnlocked ? (
              <>
                <CheckCircle2 size={16} />
                Unlocked
              </>
            ) : (
              <>
                <Lock size={15} />
                Unlock Contact
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =============================================================
   PREMIUM SECTION
============================================================= */

function PremiumSection({
  icon: Icon,
  title,
  subtitle,
  children,
  delay = 0,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className="rounded-[26px] border border-slate-200/80 bg-white p-5 shadow-[0_5px_25px_rgba(15,23,42,0.035)] sm:p-7"
    >
      <div className="mb-5 flex items-start gap-3">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm">
          <Icon size={18} />
        </div>

        <div className="min-w-0">
          <h2 className="text-base font-black tracking-tight text-slate-950 sm:text-lg">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {children}
    </motion.section>
  );
}

/* =============================================================
   PREMIUM BADGE
============================================================= */

function PremiumBadge({
  icon: Icon,
  text,
  color = "slate",
}) {
  const styles = {
    indigo:
      "border-indigo-200 bg-indigo-50 text-indigo-700",
    emerald:
      "border-emerald-200 bg-emerald-50 text-emerald-700",
    slate:
      "border-slate-200 bg-slate-50 text-slate-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold ${styles[color]}`}
    >
      {Icon && <Icon size={12} />}
      {text}
    </span>
  );
}

/* =============================================================
   HERO META
============================================================= */

function HeroMeta({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5">
      <div className="flex items-center gap-2">

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm">
          <Icon size={15} />
        </div>

        <div className="min-w-0">
          <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
            {label}
          </p>

          <p className="mt-0.5 truncate text-xs font-bold text-slate-800">
            {value || "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
}

/* =============================================================
   INFO CARD
============================================================= */

function InfoCard({
  icon: Icon,
  label,
  value,
  tone = "slate",
  highlight = false,
}) {
  const tones = {
    indigo: "bg-indigo-50 text-indigo-600",
    violet: "bg-violet-50 text-violet-600",
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    rose: "bg-rose-50 text-rose-600",
    slate: "bg-slate-100 text-slate-600",
  };

  return (
    <div
      className={`group rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
        highlight
          ? "border-emerald-200 bg-emerald-50/40"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-center gap-2.5">

        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}
        >
          <Icon size={17} />
        </div>

        <p className="text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
          {label}
        </p>
      </div>

      <p className="mt-3 break-words text-sm font-bold leading-5 text-slate-900">
        {value || "N/A"}
      </p>
    </div>
  );
}

/* =============================================================
   LOCATION CARD
============================================================= */

function LocationCard({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2">

        {Icon && (
          <Icon size={14} className="text-indigo-600" />
        )}

        <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-slate-400">
          {label}
        </p>
      </div>

      <p className="mt-2 truncate text-sm font-bold text-slate-800">
        {value || "N/A"}
      </p>
    </div>
  );
}

/* =============================================================
   CONTACT DETAIL
============================================================= */

function ContactDetail({
  label,
  value,
}) {
  return (
    <div className="border-b border-slate-100 p-4 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
      <p className="text-[9px] font-bold uppercase tracking-[0.13em] text-slate-400">
        {label}
      </p>

      <p className="mt-1 break-all text-sm font-bold text-slate-800">
        {value || "N/A"}
      </p>
    </div>
  );
}

/* =============================================================
   SIDEBAR ROW
============================================================= */

function SidebarRow({
  icon: Icon,
  label,
  value,
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl px-2 py-1.5">

      <div className="flex min-w-0 items-center gap-2.5">

        <Icon
          size={15}
          className="shrink-0 text-slate-400"
        />

        <span className="text-xs font-medium text-slate-500">
          {label}
        </span>
      </div>

      <span className="max-w-[170px] truncate text-right text-xs font-bold text-slate-800">
        {value || "N/A"}
      </span>
    </div>
  );
}

/* =============================================================
   LOADING
============================================================= */

function LoadingState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8fa] px-4">

      <div className="w-full max-w-sm rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/40">

        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-white">
          <BookOpen size={23} />
        </div>

        <div className="mx-auto mt-5 h-1.5 w-32 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-slate-900" />
        </div>

        <p className="mt-4 text-sm font-bold text-slate-700">
          Loading tuition details
        </p>

        <p className="mt-1 text-xs text-slate-400">
          Preparing the requirement overview...
        </p>
      </div>
    </div>
  );
}

/* =============================================================
   UNAVAILABLE
============================================================= */

function UnavailableState({ navigate }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8fa] px-4">

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/40"
      >

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <BookOpen size={27} />
        </div>

        <h2 className="mt-5 text-xl font-black tracking-tight text-slate-950">
          Listing Unavailable
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          This tuition requirement may have been filled, paused, or removed.
        </p>

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-6 w-full rounded-2xl bg-slate-950 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-950/10 transition hover:bg-slate-800 active:scale-[0.98]"
        >
          Return to Tuition Feed
        </button>
      </motion.div>
    </div>
  );
}

/* =============================================================
   HELPERS
============================================================= */

function getSubjectTitle(subject) {
  if (Array.isArray(subject)) {
    return subject.filter(Boolean).join(", ");
  }

  return subject || "Tuition Opportunity";
}

function formatValue(value) {
  if (!value) return "N/A";

  return String(value)
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatDate(date) {
  if (!date) return "N/A";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default TuitionDetailsPage;