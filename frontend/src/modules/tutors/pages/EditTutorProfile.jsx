import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  User2, GraduationCap, Briefcase, Clock3, Wallet, Globe, 
  Camera, Save, ChevronRight, ChevronLeft, Sparkles, BookOpen, 
  ExternalLink, CheckCircle2, Circle, AlertCircle, ArrowRight,
  RotateCcw, ShieldCheck, Loader2
} from "lucide-react";

import PersonalInfoForm from "../components/tutorEditProfile/PersonalInfoForm";
import TeachingInfoForm from "../components/tutorEditProfile/TeachingInfoForm";
import EducationForm from "../components/tutorEditProfile/EducationForm";
import WorkExperienceForm from "../components/tutorEditProfile/WorkExperienceForm";
import AvailabilityForm from "../components/tutorEditProfile/AvailabilityForm";
import PricingForm from "../components/tutorEditProfile/PricingForm";
import SocialLinksForm from "../components/tutorEditProfile/SocialLinksForm";
import ProfileMediaForm from "../components/tutorEditProfile/ProfileMediaForm";

import { getTutorProfileApi, updateTutorProfileApi } from "../services/tutorApi.js";

// Section definitions with refined icon badge styling
const SECTIONS = [
  { 
    id: "personal", 
    label: "Personal Info", 
    description: "Bio, headline, location & alerts",
    icon: User2,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
    borderColor: "border-blue-200",
    activeColor: "bg-blue-600",
  },
  { 
    id: "teaching", 
    label: "Teaching Info", 
    description: "Subjects, modes & grade levels",
    icon: BookOpen,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    borderColor: "border-purple-200",
    activeColor: "bg-purple-600",
  },
  { 
    id: "education", 
    label: "Education", 
    description: "Degrees & university credentials",
    icon: GraduationCap,
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
    borderColor: "border-emerald-200",
    activeColor: "bg-emerald-600",
  },
  { 
    id: "experience", 
    label: "Experience", 
    description: "Teaching history & positions",
    icon: Briefcase,
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600",
    borderColor: "border-amber-200",
    activeColor: "bg-amber-600",
  },
  { 
    id: "availability", 
    label: "Availability", 
    description: "Weekly schedule & tutoring hours",
    icon: Clock3,
    bgColor: "bg-teal-50",
    iconColor: "text-teal-600",
    borderColor: "border-teal-200",
    activeColor: "bg-teal-600",
  },
  { 
    id: "pricing", 
    label: "Pricing & Demo", 
    description: "Hourly, monthly fees & free demo",
    icon: Wallet,
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    borderColor: "border-indigo-200",
    activeColor: "bg-indigo-600",
  },
  { 
    id: "social", 
    label: "Social Links", 
    description: "LinkedIn, YouTube & website",
    icon: Globe,
    bgColor: "bg-cyan-50",
    iconColor: "text-cyan-600",
    borderColor: "border-cyan-200",
    activeColor: "bg-cyan-600",
  },
  { 
    id: "media", 
    label: "Profile Media", 
    description: "Avatar portrait & photos",
    icon: Camera,
    bgColor: "bg-rose-50",
    iconColor: "text-rose-600",
    borderColor: "border-rose-200",
    activeColor: "bg-rose-600",
  },
];

/**
 * Sanitizes payload before sending to Mongoose to eliminate CastErrors
 * and regex validation mismatches on empty strings or read-only fields.
 */
function sanitizeTutorPayload(raw) {
  if (!raw) return {};
  const data = { ...raw };

  // Strip read-only / User-model fields
  delete data.id;
  delete data._id;
  delete data.userId;
  delete data.name;
  delete data.email;
  delete data.phone;
  delete data.role;
  delete data.status;
  delete data.isEmailVerified;
  delete data.analytics;
  delete data.fastCoins;
  delete data.coinPurchaseHistory;
  delete data.appliedTuitions;
  delete data.createdAt;
  delete data.updatedAt;
  delete data.__v;

  // Date of Birth
  if (!data.dateOfBirth || data.dateOfBirth === "") {
    delete data.dateOfBirth;
  } else {
    const d = new Date(data.dateOfBirth);
    if (isNaN(d.getTime())) {
      delete data.dateOfBirth;
    } else {
      data.dateOfBirth = d.toISOString();
    }
  }

  // Pricing
  if (data.pricing) {
    data.pricing = {
      hourlyRate: data.pricing.hourlyRate !== "" && data.pricing.hourlyRate !== undefined ? Number(data.pricing.hourlyRate) : 0,
      monthlyRate: data.pricing.monthlyRate !== "" && data.pricing.monthlyRate !== undefined ? Number(data.pricing.monthlyRate) : 0,
      freeDemoClass: Boolean(data.pricing.freeDemoClass),
    };
  }

  // Experience
  if (data.experience !== undefined && data.experience !== "") {
    data.experience = Number(data.experience) || 0;
  }

  // Education
  if (Array.isArray(data.education)) {
    data.education = data.education
      .filter((edu) => edu && (edu.degree || edu.institution))
      .map((edu) => ({
        degree: edu.degree?.trim() || "",
        institution: edu.institution?.trim() || "",
        specialization: edu.specialization?.trim() || "",
        type: edu.type || "UG",
        startYear: edu.startYear ? Number(edu.startYear) : undefined,
        endYear: edu.endYear ? Number(edu.endYear) : undefined,
      }));
  }

  // Work Experience
  if (Array.isArray(data.workExperience)) {
    data.workExperience = data.workExperience
      .filter((exp) => exp && (exp.organization || exp.role))
      .map((exp) => {
        const item = {
          organization: exp.organization?.trim() || "",
          role: exp.role?.trim() || "",
          currentlyWorking: Boolean(exp.currentlyWorking),
        };
        if (exp.startDate && exp.startDate !== "") {
          const d = new Date(exp.startDate);
          if (!isNaN(d.getTime())) item.startDate = d.toISOString();
        }
        if (!exp.currentlyWorking && exp.endDate && exp.endDate !== "") {
          const d = new Date(exp.endDate);
          if (!isNaN(d.getTime())) item.endDate = d.toISOString();
        }
        return item;
      });
  }

  // Availability - Strict regex check: /^([01]\d|2[0-3]):([0-5]\d)$/
  if (Array.isArray(data.availability)) {
    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
    data.availability = data.availability
      .filter((s) => s && s.day && timeRegex.test(s.startTime) && timeRegex.test(s.endTime))
      .map((s) => ({
        day: s.day,
        startTime: s.startTime,
        endTime: s.endTime,
      }));
  }

  // Social Links
  if (data.socialLinks) {
    data.socialLinks = {
      linkedin: data.socialLinks.linkedin?.trim() || "",
      youtube: data.socialLinks.youtube?.trim() || "",
      website: data.socialLinks.website?.trim() || "",
    };
  }

  return data;
}

/**
 * Calculates a dynamic 0-100% profile completion score
 */
function calculateProfileStrength(tutor) {
  if (!tutor) return 0;
  let score = 0;
  if (tutor.headline?.trim()) score += 10;
  if (tutor.bio?.trim() && tutor.bio.trim().length >= 20) score += 15;
  if (tutor.profilePhoto?.trim()) score += 15;
  if (tutor.subjects?.length > 0) score += 15;
  if (tutor.classes?.length > 0) score += 10;
  if (Number(tutor.pricing?.hourlyRate) > 0 || Number(tutor.pricing?.monthlyRate) > 0) score += 10;
  if (tutor.location?.city?.trim()) score += 10;
  if (tutor.education?.length > 0) score += 8;
  if (tutor.workExperience?.length > 0 || Number(tutor.experience) > 0) score += 7;

  return Math.min(100, score);
}

/**
 * Checks if an individual section is completed
 */
function checkSectionCompletion(sectionId, tutor) {
  if (!tutor) return false;
  switch (sectionId) {
    case "personal":
      return Boolean(tutor.headline?.trim() && tutor.bio?.trim() && tutor.location?.city?.trim());
    case "teaching":
      return Boolean(tutor.subjects?.length > 0 && tutor.classes?.length > 0);
    case "education":
      return Boolean(tutor.education?.length > 0);
    case "experience":
      return Boolean(tutor.workExperience?.length > 0 || Number(tutor.experience) > 0);
    case "availability":
      return Boolean(tutor.availability?.length > 0);
    case "pricing":
      return Boolean(Number(tutor.pricing?.hourlyRate) > 0 || Number(tutor.pricing?.monthlyRate) > 0);
    case "social":
      return Boolean(tutor.socialLinks?.linkedin || tutor.socialLinks?.website || tutor.socialLinks?.youtube);
    case "media":
      return Boolean(tutor.profilePhoto?.trim());
    default:
      return false;
  }
}

export default function EditTutorProfile() {
  const [activeSection, setActiveSection] = useState("personal");
  const [tutor, setTutor] = useState(null);
  const [initialTutor, setInitialTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchTutorProfile();
  }, []);

  const fetchTutorProfile = async () => {
    try {
      const res = await getTutorProfileApi();
      setTutor(res.data);
      setInitialTutor(JSON.parse(JSON.stringify(res.data)));
    } catch (error) {
      console.error(error);
      toast.error("Failed to load profile details");
    } finally {
      setLoading(false);
    }
  };

  const isDirty = useMemo(() => {
    if (!tutor || !initialTutor) return false;
    return JSON.stringify(tutor) !== JSON.stringify(initialTutor);
  }, [tutor, initialTutor]);

  const strength = useMemo(() => calculateProfileStrength(tutor), [tutor]);

  const handleSave = async () => {
    if (!tutor) return;
    setSaving(true);
    const toastId = toast.loading("Saving changes to your profile...");

    try {
      const sanitized = sanitizeTutorPayload(tutor);
      const res = await updateTutorProfileApi(sanitized);
      
      // Update tutor state with response if provided
      if (res?.data) {
        setTutor((prev) => ({ ...prev, ...res.data }));
        setInitialTutor(JSON.parse(JSON.stringify({ ...tutor, ...res.data })));
      } else {
        setInitialTutor(JSON.parse(JSON.stringify(tutor)));
      }

      toast.success("Profile updated successfully!", { id: toastId });
    } catch (error) {
      console.error("Save error:", error);
      toast.error(error.response?.data?.message || "Failed to update profile. Please verify your fields.", { id: toastId });
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = () => {
    if (initialTutor) {
      setTutor(JSON.parse(JSON.stringify(initialTutor)));
      toast("Reverted all unsaved changes", { icon: "↩️" });
    }
  };

  // Step navigation helper
  const currentSectionIndex = SECTIONS.findIndex((s) => s.id === activeSection);
  const prevSection = currentSectionIndex > 0 ? SECTIONS[currentSectionIndex - 1] : null;
  const nextSection = currentSectionIndex < SECTIONS.length - 1 ? SECTIONS[currentSectionIndex + 1] : null;

  const renderSection = () => {
    const props = { tutor, setTutor };
    const components = {
      personal: <PersonalInfoForm {...props} />,
      teaching: <TeachingInfoForm {...props} />,
      education: <EducationForm {...props} />,
      experience: <WorkExperienceForm {...props} />,
      availability: <AvailabilityForm {...props} />,
      pricing: <PricingForm {...props} />,
      social: <SocialLinksForm {...props} />,
      media: <ProfileMediaForm {...props} />,
    };
    return components[activeSection] || null;
  };

  const publicProfileId = tutor?.tutorId || tutor?._id || tutor?.id;

  return (
    <div className="min-h-screen bg-slate-50/60 pb-32 lg:pb-24">
      {/* MOBILE STICKY HEADER */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 py-3 backdrop-blur-md shadow-xs lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-slate-900 text-white font-bold flex items-center justify-center text-sm">
            {tutor?.name?.charAt(0) || "T"}
          </div>
          <div>
            <span className="text-sm font-bold text-slate-900 block leading-tight">
              Edit Profile
            </span>
            <span className="text-xs text-slate-500">
              {strength}% Complete
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {publicProfileId && (
            <Link
              to={`/tutors/${publicProfileId}`}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              title="View Public Profile"
            >
              <ExternalLink size={18} />
            </Link>
          )}
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 disabled:opacity-50 transition-all"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? "Saving" : "Save"}
          </button>
        </div>
      </div>

      {/* FULL WIDTH CONTAINER WITH BALANCED MARGINS */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14 py-6 sm:py-8 max-w-[1720px] mx-auto">
        
        {/* DESKTOP COMMAND CENTER HERO BANNER */}
        <div className="hidden lg:flex mb-8 items-center justify-between gap-6 rounded-3xl border border-slate-200/80 bg-white p-6 xl:p-8 shadow-xs">
          {/* Tutor Info Left */}
          <div className="flex items-center gap-5 min-w-0">
            <div className="relative shrink-0">
              {tutor?.profilePhoto ? (
                <img
                  src={tutor.profilePhoto}
                  alt={tutor?.name || "Tutor"}
                  className="h-20 w-20 rounded-2xl object-cover border-2 border-slate-100 shadow-xs"
                />
              ) : (
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-slate-900 text-white font-extrabold text-2xl flex items-center justify-center shadow-xs">
                  {tutor?.name?.charAt(0)?.toUpperCase() || "T"}
                </div>
              )}
              <button
                type="button"
                onClick={() => setActiveSection("media")}
                className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-slate-900 text-white shadow-xs hover:bg-slate-800 transition-colors"
                title="Change Photo"
              >
                <Camera size={14} />
              </button>
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2.5 mb-1 flex-wrap">
                <h1 className="text-2xl font-bold text-slate-900 tracking-tight truncate">
                  {tutor?.name || "Tutor Profile"}
                </h1>
              </div>
              <p className="text-sm text-slate-500 truncate max-w-xl">
                {tutor?.headline || "Add a professional headline to describe your teaching expertise"}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {tutor?.location?.city ? `${tutor.location.city}, ` : ""}{tutor?.location?.state || "India"} &bull; {tutor?.email}
              </p>
            </div>
          </div>

          {/* Profile Strength Progress Meter */}
          <div className="hidden xl:flex flex-col items-end shrink-0 w-72 bg-slate-50/80 border border-slate-200/80 rounded-2xl p-4">
            <div className="w-full flex justify-between items-center mb-1.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles size={14} className="text-indigo-600" /> Profile Strength
              </span>
              <span className={`text-sm font-extrabold ${strength >= 80 ? "text-emerald-600" : strength >= 50 ? "text-indigo-600" : "text-amber-600"}`}>
                {strength}%
              </span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden mb-2">
              <div 
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  strength >= 80 
                    ? "bg-emerald-500" 
                    : strength >= 50 
                    ? "bg-indigo-600" 
                    : "bg-amber-500"
                }`}
                style={{ width: `${strength}%` }}
              />
            </div>
            
            <span className="text-[11px] text-slate-500">
              {strength === 100 
                ? "🎉 All recommended fields complete!" 
                : strength >= 70 
                ? "Looking solid! Complete remaining sections to maximize leads." 
                : "Complete all sections to rank higher in student search."}
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {publicProfileId && (
              <Link
                to={`/tutors/${publicProfileId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-2xs hover:bg-slate-50 transition-colors"
              >
                <ExternalLink size={16} />
                <span>Public View</span>
              </Link>
            )}

            <button
              onClick={handleSave}
              disabled={saving}
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-xs transition-all active:scale-98 disabled:opacity-50 ${
                isDirty 
                  ? "bg-indigo-600 hover:bg-indigo-700 ring-4 ring-indigo-500/20" 
                  : "bg-slate-900 hover:bg-slate-800"
              }`}
            >
              {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              <span>{saving ? "Saving Changes..." : "Save Changes"}</span>
            </button>
          </div>
        </div>

        {/* MAIN FULL-WIDTH TWO COLUMN LAYOUT */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* SIDEBAR NAVIGATION */}
          <aside className="w-full lg:w-72 xl:w-80 shrink-0 lg:sticky lg:top-24 z-20">
            <nav className="w-full">
              
              {/* DESKTOP VERTICAL NAV LIST */}
              <div className="hidden lg:flex flex-col gap-1.5 rounded-3xl border border-slate-200/80 bg-white p-3 shadow-xs">
                <div className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Profile Sections
                </div>

                {SECTIONS.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  const isComplete = checkSectionCompletion(section.id, tutor);

                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`group relative flex items-center justify-between rounded-2xl px-3.5 py-3 transition-all duration-200 ${
                        isActive
                          ? "bg-slate-900 text-white shadow-xs"
                          : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {/* Active Indicator Bar */}
                      {isActive && (
                        <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-indigo-500 rounded-r-full" />
                      )}

                      <div className="flex items-center gap-3 min-w-0">
                        {/* Icon Badge */}
                        <div
                          className={`flex items-center justify-center p-2 rounded-xl transition-colors border ${
                            isActive
                              ? "bg-white/10 border-white/20 text-white"
                              : `${section.bgColor} ${section.iconColor} ${section.borderColor}`
                          }`}
                        >
                          <Icon size={18} />
                        </div>

                        <div className="text-left min-w-0">
                          <p className={`text-sm font-bold tracking-tight truncate ${isActive ? "text-white" : "text-slate-900"}`}>
                            {section.label}
                          </p>
                          <p className={`text-[11px] truncate ${isActive ? "text-slate-300" : "text-slate-400"}`}>
                            {section.description}
                          </p>
                        </div>
                      </div>

                      {/* Completion check indicator */}
                      <div className="shrink-0 ml-2">
                        {isComplete ? (
                          <div
                            className={`p-1 rounded-full ${
                              isActive ? "text-emerald-400" : "text-emerald-600"
                            }`}
                            title="Section completed"
                          >
                            <CheckCircle2 size={16} />
                          </div>
                        ) : (
                          <div
                            className={`p-1 rounded-full opacity-40 ${
                              isActive ? "text-slate-400" : "text-slate-300"
                            }`}
                            title="Section incomplete"
                          >
                            <Circle size={14} />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* MOBILE HORIZONTAL SCROLLER */}
              <div className="flex w-full gap-2 overflow-x-auto pb-2 no-scrollbar lg:hidden">
                {SECTIONS.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  const isComplete = checkSectionCompletion(section.id, tutor);

                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 transition-all text-xs font-semibold ${
                        isActive
                          ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={16} />
                      <span className="whitespace-nowrap">{section.label}</span>
                      {isComplete && (
                        <span className={`h-1.5 w-1.5 rounded-full ${isActive ? "bg-emerald-400" : "bg-emerald-600"}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </nav>
          </aside>

          {/* MAIN FORM CONTENT AREA - EXPANDS FULL REMAINING WIDTH */}
          <main className="flex-1 min-w-0 w-full">
            <div className="min-h-[600px] rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-xs relative">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-28 text-slate-400 space-y-4">
                  <Loader2 size={36} className="animate-spin text-slate-900" />
                  <p className="text-sm font-medium">Loading your profile information...</p>
                </div>
              ) : (
                <>
                  {renderSection()}

                  {/* BOTTOM STEP NAVIGATION & SAVE */}
                  <div className="mt-12 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      {prevSection && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSection(prevSection.id);
                            window.scrollTo({ top: 120, behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                          <ChevronLeft size={16} />
                          <span>Previous: {prevSection.label}</span>
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleSave}
                        disabled={saving}
                        className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 disabled:opacity-50 transition-all"
                      >
                        {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                        <span>{saving ? "Saving..." : "Save Changes"}</span>
                      </button>

                      {nextSection && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveSection(nextSection.id);
                            window.scrollTo({ top: 120, behavior: "smooth" });
                          }}
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                          <span>Next: {nextSection.label}</span>
                          <ChevronRight size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>
          </main>

        </div>
      </div>

      {/* FLOATING BOTTOM UNSAVED CHANGES BAR */}
      {isDirty && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4 animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-900/95 text-white p-4 shadow-2xl backdrop-blur-md border border-slate-700">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-bold truncate">You have unsaved changes</p>
                <p className="text-xs text-slate-400 hidden sm:block">Remember to save before leaving this page</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDiscard}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
              >
                Discard
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white shadow-xs transition-colors disabled:opacity-50"
              >
                {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                <span>Save Now</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}