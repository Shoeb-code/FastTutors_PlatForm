import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, GraduationCap, Clock3, RotateCcw, 
  BookOpen, ArrowRight, User, Calendar, Map as MapIcon 
} from "lucide-react";

import { getSubjectTuitions } from "../service/tuitionApi";
import { subjectConfig } from "../../../constants/subjectData.js";
import { useAuth } from "../../../context/AuthContext";

export default function SubjectTuitionsPage() {
  const navigate = useNavigate();
  const { subject } = useParams();
  const { isAuthenticated } = useAuth();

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
        const response = await getSubjectTuitions(subject);
        setTuitions(response?.data || []);
      } catch (error) {
        toast.error("Failed to fetch tuitions");
      } finally {
        setLoading(false);
      }
    };
    fetchTuitions();
  }, [subject]);

  const cities = useMemo(() => [...new Set(tuitions.map(t => t?.address?.city).filter(Boolean))], [tuitions]);
  const teachingModes = useMemo(() => [...new Set(tuitions.map(t => t?.teachingMode).filter(Boolean))], [tuitions]);
  const classes = useMemo(() => [...new Set(tuitions.map(t => t?.studentClass).filter(Boolean))], [tuitions]);

  const filteredTuitions = useMemo(() => {
    return tuitions.filter((t) => {
      return (!cityFilter || t?.address?.city === cityFilter) &&
             (!modeFilter || t?.teachingMode === modeFilter) &&
             (!classFilter || t?.studentClass === classFilter);
    });
  }, [tuitions, cityFilter, modeFilter, classFilter]);

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-slate-50"><div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" /></div>;

  return (
    <section className="min-h-screen bg-slate-50 pb-20">
      
      {/* --- HERO SECTION --- */}
      <div className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-5 py-8 lg:py-16 grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          <div>
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 mb-4 border border-indigo-100 uppercase tracking-wider">
              <BookOpen size={12} className="mr-2" /> {subject?.toUpperCase()} Programs
            </span>
            <h1 className="text-3xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {config?.title || `${formattedSubject} Tuition`}
            </h1>
            <p className="mt-3 lg:mt-6 text-base lg:text-xl text-slate-600 max-w-lg leading-relaxed">
              {config?.subtitle || "Find the best tuition opportunities near you. Connect with dedicated students today."}
            </p>
          </div>
          
          <div className="relative order-first lg:order-last">
             <img 
              src={config?.image} 
              alt={subject} 
              className="w-full h-40 lg:h-96 rounded-2xl lg:rounded-[2rem] shadow-xl object-cover" 
            />
          </div>
        </div>
      </div>

      {/* --- FILTER SECTION --- */}
      <div className="mx-auto -mt-8 lg:-mt-12 max-w-7xl px-5 relative z-10">
        <div className="rounded-2xl lg:rounded-3xl border border-slate-200 bg-white p-4 lg:p-6 shadow-xl shadow-slate-200/50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4 lg:mb-8">
            <div>
              <h2 className="text-lg lg:text-2xl font-bold text-slate-900">Available Opportunities</h2>
              <p className="text-xs lg:text-sm text-slate-500 font-medium">{filteredTuitions.length} active jobs found</p>
            </div>
            <button onClick={() => { setCityFilter(""); setModeFilter(""); setClassFilter(""); }} className="flex items-center gap-1 text-xs lg:text-sm font-bold text-indigo-600 hover:text-indigo-800 transition">
              <RotateCcw size={14} /> Reset Filters
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
             <FilterSelect value={cityFilter} onChange={setCityFilter} options={cities} label="All Cities" />
             <FilterSelect value={modeFilter} onChange={setModeFilter} options={teachingModes} label="Teaching Mode" />
             <FilterSelect value={classFilter} onChange={setClassFilter} options={classes} label="All Classes" />
          </div>
        </div>

        {/* --- GRID --- */}
        <div className="mt-8 lg:mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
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
      className="w-full h-10 lg:h-14 rounded-xl lg:rounded-2xl border border-slate-200 bg-slate-50 px-3 lg:px-5 focus:ring-2 focus:ring-indigo-500 outline-none transition text-xs lg:text-sm font-semibold text-slate-900"
    >
      <option value="">{label}</option>
      {options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  );
}

function TuitionCard({ tuition, navigate }) {
  const formattedDate = new Date(tuition.createdAt).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric"
  });

  return (
    <div className="group flex flex-col bg-white rounded-3xl border border-slate-100 p-6 lg:p-7 shadow-sm hover:border-indigo-200 hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-widest border border-indigo-100">
          <BookOpen size={12} /> {tuition.subject}
        </span>
        <div className="text-right">
          <p className="text-2xl font-black text-slate-900 leading-none">₹{tuition.fee}</p>
          <p className="text-[10px] uppercase font-bold text-slate-400 mt-1">Per Month</p>
        </div>
      </div>

      <div className="mb-6 flex-grow">
        <h3 className="text-xl font-bold text-slate-900 mb-3">Class {tuition.studentClass}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {tuition.description || "No specific requirements mentioned."}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-y-4 gap-x-2 mb-6 border-t border-slate-50 pt-6">
        <InfoItem icon={<GraduationCap size={14} />} label="Mode" value={tuition.teachingMode} />
        <InfoItem icon={<Clock3 size={14} />} label="Frequency" value={tuition.classInWeek || "Flexible"} />
        <InfoItem icon={<User size={14} />} label="Gender Pref." value={tuition.preferredTutorGender || "Any"} />
        <InfoItem icon={<Calendar size={14} />} label="Posted" value={formattedDate} />
      </div>

      <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl mb-6 border border-slate-100">
        <MapIcon size={16} className="text-indigo-500" />
        <span className="text-sm font-medium text-slate-700 truncate">
          {tuition.address?.location}, {tuition.address?.city}
        </span>
        <span className="ml-auto text-[10px] font-bold text-slate-500 bg-white px-2 py-1 rounded border border-slate-200">
          {tuition.address?.pincode}
        </span>
      </div>

      <button 
        onClick={() => navigate(`/tuition/${tuition._id}`)}
        className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 transition flex items-center justify-center gap-2 text-sm shadow-md shadow-slate-200"
      >
        View Details <ArrowRight size={16} />
      </button>
    </div>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1 mb-1">
        {icon} {label}
      </span>
      <span className="text-sm font-semibold text-slate-800">{value}</span>
    </div>
  );
}