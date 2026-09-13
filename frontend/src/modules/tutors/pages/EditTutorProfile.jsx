import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { 
  User2, GraduationCap, Briefcase, Clock3, Wallet, Globe, 
  Camera, Save, ChevronRight, Sparkles, BookOpen 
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

// Section definitions with colorful icon badge styling
const SECTIONS = [
  { 
    id: "personal", 
    label: "Personal Info", 
    icon: User2,
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
    borderColor: "border-blue-100"
  },
  { 
    id: "teaching", 
    label: "Teaching Info", 
    icon: BookOpen,
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    borderColor: "border-purple-100"
  },
  { 
    id: "education", 
    label: "Education", 
    icon: GraduationCap,
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600",
    borderColor: "border-emerald-100"
  },
  { 
    id: "experience", 
    label: "Experience", 
    icon: Briefcase,
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600",
    borderColor: "border-amber-100"
  },
  { 
    id: "availability", 
    label: "Availability", 
    icon: Clock3,
    bgColor: "bg-teal-50",
    iconColor: "text-teal-600",
    borderColor: "border-teal-100"
  },
  { 
    id: "pricing", 
    label: "Pricing", 
    icon: Wallet,
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    borderColor: "border-indigo-100"
  },
  { 
    id: "social", 
    label: "Social Links", 
    icon: Globe,
    bgColor: "bg-cyan-50",
    iconColor: "text-cyan-600",
    borderColor: "border-cyan-100"
  },
  { 
    id: "media", 
    label: "Media", 
    icon: Camera,
    bgColor: "bg-rose-50",
    iconColor: "text-rose-600",
    borderColor: "border-rose-100"
  },
];

export default function EditTutorProfile() {
  const [activeSection, setActiveSection] = useState("personal");
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchTutorProfile();
  }, []);

  const fetchTutorProfile = async () => {
    try {
      const res = await getTutorProfileApi();
      setTutor(res.data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateTutorProfileApi(tutor);
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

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

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 lg:pb-12">
      {/* STICKY MOBILE HEADER */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 py-3.5 backdrop-blur-md shadow-xs lg:hidden">
        <span className="text-base font-semibold text-slate-900">
          Edit Profile
        </span>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-base font-medium text-white shadow-xs hover:bg-slate-800 disabled:opacity-50 transition-all"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save"}
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8 lg:pt-10">
        
        {/* DESKTOP HERO HEADER */}
        <div className="hidden lg:flex mb-8 items-center justify-between rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-indigo-50 border border-indigo-100 px-3 py-1 text-base font-medium text-indigo-900 mb-2">
              <Sparkles size={18} className="text-indigo-600" /> Premium Tutor Profile
            </div>
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              Edit Your Profile
            </h1>
            <p className="text-base font-normal text-slate-500 mt-0.5">
              Keep your professional details up-to-date to attract more students
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-base font-medium text-white transition-all hover:bg-slate-800 shadow-xs disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* SIDEBAR NAVIGATION */}
          <aside className="w-full lg:col-span-4 xl:col-span-3">
            <nav className="sticky top-8 w-full">
              
              {/* DESKTOP VERTICAL NAV WITH VIBRANT ICONS */}
              <div className="hidden lg:flex flex-col gap-2.5 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-xs">
                {SECTIONS.map((section) => (
                  <NavButton 
                    key={section.id} 
                    section={section} 
                    active={activeSection === section.id} 
                    onClick={() => setActiveSection(section.id)} 
                  />
                ))}
              </div>
              
              {/* MOBILE HORIZONTAL SCROLLER */}
              <div className="no-scrollbar flex w-screen -mx-4 gap-2 overflow-x-auto px-4 pb-2 snap-x scroll-px-4 lg:hidden">
                {SECTIONS.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  return (
                    <button 
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`flex shrink-0 snap-start items-center gap-2 rounded-xl border px-4 py-2.5 transition-all ${
                        isActive 
                          ? "border-slate-900 bg-slate-900 text-white shadow-xs" 
                          : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <div className={`p-1.5 rounded-md ${isActive ? "bg-white/20 text-white" : `${section.bgColor} ${section.iconColor}`}`}>
                        <Icon size={18} />
                      </div>
                      <span className="text-base font-medium whitespace-nowrap">
                        {section.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </nav>
          </aside>

          {/* MAIN FORM CONTENT AREA */}
          <main className="lg:col-span-8 xl:col-span-9 pb-10">
            <div className="min-h-[550px] rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-xs">
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
                </div>
              ) : (
                renderSection()
              )}
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}

// Nav Button Component with generous gaps and vibrant icon badges
function NavButton({ section, active, onClick }) {
  const Icon = section.icon;
  return (
    <button
      onClick={onClick}
      className={`group relative flex items-center gap-3.5 rounded-xl px-4 py-3 transition-all duration-200 ${
        active 
          ? "bg-slate-900 text-white shadow-xs" 
          : "text-slate-700 hover:bg-slate-50/80"
      }`}
    >
      {/* Active Left Indicator Bar */}
      {active && (
        <div className="absolute left-0 top-3 bottom-3 w-1 bg-indigo-400 rounded-r-full" />
      )}
      
      {/* Colorful Icon Badge Container */}
      <div className={`flex items-center justify-center p-2 rounded-lg transition-colors border ${
        active 
          ? "bg-white/10 border-white/20 text-white" 
          : `${section.bgColor} ${section.iconColor} ${section.borderColor}`
      }`}>
        <Icon size={18} />
      </div>

      <span className="text-base font-medium tracking-tight">
        {section.label}
      </span>
      
      {active ? (
        <ChevronRight size={18} className="ml-auto text-slate-300" />
      ) : (
        <ChevronRight size={18} className="ml-auto opacity-0 transition-opacity group-hover:opacity-40 text-slate-400" />
      )}
    </button>
  );
}