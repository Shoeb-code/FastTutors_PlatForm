import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { AnimatePresence } from "framer-motion";
import { 
  Search, GraduationCap, Clock3, RotateCcw, 
  BookOpen, ArrowRight, User, Calendar, Map as MapIcon 
} from "lucide-react";

import { getSubjectTuitions } from "../service/tuitionApi";
import { subjectConfig } from "../../../constants/subjectData.js";
import { useAuth } from "../../../context/AuthContext";
import { Skeleton, TuitionGridSkeleton } from "../../../shared/ui/Skeleton";

export default function SubjectTuitionsPage() {
  const navigate = useNavigate();
  const { subject } = useParams();
  const { isAuthenticated } = useAuth();

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  const limit = 10;

  const [loading, setLoading] = useState(true);
  const [tuitions, setTuitions] = useState([]);
  const [cityFilter, setCityFilter] = useState("");
  const [modeFilter, setModeFilter] = useState("");
  const [classFilter, setClassFilter] = useState("");

  const formattedSubject = subject ? subject.charAt(0).toUpperCase() + subject.slice(1) : "";
  const config = subjectConfig[formattedSubject];

  useEffect(() => {
    if (!subject) return;
    const fetchTuitions = async () => {
      try {
        setLoading(true);
        const response = await getSubjectTuitions(subject, page, limit);

        // Safely parse array data regardless of response wrapping
        const fetchedTuitions =
          response?.data?.tuitions ||
          (Array.isArray(response?.data) ? response.data : []);

        setTuitions(Array.isArray(fetchedTuitions) ? fetchedTuitions : []);
        setPagination(response?.data?.pagination || null);
      } catch (error) {
        console.error("Fetch tuitions error:", error);
        toast.error("Failed to fetch tuitions");
        setTuitions([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTuitions();
  }, [subject, page]);

  // Fallback to empty array if state is corrupted
  const safeTuitions = Array.isArray(tuitions) ? tuitions : [];

  const cities = useMemo(
    () => [...new Set(safeTuitions.map((t) => t?.address?.city).filter(Boolean))],
    [safeTuitions]
  );
  const teachingModes = useMemo(
    () => [...new Set(safeTuitions.map((t) => t?.teachingMode).filter(Boolean))],
    [safeTuitions]
  );
  const classes = useMemo(
    () => [...new Set(safeTuitions.map((t) => t?.studentClass).filter(Boolean))],
    [safeTuitions]
  );

  const filteredTuitions = useMemo(() => {
    return safeTuitions.filter((t) => {
      return (
        (!cityFilter || t?.address?.city === cityFilter) &&
        (!modeFilter || t?.teachingMode === modeFilter) &&
        (!classFilter || t?.studentClass === classFilter)
      );
    });
  }, [safeTuitions, cityFilter, modeFilter, classFilter]);

  if (loading) {
    return (
      <section className="min-h-screen bg-slate-50 pb-20">
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-8 lg:grid-cols-2 lg:gap-12 lg:py-16">
            <div className="space-y-4">
              <Skeleton className="h-6 w-36 rounded-full" />
              <Skeleton className="h-12 w-3/4 rounded-2xl" />
              <Skeleton className="h-5 w-full rounded-lg" />
              <Skeleton className="h-5 w-4/5 rounded-lg" />
            </div>
            <Skeleton className="h-40 w-full rounded-2xl lg:h-80 lg:rounded-[2rem]" />
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 pt-8">
          <TuitionGridSkeleton count={6} />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 pb-20">
      
      {/* --- HERO SECTION --- */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-8 lg:grid-cols-2 lg:gap-12 lg:py-16">
          <div>
            <span className="mb-4 inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <BookOpen size={12} className="mr-2" /> {subject?.toUpperCase()} Programs
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight leading-tight text-slate-900 lg:text-7xl">
              {config?.title || `${formattedSubject} Tuition`}
            </h1>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-slate-600 lg:mt-6 lg:text-xl">
              {config?.subtitle || "Find the best tuition opportunities near you. Connect with dedicated students today."}
            </p>
          </div>

          <div className="relative order-first lg:order-last">
            <img
              src={config?.image}
              alt={subject}
              className="h-40 w-full rounded-2xl object-cover shadow-xl lg:h-96 lg:rounded-[2rem]"
            />
          </div>
        </div>
      </div>

      {/* --- FILTER SECTION --- */}
      <div className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 lg:-mt-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-200/50 lg:rounded-3xl lg:p-6">
          <div className="mb-4 flex flex-col justify-between gap-3 md:flex-row md:items-center lg:mb-8">
            <div>
              <h2 className="text-lg font-bold text-slate-900 lg:text-2xl">Available Opportunities</h2>
              <p className="text-xs font-medium text-slate-500 lg:text-sm">
                {filteredTuitions.length} active jobs found
              </p>
            </div>
            <button
              onClick={() => {
                setCityFilter("");
                setModeFilter("");
                setClassFilter("");
              }}
              className="flex items-center gap-1 text-xs font-bold text-indigo-600 transition hover:text-indigo-800 lg:text-sm"
            >
              <RotateCcw size={14} /> Reset Filters
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <FilterSelect value={cityFilter} onChange={setCityFilter} options={cities} label="All Cities" />
            <FilterSelect value={modeFilter} onChange={setModeFilter} options={teachingModes} label="Teaching Mode" />
            <FilterSelect value={classFilter} onChange={setClassFilter} options={classes} label="All Classes" />
          </div>
        </div>

        {/* --- GRID --- */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8 xl:grid-cols-3">
          <AnimatePresence>
            {filteredTuitions.length === 0 ? (
              <div className="col-span-full py-20 text-center text-slate-400">
                <Search size={48} className="mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold text-slate-900">No matches found</h3>
              </div>
            ) : (
              filteredTuitions.map((t) => (
                <TuitionCard key={t._id} tuition={t} navigate={navigate} />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// --- HELPERS ---

function FilterSelect({ value, onChange, options, label }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-900 outline-none transition focus:ring-2 focus:ring-indigo-500 lg:h-14 lg:rounded-2xl lg:px-5 lg:text-sm"
    >
      <option value="">{label}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
}

function TuitionCard({ tuition, navigate }) {
  const formattedDate = new Date(tuition.createdAt).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="group flex flex-col rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-indigo-200 hover:shadow-xl lg:p-7">
      <div className="mb-6 flex items-start justify-between">
        <span className="flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-indigo-700">
          <BookOpen size={12} /> {tuition.subject}
        </span>
        <div className="text-right">
          <p className="text-2xl font-black leading-none text-slate-900">₹{tuition.fee}</p>
          <p className="mt-1 text-[10px] font-bold uppercase text-slate-400">Per Month</p>
        </div>
      </div>

      <div className="mb-6 flex-grow">
        <h3 className="mb-3 text-xl font-bold text-slate-900">Class {tuition.studentClass}</h3>
        <p className="text-sm leading-relaxed text-slate-600">
          {tuition.description || "No specific requirements mentioned."}
        </p>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-x-2 gap-y-4 border-t border-slate-50 pt-6">
        <InfoItem icon={<GraduationCap size={14} />} label="Mode" value={tuition.teachingMode} />
        <InfoItem icon={<Clock3 size={14} />} label="Frequency" value={tuition.classInWeek || "Flexible"} />
        <InfoItem icon={<User size={14} />} label="Gender Pref." value={tuition.preferredTutorGender || "Any"} />
        <InfoItem icon={<Calendar size={14} />} label="Posted" value={formattedDate} />
      </div>

      <div className="mb-6 flex items-center gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3">
        <MapIcon size={16} className="text-indigo-500" />
        <span className="truncate text-sm font-medium text-slate-700">
          {tuition.address?.location}, {tuition.address?.city}
        </span>
        <span className="ml-auto rounded border border-slate-200 bg-white px-2 py-1 text-[10px] font-bold text-slate-500">
          {tuition.address?.pincode}
        </span>
      </div>

      <button
        onClick={() => navigate(`/tuition/${tuition._id}`)}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3.5 text-sm font-bold text-white shadow-md shadow-slate-200 transition hover:bg-indigo-600"
      >
        View Details <ArrowRight size={16} />
      </button>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex flex-col">
      <span className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase text-slate-400">
        {icon} {label}
      </span>
      <span className="text-sm font-semibold text-slate-800">{value}</span>
    </div>
  );
}