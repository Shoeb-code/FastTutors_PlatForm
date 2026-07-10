import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { getTutorByIdApi } from "../service/tuitionApi";

import TutorProfileHeader from "../components/tutorProfile/TutorProfileHeader";
import TutorTabs from "../components/tutorProfile/TutorTabs";
import TutorSidebar from "../components/tutorProfile/TutorSidebar";
import TutorAbout from "../components/tutorProfile/TutorAbout";
import TutorTeaching from "../components/tutorProfile/TutorTeaching";
import TutorEducation from "../components/tutorProfile/TutorEducation";
import TutorWorkExperience from "../components/tutorProfile/TutorExperience";
import TutorAvailability from "../components/tutorProfile/TutorAvailability";
import TutorReviews from "../components/tutorProfile/TutorReviews";

export default function TutorProfilePage() {

  const { id } = useParams();

  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("about");

  useEffect(() => {
    fetchTutor();
  }, [id]);

  const fetchTutor = async () => {
    try {

      setLoading(true);
      const response = await getTutorByIdApi(id);
      setTutor(response.tutor);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);

    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="text-lg font-semibold text-slate-600">
          Loading Tutor...
        </div>

      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="rounded-3xl bg-white p-10 shadow-sm">

          <h2 className="text-2xl font-bold">
            Tutor not found
          </h2>

        </div>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-7xl px-4 py-5 lg:px-8">

        {/* Hero */}

        <TutorProfileHeader tutor={tutor} />

        {/* Sticky Tabs */}
        <div className="my-6">
          <TutorTabs
             activeTab={activeTab}
             setActiveTab={setActiveTab}
                       />
        </div>

        {/* Main */}
        <div className="mt-6">

          <main className="space-y-6">

            {activeTab === "about" && (
                 <TutorAbout tutor={tutor} /> )}

           {activeTab === "teaching" && (
                 <TutorTeaching tutor={tutor} /> )}

           {activeTab === "education" && (
                 <TutorEducation tutor={tutor} /> )}

           {activeTab === "experience" && (
                 <TutorWorkExperience tutor={tutor} /> )}

           {activeTab === "availability" && (
                 <TutorAvailability tutor={tutor} /> )}

           {activeTab === "reviews" && (
                 <TutorReviews tutor={tutor} />  )}

          </main>
        </div>
      </div>
    </div>

  );

}