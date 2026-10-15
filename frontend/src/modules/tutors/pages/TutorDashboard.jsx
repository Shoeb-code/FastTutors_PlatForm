// src/modules/tutors/pages/TutorDashboard.jsx

import { useEffect, useState, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { 
  User, 
  BookOpen, 
  Briefcase, 
  GraduationCap,
  Sparkles,
  Search,
  FileEdit,
  Send,
  Coins,
  ArrowRight,
  Clock,
  MapPin,
  CheckCircle2,
  CalendarDays
} from "lucide-react";

import TutorProfileSidebar from "../components/tutorDashboard/TutorProfileSidebar.jsx";
import TutorHeroCard from "../components/tutorDashboard/TutorHeroCard.jsx";
import TutorPersonalInfo from "../components/tutorDashboard/TutorPersonalInfo.jsx";
import TutorEducation from "../components/tutorDashboard/TutorEducation.jsx";
import TutorTeachingProfile from "../components/tutorDashboard/TutorTeachingProfile.jsx";
import TutorWorkExperience from "../components/tutorDashboard/TutorWorkExperience.jsx";

import { getTutorProfileApi } from "../services/tutorApi";
import { Skeleton } from "../../../shared/ui/Skeleton";

export default function TutorDashboard() {
  const navigate = useNavigate();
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
      toast.error(error.response?.data?.message || "Failed to load profile details");
    } finally {
      setLoading(false);
    }
  };

  // Dynamic Profile Strength Score without green
  const profileScore = useMemo(() => {
    if (!tutor) return 0;
    let score = 0;
    if (tutor.headline?.trim()) score += 15;
    if (tutor.bio?.trim()) score += 15;
    if (tutor.profilePhoto?.trim()) score += 20;
    if (tutor.subjects?.length > 0) score += 20;
    if (Number(tutor.pricing?.hourlyRate) > 0 || Number(tutor.pricing?.monthlyRate) > 0) score += 15;
    if (tutor.location?.city?.trim()) score += 15;
    return Math.min(100, score);
  }, [tutor]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/60 pb-20">
        <div className="w-full max-w-[1720px] mx-auto px-4 py-8 sm:px-6 lg:px-10 xl:px-12 space-y-8">
          {/* Hero Skeleton */}
          <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 sm:p-10 space-y-4">
            <div className="space-y-3">
              <Skeleton className="h-6 w-40 rounded-full bg-slate-800" />
              <Skeleton className="h-10 w-72 rounded-xl bg-slate-800" />
              <Skeleton className="h-4 w-96 rounded-md bg-slate-800" />
            </div>
          </div>

          {/* Action Boxes Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-xl" />
                  <div className="space-y-1.5">
                    <Skeleton className="h-4 w-36 rounded" />
                    <Skeleton className="h-3 w-48 rounded" />
                  </div>
                </div>
                <Skeleton className="h-4 w-4 rounded-full" />
              </div>
            ))}
          </div>

          {/* Main Content Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8">
            <Skeleton className="h-96 rounded-3xl" />
            <Skeleton className="h-[500px] rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center space-y-3">
          <p className="text-lg font-bold text-slate-900">Profile Not Found</p>
          <p className="text-sm text-slate-500">Please sign in again or verify your account credentials.</p>
          <button
            onClick={() => navigate("/login")}
            className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Navigation tabs
  const navTabs = [
    { id: "personal", label: "Personal Information", icon: User },
    { id: "teaching", label: "Teaching Profile", icon: BookOpen },
    { id: "experience", label: "Work Experience", icon: Briefcase },
    { id: "education", label: "Education & Degrees", icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-slate-50/60 pb-28 lg:pb-20">
      <div className="w-full max-w-[1720px] mx-auto px-4 pt-6 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        
        {/* PREMIUM SAAS HERO COMMAND CENTER */}
        <TutorHeroCard tutor={tutor} />

        {/* COMPACT ACTION BOXES */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Box 1: Browse Tuition Requests */}
          <Link
            to="/recent-tuitions"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs hover:border-blue-400 hover:shadow-xs transition-all"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
                <Search size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                  Browse Tuition Requests
                </h3>
                <p className="text-xs text-slate-500 truncate">
                  {tutor?.location?.city ? `Explore postings in ${tutor.location.city}` : "Explore live parent postings"}
                </p>
              </div>
            </div>
            <ArrowRight size={16} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all shrink-0" />
          </Link>

          {/* Box 2: Applied Tuitions & Leads */}
          <Link
            to="/tutors/applied-tuitions"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs hover:border-indigo-400 hover:shadow-xs transition-all"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors shrink-0">
                <Send size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                  Applied Tuitions & Leads
                </h3>
                <p className="text-xs text-slate-500 truncate">
                  View unlocked parent phone numbers
                </p>
              </div>
            </div>
            <ArrowRight size={16} className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all shrink-0" />
          </Link>

          {/* Box 3: Edit Profile */}
          <Link
            to="/tutor/edit-profile"
            className="group flex items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs hover:border-slate-400 hover:shadow-xs transition-all"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="p-2.5 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 group-hover:bg-slate-900 group-hover:text-white transition-colors shrink-0">
                <FileEdit size={18} />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-slate-900 transition-colors truncate">
                  Profile Settings
                </h3>
                <p className="text-xs text-slate-500 truncate">
                  Update fees, demo classes & serviced areas
                </p>
              </div>
            </div>
            <ArrowRight size={16} className="text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all shrink-0" />
          </Link>
        </div>

        {/* MAIN LAYOUT: SIDEBAR + CONTENT TABS */}
        <div className="mt-8 flex flex-col lg:flex-row gap-8 items-start">
          
          {/* LEFT SIDEBAR (Sticky on desktop) */}
          <aside className="w-full lg:w-80 xl:w-88 shrink-0 lg:sticky lg:top-24 z-20">
            <TutorProfileSidebar tutor={tutor} />
          </aside>

          {/* MAIN TABBED CONTENT AREA */}
          <main className="flex-1 min-w-0 w-full space-y-6">
            
            {/* SAAS NAVIGATION SEGMENTED BAR */}
            <div className="no-scrollbar overflow-x-auto rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-2xs">
              <nav className="flex min-w-max gap-1.5">
                {navTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-slate-900 text-white shadow-xs"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      <Icon size={16} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* DYNAMIC TAB COMPONENT */}
            <div className="w-full">
              {activeTab === "personal" && (
                <div className="w-full animate-in fade-in duration-200">
                  <TutorPersonalInfo tutor={tutor} />
                </div>
              )}

              {activeTab === "teaching" && (
                <div className="w-full animate-in fade-in duration-200">
                  <TutorTeachingProfile tutor={tutor} />
                </div>
              )}

              {activeTab === "experience" && (
                <div className="w-full animate-in fade-in duration-200">
                  <TutorWorkExperience tutor={tutor} />
                </div>
              )}

              {activeTab === "education" && (
                <div className="w-full animate-in fade-in duration-200">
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