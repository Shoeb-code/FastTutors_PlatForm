import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { 
  User2, GraduationCap, Briefcase, Clock3, Wallet, Globe, 
  Camera, Save, ChevronRight, Sparkles 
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

const SECTIONS = [
  { id: "personal", label: "Personal Info", icon: User2 },
  { id: "teaching", label: "Teaching Info", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "availability", label: "Availability", icon: Clock3 },
  { id: "pricing", label: "Pricing", icon: Wallet },
  { id: "social", label: "Social Links", icon: Globe },
  { id: "media", label: "Media", icon: Camera },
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
    <div className="min-h-screen bg-slate-50 pb-20 lg:pb-10">
      {/* Sticky Mobile Header */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between lg:hidden shadow-sm">
        <span className="font-bold text-slate-900">Edit Profile</span>
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-slate-800 disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 pt-6 lg:pt-10">
        {/* Desktop Header */}
        <div className="hidden lg:flex mb-8 items-center justify-between rounded-2xl bg-white p-6 shadow-sm border border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 uppercase tracking-wider mb-2">
              <Sparkles size={14} /> Premium Tutor Profile
            </div>
            <h1 className="text-3xl font-black text-slate-900">Edit Your Profile</h1>
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-bold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar / Navigation */}
          <aside className="lg:col-span-3 w-full">
            <nav className="sticky top-20 w-full">
              {/* Desktop: Premium SaaS Vertical Nav */}
              <div className="hidden lg:flex flex-col gap-1.5 bg-white rounded-2xl p-3 border border-slate-200 shadow-sm">
                {SECTIONS.map((section) => (
                  <NavButton key={section.id} section={section} active={activeSection === section.id} onClick={() => setActiveSection(section.id)} />
                ))}
              </div>
              
              {/* Mobile: Horizontal Pill Scroller */}
              <div className="flex lg:hidden overflow-x-auto w-screen -mx-4 px-4 pb-2 gap-2 hide-scroll snap-x scroll-px-4 flex-nowrap">
                {SECTIONS.map((section) => {
                  const Icon = section.icon;
                  const isActive = activeSection === section.id;
                  return (
                    <button 
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`flex-shrink-0 p-3 rounded-xl transition-all flex items-center justify-center snap-start ${
                        isActive 
                          ? 'bg-slate-900 text-white shadow-md' 
                          : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon size={20} />
                    </button>
                  );
                })}
              </div>
            </nav>
          </aside>

          {/* Main Form Area */}
          <main className="lg:col-span-9 pb-10">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 lg:p-10 shadow-sm min-h-[500px]">
              {loading ? (
                <div className="flex items-center justify-center h-full">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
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

function NavButton({ section, active, onClick }) {
  const Icon = section.icon;
  return (
    <button
      onClick={onClick}
      className={`group relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active 
          ? "bg-blue-50 text-blue-700 font-semibold" 
          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
      }`}
    >
      {/* Active Indicator Bar */}
      {active && (
        <div className="absolute left-0 top-2 bottom-2 w-1 bg-blue-600 rounded-full" />
      )}
      
      <Icon size={18} className={active ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"} />
      <span className="text-sm">{section.label}</span>
      
      {active && (
        <ChevronRight size={16} className="ml-auto opacity-50" />
      )}
    </button>
  );
}