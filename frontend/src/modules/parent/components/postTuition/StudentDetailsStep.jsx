import { motion } from "framer-motion";
import { GraduationCap, BookOpen, School, Users } from "lucide-react";

export default function StudentDetailsStep({ formData, updateFormData }) {

  const classes = [
    "Nursery", "LKG", "UKG", "1st", "2nd", "3rd", "4th", "5th", 
    "6th", "7th", "8th", "9th", "10th", "11th", "12th", "JEE", "NEET"
  ];

  const boards = ["CBSE", "ICSE", "IB", "IGCSE", "State Board", "Other"];

  const subjects = [
    "Mathematics", "Science", "Physics", "Chemistry", "Biology", 
    "English", "Hindi", "Social Science", "Computer Science", "Accounts",
    "Economics" ,"All Subjects"
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 will-change-transform"
    >
      {/* HEADER */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-50 px-3 py-1">
          <GraduationCap size={14} className="text-indigo-600" />
          <span className="text-[12px] sm:text-[14px] font-bold text-indigo-700 uppercase tracking-wide">
            Student Learning Details
          </span>
        </div>
        <h2 className="mt-4 text-xl font-black text-slate-900 sm:text-3xl">
          Tell us about the student
        </h2>
        <p className="mt-1.5 max-w-xl text-[13px] sm:text-[16px] leading-relaxed text-slate-600 sm:text-sm">
          This helps us match the ideal tutor according to academic level, subjects, and unique learning goals.
        </p>
      </div>

      {/* CLASS SELECTION GRID */}
      <div>
        <label className="mb-2 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:text-sm">
          Student Class
        </label>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
          {classes.map((item) => {
            const isSelected = formData.classLevel === item;
            return (
              <motion.button
                key={item}
                whileTap={{ scale: 0.97 }}
                onClick={() => updateFormData("classLevel", item)}
                className={`rounded-xl border p-2.5 text-[13px] sm:text-[15px] font-bold transition-all ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                }`}
              >
                {item}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* BOARD SELECTION GRID */}
      <div>
        <label className="mb-2 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:text-sm">
          Board
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {boards.map((board) => {
            const isSelected = formData.board === board;
            return (
              <motion.button
                key={board}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateFormData("board", board)}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-[13px] sm:text-[15px] font-bold transition-all ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <School size={17} className="opacity-70" />
                {board}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* SUBJECT SELECTION GRID */}
      <div>
        <label className="mb-2 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:text-sm">
          Subject Needed
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {subjects.map((subject) => {
            const isSelected = formData.subject === subject;
            return (
              <motion.button
                key={subject}
                whileTap={{ scale: 0.98 }}
                onClick={() => updateFormData("subject", subject)}
                className={`flex items-center justify-center gap-2 rounded-xl border p-3 text-[13px] sm:text-[15px] font-bold transition-all ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                <BookOpen size={17} className="opacity-70" />
                <span className="truncate">{subject}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* NUMBER OF STUDENTS DROP-DOWN */}
      <div>
        <label className="mb-2 block text-[14px] sm:text-[16px] font-bold text-slate-700 sm:text-sm">
          Number of Students
        </label>
        <div className="group relative">
          <Users
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600 transition-colors "
          />
          <select
            value={formData.numberOfStudents || 1}
            onChange={(e) => updateFormData("numberOfStudents", Number(e.target.value))}
            className="h-11 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-[14px] sm:text-[16px] font-bold text-slate-900 outline-none transition-all focus:border-blue-700 focus:bg-white"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num} Student{num > 1 ? "s" : ""}
              </option>
            ))}
          </select>
          {/* Custom Dropdown Chevron Icon */}
          <div className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 border-l border-t border-slate-400 rotate-[135deg] transform origin-[30%_30%] scale-75" />
        </div>
      </div>

      {/* STRATEGIC TRUST FOOTER CARD */}
      <motion.div
        whileHover={{ y: -1 }}
        className="rounded-2xl border border-amber-100 bg-amber-50/60 p-4 will-change-transform"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-amber-100 text-amber-600">
            <GraduationCap size={18} />
          </div>
          <div>
            <h3 className="text-[14px] sm:text-[17px] font-bold text-slate-900 sm:text-sm">
              Better details = Better tutors
            </h3>
            <p className="mt-1 text-[12px] sm:text-[16px] leading-relaxed text-slate-600 sm:text-xs">
              Accurate background configurations directly calibrate the distribution system to match hyper-relevant locally vetted educators.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}