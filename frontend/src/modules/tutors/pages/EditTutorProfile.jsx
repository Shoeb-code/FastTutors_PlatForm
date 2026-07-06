// src/modules/tutors/pages/EditTutorProfile.jsx

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { User2,GraduationCap,Briefcase,Clock3,Wallet,Globe,Camera,Save,ChevronRight,
  Sparkles, ShieldCheck,} from "lucide-react";

import PersonalInfoForm from "../components/tutorEditProfile/PersonalInfoForm.jsx";
import TeachingInfoForm from "../components/tutorEditProfile/TeachingInfoForm";
import EducationForm from "../components/tutorEditProfile/EducationForm";
import WorkExperienceForm from "../components/tutorEditProfile/WorkExperienceForm";
import AvailabilityForm from "../components/tutorEditProfile/AvailabilityForm";
import PricingForm from "../components/tutorEditProfile/PricingForm";
import SocialLinksForm from "../components/tutorEditProfile/SocialLinksForm";
import ProfileMediaForm from "../components/tutorEditProfile/ProfileMediaForm";

import { getTutorProfileApi,updateTutorProfileApi, } from "../services/tutorApi.js";

export default function EditTutorProfile() {

  const [activeSection, setActiveSection] = useState("personal");
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);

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
    try {
      setLoading(true);

      await updateTutorProfileApi(tutor);
      toast.success( "Profile updated successfully" );

    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed" );
    } finally {
      setLoading(false);
    }
  };

  const profileCompletion = 72;

  const sections = [
    {
      id: "personal",
      label: "Personal Info",
      icon: User2,
    },
    {
      id: "teaching",
      label: "Teaching Info",
      icon: Briefcase,
    },
    {
      id: "education",
      label: "Education",
      icon: GraduationCap,
    },
    {
      id: "experience",
      label: "Experience",
      icon: Briefcase,
    },
    {
      id: "availability",
      label: "Availability",
      icon: Clock3,
    },
    {
      id: "pricing",
      label: "Pricing",
      icon: Wallet,
    },
    {
      id: "social",
      label: "Social Links",
      icon: Globe,
    },
    {
      id: "media",
      label: "Media",
      icon: Camera,
    },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case "personal":
        return (
          <PersonalInfoForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      case "teaching":
        return (
          <TeachingInfoForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      case "education":
        return (
          <EducationForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      case "experience":
        return (
          <WorkExperienceForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      case "availability":
        return (
          <AvailabilityForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      case "pricing":
        return (
          <PricingForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      case "social":
        return (
          <SocialLinksForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      case "media":
        return (
          <ProfileMediaForm
            tutor={tutor}
            setTutor={setTutor}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-black">

      {/* Background Blur */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-20 -top-20 h-56 w-56 lg:h-[300px] lg:w-[300px] rounded-full bg-blue-200/30 blur-[100px] lg:blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-56 w-56 lg:h-[300px] lg:w-[300px] rounded-full bg-violet-200/30 blur-[100px] lg:blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1600px] p-3 sm:p-4 md:p-6 lg:p-8">
                {/* Top Header */}
        <div className="mb-5 lg:mb-8 overflow-hidden rounded-2xl lg:rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_50px_rgba(15,23,42,0.06)]">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between p-4 sm:p-5 md:p-6 lg:p-8">

            {/* Left */}
            <div className="flex-1">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs sm:text-sm font-semibold text-blue-700">
                <Sparkles size={15} />
                Premium Tutor Profile
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900">
                Edit Your Profile
              </h1>

              <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-500 leading-6">
                Improve profile visibility, attract more students,
                and build trust through a professional tutor profile.
              </p>

            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={loading}
              className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl lg:rounded-[24px] bg-slate-900 px-5 lg:px-8 py-3 lg:py-4 text-sm lg:text-base font-semibold text-white transition hover:bg-slate-800 hover:scale-[1.02]"
            >
              {loading ? (
                <>
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Save Changes
                </>
              )}
            </button>

          </div>
        </div>

        <div className="grid gap-5 lg:gap-8 xl:grid-cols-12">

          {/* Sidebar */}
          <aside className="xl:col-span-3 w-full max-w-[360px] mx-auto xl:max-w-none">

            <div className="sticky top-6 space-y-5 lg:space-y-6">

              {/* Progress Card */}
                
                <div className="mx-auto w-full max-w-[345px] lg:max-w-full overflow-hidden rounded-2xl lg:rounded-[36px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-3 sm:p-4 lg:p-6 text-white shadow-xl">

  <div className="flex items-center justify-between">

    <div>
      <p className="text-[10px] sm:text-xs lg:text-sm text-slate-400">
        Profile Completion
      </p>

      <h2 className="mt-1 text-2xl lg:text-4xl font-bold">
        {profileCompletion}%
      </h2>
    </div>

    <div className="flex h-10 w-10 lg:h-16 lg:w-16 items-center justify-center rounded-xl lg:rounded-2xl bg-white/10">
      <ShieldCheck
        size={18}
        className="lg:h-7 lg:w-7"
      />
    </div>

  </div>

  <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
    <div
      style={{ width: `${profileCompletion}%` }}
      className="h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-300"
    />
  </div>

  <p className="mt-3 text-[11px] sm:text-xs lg:text-sm leading-5 text-slate-400">
    Complete your profile to get higher student trust.
  </p>

</div>
                            {/* Navigation */}
              <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-white p-4 lg:p-5 shadow-[0_10px_40px_rgba(15,23,42,0.06)]">

                <h3 className="mb-4 lg:mb-5 text-base lg:text-lg font-bold text-slate-900">
                  Profile Sections
                </h3>

                {/* Mobile */}
                {/* Mobile */}
<div className="xl:hidden -mx-4 px-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory">

  <div className="flex w-max gap-2 pb-2">

    {sections.map((section) => {
      const Icon = section.icon;
      const active = activeSection === section.id;

      return (
        <button
          key={section.id}
          onClick={() => setActiveSection(section.id)}
          className={`snap-start flex-shrink-0 w-[84px] rounded-xl transition-all duration-300 ${
            active
              ? "bg-slate-900 text-white shadow-md"
              : "bg-slate-100 text-slate-700"
          }`}
        >
          <div className="flex flex-col items-center justify-center gap-2 px-2 py-3">

            <div
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                active
                  ? "bg-white/10"
                  : "bg-white"
              }`}
            >
              <Icon size={16} />
            </div>

            <span className="text-[10px] font-medium leading-3 text-center">
              {section.label}
            </span>

          </div>
        </button>
      );
    })}

  </div>

</div>

                {/* Desktop */}
                <div className="hidden xl:block space-y-2">

                  {sections.map((section) => {
                    const Icon = section.icon;
                    const active =
                      activeSection === section.id;

                    return (
                      <button
                        key={section.id}
                        onClick={() =>
                          setActiveSection(section.id)
                        }
                        className={`group flex w-full items-center justify-between rounded-[24px] px-4 py-4 transition-all duration-300 ${
                          active
                            ? "bg-slate-900 text-white shadow-xl"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        <div className="flex items-center gap-4">

                          <div
                            className={`rounded-2xl p-3 ${
                              active
                                ? "bg-white/10"
                                : "bg-slate-100"
                            }`}
                          >
                            <Icon size={18} />
                          </div>

                          <span className="font-medium">
                            {section.label}
                          </span>

                        </div>

                        <ChevronRight
                          size={18}
                          className={`transition-transform ${
                            active
                              ? "translate-x-1"
                              : "group-hover:translate-x-1"
                          }`}
                        />
                      </button>
                    );
                  })}

                </div>

              </div>

            </div>

          </aside>
                    {/* Content */}
          <main className="xl:col-span-9">

            <div className="rounded-2xl lg:rounded-[40px] border border-slate-200 bg-white p-4 sm:p-6 md:p-8 lg:p-10 shadow-[0_15px_60px_rgba(15,23,42,0.06)]">

              {loading ? (
                <div className="flex min-h-[400px] items-center justify-center">
                  <div className="flex flex-col items-center gap-4">

                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />

                    <p className="text-sm lg:text-base text-slate-500">
                      Loading profile...
                    </p>

                  </div>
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