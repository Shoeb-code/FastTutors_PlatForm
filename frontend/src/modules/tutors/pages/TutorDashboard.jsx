// src/modules/tutors/pages/TutorDashboard.jsx

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import TutorStats from "../components/tutorDashboard/TutorStats.jsx";
import TutorProfileSidebar from "../components/tutorDashboard/TutorProfileSidebar.jsx";
import TutorHeroCard from "../components/tutorDashboard/TutorHeroCard.jsx";
import TutorPersonalInfo from "../components/tutorDashboard/TutorPersonalInfo.jsx";
import TutorEducation from "../components/tutorDashboard/TutorEducation.jsx";
import TutorTeachingProfile from "../components/tutorDashboard/TutorTeachingProfile.jsx";
import TutorWorkExperience from "../components/tutorDashboard/TutorWorkExperience.jsx";

import { getTutorProfileApi } from "../services/tutorApi";

export default function TutorDashboard() {
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);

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
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-black" />
          <p className="mt-4 text-sm font-medium text-slate-500">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500 font-medium">Profile not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      <div className="mx-auto max-w-8xl px-4 pt-8 sm:px-6 lg:px-8">
        
        {/* HERO SECTION */}
        <TutorHeroCard tutor={tutor} />

        {/* MAIN LAYOUT GRID */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDEBAR (Sticky on desktop) */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-8 space-y-6">
              <TutorProfileSidebar tutor={tutor} />
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-8">
            
            {/* KPI STATS */}
            <TutorStats tutor={tutor} />

            {/* SPLIT LAYOUT: INFO & TEACHING */}
            <section className="grid grid-cols-1 2xl:grid-cols-2 gap-8">
              <TutorPersonalInfo tutor={tutor} />
              <TutorTeachingProfile tutor={tutor} />
            </section>

            {/* SPLIT LAYOUT: EXPERIENCE & EDUCATION */}
            <section className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <TutorWorkExperience tutor={tutor} />
              <TutorEducation tutor={tutor} />
            </section>
            
          </main>
        </div>
      </div>
    </div>
  );
}