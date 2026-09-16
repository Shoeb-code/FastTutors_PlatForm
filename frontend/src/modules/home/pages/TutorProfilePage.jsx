import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, ArrowLeft, RefreshCw } from "lucide-react";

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
  const navigate = useNavigate();

  const [tutor, setTutor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("about");

  const fetchTutor = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await getTutorByIdApi(id);
      
      const tutorData =
        response?.data?.tutor ||
        response?.tutor ||
        (response?.data?._id ? response.data : null);

      setTutor(tutorData);
    } catch (error) {
      console.error("Failed to fetch tutor details:", error);
      setTutor(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchTutor();
  }, [fetchTutor]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
          <p className="text-base font-semibold text-slate-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <AlertCircle size={28} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Tutor Not Found</h2>
          <p className="mt-2 text-base leading-relaxed text-slate-600">
            The profile you are looking for doesn't exist or may have been removed.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => navigate(-1)}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 py-3 text-base font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <ArrowLeft size={18} /> Go Back
            </button>
            <button
              onClick={fetchTutor}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3 text-base font-semibold text-white transition hover:bg-indigo-700"
            >
              <RefreshCw size={18} /> Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20 text-slate-800 text-base lg:text-lg">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        
        {/* Header Hero */}
        <TutorProfileHeader tutor={tutor} />

        {/* Sticky Tabs */}
        <div className="sticky top-0 z-20 my-8 bg-slate-50/90 backdrop-blur-md py-3">
          <TutorTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Main Content + Sidebar */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <main className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-8 text-base leading-relaxed text-slate-700"
              >
                {activeTab === "about" && <TutorAbout tutor={tutor} />}
                {activeTab === "teaching" && <TutorTeaching tutor={tutor} />}
                {activeTab === "education" && <TutorEducation tutor={tutor} />}
                {activeTab === "experience" && <TutorWorkExperience tutor={tutor} />}
                {activeTab === "availability" && <TutorAvailability tutor={tutor} />}
                {activeTab === "reviews" && <TutorReviews tutor={tutor} />}
              </motion.div>
            </AnimatePresence>
          </main>

          <aside className="lg:col-span-1">
            <div className="sticky top-28">
              <TutorSidebar tutor={tutor} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}