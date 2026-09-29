import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  School,
  Users,
  ChevronDown,
  Check,
  Search,
  X,
} from "lucide-react";

export default function StudentDetailsStep({
  formData,
  updateFormData,
  errors = {},
}) {
  const [classOpen, setClassOpen] = useState(false);
  const [boardOpen, setBoardOpen] = useState(false);
  const [subjectOpen, setSubjectOpen] = useState(false);
  const [subjectSearch, setSubjectSearch] = useState("");

  const classRef = useRef(null);
  const boardRef = useRef(null);
  const subjectRef = useRef(null);

  const classes = [
    "Nursery",
    "LKG",
    "UKG",
    "1st",
    "2nd",
    "3rd",
    "4th",
    "5th",
    "6th",
    "7th",
    "8th",
    "9th",
    "10th",
    "11th",
    "12th",
    "JEE",
    "NEET",
  ];

  const boards = [
    "CBSE",
    "ICSE",
    "IB",
    "IGCSE",
    "State Board",
    "Other",
  ];

  const subjects = [
    "Mathematics",
    "Science",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Hindi",
    "Social Science",
    "Computer Science",
    "Accounts",
    "Economics",
    "All Subjects",
  ];

  /*
   * Supports both:
   * formData.subject = "Physics"
   *
   * and:
   * formData.subjects = ["Physics", "Chemistry"]
   *
   * For the new multi-select UI, subjects is preferred.
   */
  const selectedSubjects = Array.isArray(formData.subjects)
    ? formData.subjects
    : formData.subject
      ? [formData.subject]
      : [];

  const filteredSubjects = subjects.filter((subject) =>
    subject.toLowerCase().includes(subjectSearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        classRef.current &&
        !classRef.current.contains(event.target)
      ) {
        setClassOpen(false);
      }

      if (
        boardRef.current &&
        !boardRef.current.contains(event.target)
      ) {
        setBoardOpen(false);
      }

      if (
        subjectRef.current &&
        !subjectRef.current.contains(event.target)
      ) {
        setSubjectOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const selectClass = (value) => {
    updateFormData("classLevel", value);
    setClassOpen(false);
  };

  const selectBoard = (value) => {
    updateFormData("board", value);
    setBoardOpen(false);
  };

  const toggleSubject = (subject) => {
    let updatedSubjects;

    if (selectedSubjects.includes(subject)) {
      updatedSubjects = selectedSubjects.filter(
        (item) => item !== subject
      );
    } else {
      updatedSubjects = [...selectedSubjects, subject];
    }

    updateFormData("subjects", updatedSubjects);

    // Optional backward compatibility with your existing backend.
    updateFormData(
      "subject",
      updatedSubjects.length > 0 ? updatedSubjects[0] : ""
    );
  };

  const removeSubject = (subject) => {
    const updatedSubjects = selectedSubjects.filter(
      (item) => item !== subject
    );

    updateFormData("subjects", updatedSubjects);

    updateFormData(
      "subject",
      updatedSubjects.length > 0 ? updatedSubjects[0] : ""
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* HEADER */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5">
          <GraduationCap
            size={14}
            className="text-indigo-600"
          />

          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-indigo-700">
            Student Details
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
          Tell us about the student
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-[15px]">
          Select the academic level, curriculum, and subjects you
          need help with. You can select multiple subjects.
        </p>
      </div>

      {/* FORM */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* CLASS */}
        <PremiumSelect
          ref={classRef}
          label="Student Class"
          required
          icon={GraduationCap}
          value={formData.classLevel}
          placeholder="Select student class"
          open={classOpen}
          onToggle={() => {
            setClassOpen(!classOpen);
            setBoardOpen(false);
            setSubjectOpen(false);
          }}
          error={errors.classLevel}
        >
          <div className="max-h-64 overflow-y-auto p-1.5">
            {classes.map((item) => (
              <DropdownOption
                key={item}
                label={item}
                selected={formData.classLevel === item}
                onClick={() => selectClass(item)}
              />
            ))}
          </div>
        </PremiumSelect>

        {/* BOARD */}
        <PremiumSelect
          ref={boardRef}
          label="Board / Curriculum"
          required
          icon={School}
          value={formData.board}
          placeholder="Select board"
          open={boardOpen}
          onToggle={() => {
            setBoardOpen(!boardOpen);
            setClassOpen(false);
            setSubjectOpen(false);
          }}
          error={errors.board}
        >
          <div className="p-1.5">
            {boards.map((board) => (
              <DropdownOption
                key={board}
                label={board}
                selected={formData.board === board}
                onClick={() => selectBoard(board)}
              />
            ))}
          </div>
        </PremiumSelect>

        {/* SUBJECT MULTI SELECT */}
        <div
          ref={subjectRef}
          className="relative md:col-span-2"
        >
          <label className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-800">
            <BookOpen
              size={16}
              className="text-indigo-600"
            />

            <span>Subjects</span>

            <span className="text-rose-500">*</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setSubjectOpen(!subjectOpen);
              setClassOpen(false);
              setBoardOpen(false);
            }}
            className={`min-h-[56px] w-full rounded-2xl border bg-white px-4 py-2.5 text-left transition-all ${
              errors.subject || errors.subjects
                ? "border-rose-300 ring-4 ring-rose-50"
                : subjectOpen
                  ? "border-indigo-500 ring-4 ring-indigo-50"
                  : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <div className="flex min-h-[34px] items-center gap-2">
              {selectedSubjects.length === 0 ? (
                <span className="text-sm font-medium text-slate-400">
                  Select one or more subjects
                </span>
              ) : (
                <div className="flex flex-1 flex-wrap gap-1.5">
                  {selectedSubjects.map((subject) => (
                    <span
                      key={subject}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700"
                    >
                      {subject}

                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(e) => {
                          e.stopPropagation();
                          removeSubject(subject);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.stopPropagation();
                            removeSubject(subject);
                          }
                        }}
                        className="cursor-pointer rounded-full p-0.5 hover:bg-indigo-100"
                      >
                        <X size={12} />
                      </span>
                    </span>
                  ))}
                </div>
              )}

              <ChevronDown
                size={18}
                className={`ml-auto shrink-0 text-slate-400 transition-transform ${
                  subjectOpen ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          {/* SUBJECT DROPDOWN */}
          <AnimatePresence>
            {subjectOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 6,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 6,
                  scale: 0.98,
                }}
                transition={{ duration: 0.15 }}
                className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.2)]"
              >
                {/* SEARCH */}
                <div className="border-b border-slate-100 p-3">
                  <div className="relative">
                    <Search
                      size={16}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                      type="text"
                      value={subjectSearch}
                      onChange={(e) =>
                        setSubjectSearch(e.target.value)
                      }
                      onClick={(e) => e.stopPropagation()}
                      placeholder="Search subjects..."
                      className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm font-medium text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50"
                    />
                  </div>
                </div>

                {/* OPTIONS */}
                <div className="max-h-64 overflow-y-auto p-1.5">
                  {filteredSubjects.length > 0 ? (
                    filteredSubjects.map((subject) => (
                      <SubjectOption
                        key={subject}
                        subject={subject}
                        selected={selectedSubjects.includes(subject)}
                        onClick={() => toggleSubject(subject)}
                      />
                    ))
                  ) : (
                    <div className="px-4 py-8 text-center text-sm text-slate-400">
                      No subjects found
                    </div>
                  )}
                </div>

                {/* FOOTER */}
                <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-4 py-3">
                  <span className="text-xs font-semibold text-slate-500">
                    {selectedSubjects.length} selected
                  </span>

                  <button
                    type="button"
                    onClick={() => {
                      setSubjectOpen(false);
                      setSubjectSearch("");
                    }}
                    className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-slate-800"
                  >
                    Done
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {errors.subject && (
            <p className="mt-1.5 text-xs font-semibold text-rose-500">
              {errors.subject}
            </p>
          )}

          {!errors.subject && (
            <p className="mt-1.5 text-xs font-medium text-slate-400">
              Select all subjects the student needs help with.
            </p>
          )}
        </div>

        {/* NUMBER OF STUDENTS */}
        <PremiumSelect
          label="Number of Students"
          required
          icon={Users}
          value={
            formData.numberOfStudents
              ? `${formData.numberOfStudents} Student${
                  formData.numberOfStudents > 1 ? "s" : ""
                }`
              : ""
          }
          placeholder="Select number of students"
          open={false}
          onToggle={() => {}}
          nativeSelect
          error={errors.numberOfStudents}
        >
          <select
            value={formData.numberOfStudents || 1}
            onChange={(e) =>
              updateFormData(
                "numberOfStudents",
                Number(e.target.value)
              )
            }
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </PremiumSelect>
      </div>

      {/* INFORMATION CARD */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
            <BookOpen size={17} />
          </div>

          <div>
            <p className="text-sm font-bold text-slate-900">
              Select multiple subjects
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              Choosing multiple subjects helps match the student
              with tutors who can cover the complete learning
              requirement.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}


/* -------------------------------------------------- */
/* PREMIUM SELECT */
/* -------------------------------------------------- */

function PremiumSelect({
  ref,
  label,
  required,
  icon: Icon,
  value,
  placeholder,
  open,
  onToggle,
  children,
  error,
  nativeSelect = false,
}) {
  return (
    <div ref={ref} className="relative">
      <label className="mb-2 flex items-center gap-1.5 text-sm font-bold text-slate-800">
        <Icon size={16} className="text-indigo-600" />

        <span>{label}</span>

        {required && (
          <span className="text-rose-500">*</span>
        )}
      </label>

      <button
        type="button"
        onClick={onToggle}
        className={`relative flex h-14 w-full items-center rounded-2xl border bg-white px-4 text-left transition-all ${
          error
            ? "border-rose-300 ring-4 ring-rose-50"
            : open
              ? "border-indigo-500 ring-4 ring-indigo-50"
              : "border-slate-200 hover:border-slate-300"
        }`}
      >
        <span
          className={`flex-1 truncate text-sm font-semibold ${
            value ? "text-slate-900" : "text-slate-400"
          }`}
        >
          {value || placeholder}
        </span>

        <ChevronDown
          size={18}
          className={`ml-3 shrink-0 text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {nativeSelect && children}

      {!nativeSelect && (
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{
                opacity: 0,
                y: 6,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 6,
                scale: 0.98,
              }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.2)]"
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-semibold text-rose-500">
          {error}
        </p>
      )}
    </div>
  );
}


/* -------------------------------------------------- */
/* NORMAL DROPDOWN OPTION */
/* -------------------------------------------------- */

function DropdownOption({
  label,
  selected,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
        selected
          ? "bg-indigo-50 text-indigo-700"
          : "text-slate-700 hover:bg-slate-50"
      }`}
    >
      <span>{label}</span>

      {selected && (
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
          <Check size={12} strokeWidth={3} />
        </div>
      )}
    </button>
  );
}


/* -------------------------------------------------- */
/* SUBJECT CHECKBOX OPTION */
/* -------------------------------------------------- */

function SubjectOption({
  subject,
  selected,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left transition ${
        selected
          ? "bg-indigo-50"
          : "hover:bg-slate-50"
      }`}
    >
      <div
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
          selected
            ? "border-indigo-600 bg-indigo-600 text-white"
            : "border-slate-300 bg-white"
        }`}
      >
        {selected && (
          <Check size={13} strokeWidth={3} />
        )}
      </div>

      <span
        className={`text-sm font-semibold ${
          selected
            ? "text-indigo-700"
            : "text-slate-700"
        }`}
      >
        {subject}
      </span>
    </button>
  );
}