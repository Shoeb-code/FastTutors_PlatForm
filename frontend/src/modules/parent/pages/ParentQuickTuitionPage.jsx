import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  IndianRupee,
  GraduationCap,
  Sparkles,

  CheckCircle2,
  Clock,


  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";

export default function ParentQuickTuitionPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    subject: "",
    studentClass: "",
    board: "CBSE",
    teachingMode: "Offline",
    preferredTutorGender: "Any",
    fee: "",
    classesPerWeek: "",
    startDate: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const setFieldValue = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.subject.trim() || !formData.studentClass.trim()) {
      toast.error("Please fill in the subject and class details.");
      return;
    }

    try {
      setLoading(true);
      await api.post("/parents/quick-tuition", formData);
      toast.success("Tuition requirement posted successfully!");
      navigate("/parent/dashboard/posts");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to post tuition requirement"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Navigation & Status Header */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-medium text-slate-600 border border-slate-200 shadow-sm transition-all hover:border-slate-300 hover:text-slate-900 active:scale-95"
          >
            <ArrowLeft size={16} />
            Back to Dashboard
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-100">
            <Sparkles size={13} className="text-indigo-600" />
            Quick Post Mode
          </span>
        </div>

        {/* Main Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-slate-200/50"
        >
          {/* Header Banner */}
          <div className="relative border-b border-slate-100 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-6 py-7 sm:px-8">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner backdrop-blur-md border border-white/10">
                <GraduationCap size={28} />
              </div>

              <div className="space-y-1">
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Post Tuition Requirement
                </h1>
                <p className="text-sm font-medium text-indigo-200/90">
                  Connect with verified top-rated tutors near you in minutes
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <form onSubmit={handleSubmit} className="space-y-8 p-6 sm:p-8">
            
            {/* Section 1: Academic Info */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                1. Academic Overview
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Input
                  icon={BookOpen}
                  label="Subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Mathematics, Physics"
                />

                <Input
                  icon={GraduationCap}
                  label="Class / Grade"
                  name="studentClass"
                  required
                  value={formData.studentClass}
                  onChange={handleChange}
                  placeholder="e.g. Class 10th, Grade 12"
                />
              </div>

              {/* Board Selection Chips */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-700">
                  Education Board
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["CBSE", "ICSE", "State Board", "IB"].map((board) => (
                    <ChipButton
                      key={board}
                      label={board}
                      isSelected={formData.board === board}
                      onClick={() => setFieldValue("board", board)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Section 2: Format & Schedule */}
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                2. Learning Setup & Preferences
              </h2>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Mode Select */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Teaching Mode
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Offline", "Online", "Hybrid"].map((mode) => (
                      <ChipButton
                        key={mode}
                        label={mode}
                        isSelected={formData.teachingMode === mode}
                        onClick={() => setFieldValue("teachingMode", mode)}
                      />
                    ))}
                  </div>
                </div>

                {/* Tutor Gender Select */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">
                    Preferred Tutor Gender
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Any", "Male", "Female"].map((gender) => (
                      <ChipButton
                        key={gender}
                        label={gender}
                        isSelected={formData.preferredTutorGender === gender}
                        onClick={() => setFieldValue("preferredTutorGender", gender)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <Input
                  icon={IndianRupee}
                  label="Monthly Fee Budget (₹)"
                  name="fee"
                  type="number"
                  value={formData.fee}
                  onChange={handleChange}
                  placeholder="5000"
                />

                <Input
                  icon={Clock}
                  label="Classes Per Week"
                  name="classesPerWeek"
                  type="number"
                  value={formData.classesPerWeek}
                  onChange={handleChange}
                  placeholder="e.g. 3 or 5"
                />

                <Input
                  icon={CalendarDays}
                  label="Target Start Date"
                  name="startDate"
                  type="date"
                  value={formData.startDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Section 3: Notes & Additional Requests */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-700">
                  Additional Notes / Specific Needs
                </label>
                <span className="text-[11px] font-medium text-slate-400">Optional</span>
              </div>

              <div className="relative">
                <textarea
                  rows={4}
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Mention preferred timing slots, specific weak topics, exam targets, or house landmark..."
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-600/10"
                />
              </div>
            </div>

            {/* Sticky Action Footer */}
            <div className="sticky bottom-0 -mx-6 -mb-6 bg-white/90 p-6 backdrop-blur-md border-t border-slate-100 sm:-mx-8 sm:-mb-8 sm:p-8">
              <button
                type="submit"
                disabled={loading}
                className="relative inline-flex h-13 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-indigo-600 px-6 font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all hover:bg-indigo-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Publishing Requirement...</span>
                  </>
                ) : (
                  <>
                    <span>Publish Tuition Request</span>
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

// Reusable Input Component with Floating Focus Ring
function Input({ label, icon: Icon, required, ...props }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-semibold text-slate-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>

      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={18}
            className="pointer-events-none absolute left-4 text-slate-400 transition-colors"
          />
        )}

        <input
          {...props}
          className={`h-12 w-full rounded-2xl border border-slate-200 bg-slate-50/50 text-sm font-medium text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-600/10 ${
            Icon ? "pl-11 pr-4" : "px-4"
          }`}
        />
      </div>
    </div>
  );
}

// Segmented Option Selection Chip Component
function ChipButton({ label, isSelected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-11 w-full rounded-xl border text-xs font-semibold transition-all duration-150 active:scale-95 ${
        isSelected
          ? "border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm shadow-indigo-100"
          : "border-slate-200 bg-slate-50/50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900"
      }`}
    >
      {label}
    </button>
  );
}