// src/modules/tutors/pages/TutorDashboard.jsx

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { 
  User, 
  BookOpen, 
  Briefcase, 
  GraduationCap 
} from "lucide-react";

import TutorStats from "../components/tutorDashboard/TutorStats.jsx";
import TutorProfileSidebar from "../components/tutorDashboard/TutorProfileSidebar.jsx";
import TutorHeroCard from "../components/tutorDashboard/TutorHeroCard.jsx";
import TutorPersonalInfo from "../components/tutorDashboard/TutorPersonalInfo.jsx";
import TutorEducation from "../components/tutorDashboard/TutorEducation.jsx";
import TutorTeachingProfile from "../components/tutorDashboard/TutorTeachingProfile.jsx";
import TutorWorkExperience from "../components/tutorDashboard/TutorWorkExperience.jsx";

import { getTutorProfileApi } from "../services/tutorApi";
import { Skeleton } from "../../../shared/ui/Skeleton";

export default function TutorDashboard() {
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("personal");

  useEffect(() => {
    fetchTutorProfile();
  }, []);

  const fetchTutorProfile = async () => {
    try {
      const response = await getTutorProfileApi();
      setTutor(response.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/50 pb-20">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
          {/* Hero Skeleton */}
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <Skeleton className="h-20 w-20 rounded-2xl shrink-0" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-7 w-48 rounded-xl" />
                <Skeleton className="h-4 w-72 rounded-md" />
              </div>
              <Skeleton className="h-11 w-32 rounded-xl" />
            </div>
          </div>
          {/* Stats Skeleton */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2">
                <Skeleton className="h-4 w-20 rounded" />
                <Skeleton className="h-7 w-16 rounded-lg" />
              </div>
            ))}
          </div>
          {/* Main Content Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
            <Skeleton className="h-72 rounded-3xl" />
            <Skeleton className="h-96 rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="font-medium text-slate-500">Profile not found.</p>
      </div>
    );
  }

  // Navigation tabs (Overview removed)
  const navTabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "teaching", label: "Teaching Profile", icon: BookOpen },
    { id: "experience", label: "Work Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <div className="mx-auto max-w-8xl px-4 pt-8 sm:px-6 lg:px-8">
        
        {/* HERO SECTION */}
        <TutorHeroCard tutor={tutor} />

        {/* MAIN LAYOUT GRID */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* LEFT SIDEBAR (Sticky on desktop) */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-8 space-y-6">
              <TutorProfileSidebar tutor={tutor} />
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="space-y-6 lg:col-span-8 xl:col-span-9">
            
            {/* KPI STATS BAR (Always visible at the top) */}
            <TutorStats tutor={tutor} />

            {/* NAVIGATION HEADER BAR */}
            <div className="no-scrollbar overflow-x-auto rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xs">
              <nav className="flex min-w-max gap-2">
                {navTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 rounded-xl px-5 py-3 text-[16px] font-bold transition-all ${
                        isActive
                          ? "bg-slate-900 text-white shadow-sm"
                          : "text-slate-500 hover:bg-slate-100/80 hover:text-slate-900"
                      }`}
                    >
                      <Icon size={18} />
                      {tab.label}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* DYNAMIC TAB CONTENT */}
            <div>
              {/* PERSONAL INFO TAB */}
              {activeTab === "personal" && (
                <div className="max-w-4xl">
                  <TutorPersonalInfo tutor={tutor} />
                </div>
              )}

              {/* TEACHING PROFILE TAB */}
              {activeTab === "teaching" && (
                <div className="max-w-4xl">
                  <TutorTeachingProfile tutor={tutor} />
                </div>
              )}

              {/* WORK EXPERIENCE TAB */}
              {activeTab === "experience" && (
                <div className="max-w-4xl">
                  <TutorWorkExperience tutor={tutor} />
                </div>
              )}

              {/* EDUCATION TAB */}
              {activeTab === "education" && (
                <div className="max-w-4xl">
                  <TutorEducation tutor={tutor} />
                </div>
              )}
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}