// src/modules/tutors/pages/EditTutorProfile.jsx

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {User2,GraduationCap,Briefcase,Clock3,Wallet,Globe,Camera,Save,ChevronRight,Sparkles,ShieldCheck,} from "lucide-react";

import PersonalInfoForm from "../components/tutorEditProfile/PersonalInfoForm.jsx";
import TeachingInfoForm from "../components/tutorEditProfile/TeachingInfoForm";
import EducationForm from "../components/tutorEditProfile/EducationForm";
import WorkExperienceForm from "../components/tutorEditProfile/WorkExperienceForm";
import AvailabilityForm from "../components/tutorEditProfile/AvailabilityForm";
import PricingForm from "../components/tutorEditProfile/PricingForm";
import SocialLinksForm from "../components/tutorEditProfile/SocialLinksForm";
import ProfileMediaForm from "../components/tutorEditProfile/ProfileMediaForm";
import { getTutorProfileApi, updateTutorProfileApi } from "../services/tutorApi.js";

export default function EditTutorProfile() {
  const [activeSection, setActiveSection] =useState("personal");

  const [tutor,setTutor]=useState(null)
  const [loading, setLoading] =useState(true)

  useEffect(()=>{
    fetchTutotProfile()
  },[]);

  const fetchTutotProfile = async ()=>{
    try {
           const res=await getTutorProfileApi();
           setTutor(res.data);
    } catch (error) {
      toast.error("Failed to load profile");
    }
    finally {
      setLoading(false);
    }
  }

  const handleSave = async () => {
    try {
      setLoading(true);
      await updateTutorProfileApi(tutor);
      toast.success("Profile updated successfully");
    } catch (error) {
      toast.error(error.response?.data?.message ||"Update failed");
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
      case "personal": return <PersonalInfoForm   tutor={tutor} setTutor={setTutor} />;
      case "teaching": return <TeachingInfoForm  tutor={tutor} setTutor={setTutor} />;
      case "education": return <EducationForm  tutor={tutor} setTutor={setTutor} />;
      case "experience":return <WorkExperienceForm   tutor={tutor} setTutor={setTutor}/>;
      case "availability": return <AvailabilityForm  tutor={tutor} setTutor={setTutor} />;
      case "pricing":return <PricingForm   tutor={tutor} setTutor={setTutor} />;
      case "social":return <SocialLinksForm   tutor={tutor} setTutor={setTutor} />;
      case "media":return <ProfileMediaForm  tutor={tutor} setTutor={setTutor} />;
      default:return null;
    }
  };

  return (
    <div className="min-h-screen text-black bg-[#f5f7fb]">

      {/* Background Blur */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-100px] top-[-100px] h-[300px] w-[300px] rounded-full bg-blue-200/30 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-violet-200/30 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-[1600px] p-4 md:p-6 lg:p-8">

        {/* Top Header */}
        <div className="mb-8 overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_50px_rgba(15,23,42,0.06)]">

          <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">

            {/* Left */}
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                <Sparkles size={16} />
                Premium Tutor Profile
              </div>

              <h1 className="text-4xl font-bold text-slate-900">
                Edit Your Profile
              </h1>

              <p className="mt-2 max-w-xl text-slate-500">
                Improve profile visibility,
                attract more students, and
                build trust through a
                professional tutor profile.
              </p>
            </div>

            {/* Save */}
            <button
               onClick={handleSave}
               disabled={loading}
             className="flex items-center justify-center gap-2 rounded-[24px] bg-slate-900 px-8 py-4 font-semibold text-white transition hover:scale-[1.02] hover:bg-slate-800">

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

        <div className="grid gap-8 xl:grid-cols-12">

          {/* Sidebar */}
          <aside className="xl:col-span-3">
            <div className="sticky top-6 space-y-6">

              {/* Progress Card */}
              <div className="overflow-hidden rounded-[36px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-2xl">

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      Profile Completion
                    </p>

                    <h2 className="mt-2 text-4xl font-bold">
                      {profileCompletion}%
                    </h2>
                  </div>

                  <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-xl">
                    <ShieldCheck
                      size={28}
                    />
                  </div>
                </div>

                <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    style={{
                      width: `${profileCompletion}%`,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-300"
                  />
                </div>

                <p className="mt-4 text-sm text-slate-400">
                  Complete your profile to
                  get higher student trust.
                </p>
              </div>

              {/* Navigation */}
              <div className="rounded-[36px] border border-slate-200 bg-white p-5 shadow-[0_10px_40px_rgba(15,23,42,0.06)]">

                <h3 className="mb-5 text-lg font-bold text-slate-900">
                  Profile Sections
                </h3>

                <div className="space-y-2">
                  {sections.map((section) => {
                    const Icon = section.icon;
                    const active =activeSection ===section.id;
                    return (
                      <button
                        key={section.id}
                        onClick={() =>setActiveSection(section.id)}
                        className={`group flex w-full items-center justify-between rounded-[24px] px-4 py-4 transition-all duration-300 ${
                          active
                            ? "bg-slate-900 text-white shadow-xl"
                            : "hover:bg-slate-100 text-slate-700"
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
                            <Icon
                              size={18}
                            />
                          </div>

                          <span className="font-medium">
                            {
                              section.label
                            }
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
            <div className="rounded-[40px] border border-slate-200 bg-white p-6 shadow-[0_15px_60px_rgba(15,23,42,0.06)] md:p-8 lg:p-10">
              {renderSection()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}