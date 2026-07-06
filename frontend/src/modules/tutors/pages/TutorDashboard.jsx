// src/modules/tutors/pages/TutorDashboard.jsx

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import TutorStats from "../components/tutorDashboard/TutorStats.jsx";
import TutorProfileSidebar from "../components/tutorDashboard/TutorProfileSidebar.jsx";
import TutorHeroCard from "../components/tutorDashboard/TutorHeroCard.jsx";
import TutorPersonalInfo from "../components/tutorDashboard/TutorPersonalInfo.jsx";
import TutorEducation from "../components/tutorDashboard/TutorEducation.jsx";
import TutorTeachingProfile from "../components/tutorDashboard/TutorTeachingProfile.jsx";

import { getTutorProfileApi } from "../services/tutorApi";
import TutorWorkExperience from "../components/tutorDashboard/TutorWorkExperience.jsx";

export default function TutorDashboard() {
  
  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTutorProfile();
  }, []);

  const fetchTutorProfile =async () => {
      try {
        const response = await getTutorProfileApi();
        setTutor(response.data);
  
      } catch (error) {
        toast.error(error.response?.data?.message ||"Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

  /* Loading UI */
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f8fc]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

          <p className="mt-4 text-slate-500">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  /* No tutor found */
  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500">
          Tutor profile not found
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f6f8fc]">
      <div className="mx-auto max-w-[1500px] p-4 md:p-6 lg:p-8">

        {/* HERO */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
             <TutorHeroCard tutor={tutor} />
                  </div>

        {/* MAIN GRID */}
        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-12">

          {/* LEFT SIDEBAR */}
          <aside className="xl:col-span-3">
            <div className="sticky top-6  lg:col-span-4 ">
              <TutorProfileSidebar tutor={tutor}
              />
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <main className="space-y-8 xl:col-span-9">

            {/* STATS */}
            <TutorStats
              tutor={tutor}
            />

            {/* PROFILE INFO */}
            <section className="grid grid-cols-1 gap-8 2xl:grid-cols-12">

              {/* PERSONAL INFO */}
              <div className="2xl:col-span-7">
                <TutorPersonalInfo
                  tutor={tutor}
                />
              </div>

              {/* TEACHING PROFILE */}
              <div className="2xl:col-span-5">
                <TutorTeachingProfile
                  tutor={tutor}
                />
              </div>
            </section>

            {/* EDUCATION */}
            <section className="grid grid-cols-1 gap-8 xl:grid-cols-2">

           <TutorEducation
              tutor={tutor}
            />

           <TutorWorkExperience
            tutor={tutor}
            />
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}