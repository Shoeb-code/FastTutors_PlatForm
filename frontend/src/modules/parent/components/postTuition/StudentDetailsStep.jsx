import { useEffect, useRef, useState } from "react";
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

const CLASSES = [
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

const BOARDS = ["CBSE", "ICSE", "IB", "IGCSE", "State Board", "Other"];

const SUBJECTS = [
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

  const selectedSubjects = Array.isArray(formData.subjects)
    ? formData.subjects
    : formData.subject
      ? [formData.subject]
      : [];

  const filteredSubjects = SUBJECTS.filter((subject) =>
    subject.toLowerCase().includes(subjectSearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (classRef.current && !classRef.current.contains(event.target)) {
        setClassOpen(false);
      }
      if (boardRef.current && !boardRef.current.contains(event.target)) {
        setBoardOpen(false);
      }
      if (subjectRef.current && !subjectRef.current.contains(event.target)) {
        setSubjectOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setClassOpen(false);
        setBoardOpen(false);
        setSubjectOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const toggleSubject = (subject) => {
    const updatedSubjects = selectedSubjects.includes(subject)
      ? selectedSubjects.filter((item) => item !== subject)
      : [...selectedSubjects, subject];

    updateFormData("subjects", updatedSubjects);
    updateFormData(
      "subject",
      updatedSubjects.length > 0 ? updatedSubjects[0] : ""
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-[#192B3A] sm:text-xl">
          Academic requirements
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#65717C]">
          Select the student&apos;s class, educational board, and the subjects
          you need help with.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Student Class */}
        <div ref={classRef} className="relative">
          <label className="mb-1.5 block text-sm font-medium text-[#192B3A]">
            Student Class <span className="text-[#B9684D]">*</span>
          </label>
          <button
            type="button"
            aria-expanded={classOpen}
            aria-haspopup="listbox"
            onClick={() => {
              setClassOpen((p) => !p);
              setBoardOpen(false);
              setSubjectOpen(false);
            }}
            className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border bg-white px-3.5 text-left text-sm transition-colors ${
              errors.classLevel
                ? "border-rose-500 ring-2 ring-rose-500/10"
                : classOpen
                ? "border-[#192B3A] ring-2 ring-[#192B3A]/10"
                : "border-[#E6E2DA] hover:border-[#192B3A]/40"
            }`}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <GraduationCap
                size={16}
                className="shrink-0 text-[#65717C]"
                aria-hidden="true"
              />
              <span
                className={
                  formData.classLevel
                    ? "truncate font-medium text-[#192B3A]"
                    : "truncate text-[#65717C]"
                }
              >
                {formData.classLevel || "Select student class"}
              </span>
            </span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 text-[#65717C] transition-transform duration-150 ${
                classOpen ? "rotate-180 text-[#192B3A]" : ""
              }`}
            />
          </button>

          {classOpen && (
            <div
              role="listbox"
              className="absolute right-0 left-0 top-full z-40 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-[#E6E2DA] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(25,43,58,0.18)]"
            >
              {CLASSES.map((item) => {
                const selected = formData.classLevel === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      updateFormData("classLevel", item);
                      setClassOpen(false);
                    }}
                    className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      selected
                        ? "bg-[#192B3A] font-semibold text-[#F7F5F0]"
                        : "text-[#192B3A] hover:bg-[#F7F5F0]"
                    }`}
                  >
                    <span>{item}</span>
                    {selected && <Check size={14} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}

          {errors.classLevel && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.classLevel}
            </p>
          )}
        </div>

        {/* Board / Curriculum */}
        <div ref={boardRef} className="relative">
          <label className="mb-1.5 block text-sm font-medium text-[#192B3A]">
            Board / Curriculum <span className="text-[#B9684D]">*</span>
          </label>
          <button
            type="button"
            aria-expanded={boardOpen}
            aria-haspopup="listbox"
            onClick={() => {
              setBoardOpen((p) => !p);
              setClassOpen(false);
              setSubjectOpen(false);
            }}
            className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border bg-white px-3.5 text-left text-sm transition-colors ${
              errors.board
                ? "border-rose-500 ring-2 ring-rose-500/10"
                : boardOpen
                ? "border-[#192B3A] ring-2 ring-[#192B3A]/10"
                : "border-[#E6E2DA] hover:border-[#192B3A]/40"
            }`}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <School
                size={16}
                className="shrink-0 text-[#65717C]"
                aria-hidden="true"
              />
              <span
                className={
                  formData.board
                    ? "truncate font-medium text-[#192B3A]"
                    : "truncate text-[#65717C]"
                }
              >
                {formData.board || "Select board"}
              </span>
            </span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 text-[#65717C] transition-transform duration-150 ${
                boardOpen ? "rotate-180 text-[#192B3A]" : ""
              }`}
            />
          </button>

          {boardOpen && (
            <div
              role="listbox"
              className="absolute right-0 left-0 top-full z-40 mt-1.5 max-h-60 overflow-y-auto rounded-xl border border-[#E6E2DA] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(25,43,58,0.18)]"
            >
              {BOARDS.map((item) => {
                const selected = formData.board === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    onClick={() => {
                      updateFormData("board", item);
                      setBoardOpen(false);
                    }}
                    className={`flex min-h-[40px] w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors ${
                      selected
                        ? "bg-[#192B3A] font-semibold text-[#F7F5F0]"
                        : "text-[#192B3A] hover:bg-[#F7F5F0]"
                    }`}
                  >
                    <span>{item}</span>
                    {selected && <Check size={14} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          )}

          {errors.board && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.board}
            </p>
          )}
        </div>

        {/* Subjects Multi-Select */}
        <div ref={subjectRef} className="relative sm:col-span-2">
          <label className="mb-1.5 block text-sm font-medium text-[#192B3A]">
            Subjects Needed <span className="text-[#B9684D]">*</span>
          </label>

          <button
            type="button"
            aria-expanded={subjectOpen}
            aria-haspopup="listbox"
            onClick={() => {
              setSubjectOpen((p) => !p);
              setClassOpen(false);
              setBoardOpen(false);
            }}
            className={`flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-2 rounded-xl border bg-white px-3.5 text-left text-sm transition-colors ${
              errors.subject
                ? "border-rose-500 ring-2 ring-rose-500/10"
                : subjectOpen
                ? "border-[#192B3A] ring-2 ring-[#192B3A]/10"
                : "border-[#E6E2DA] hover:border-[#192B3A]/40"
            }`}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <BookOpen
                size={16}
                className="shrink-0 text-[#65717C]"
                aria-hidden="true"
              />
              <span
                className={
                  selectedSubjects.length > 0
                    ? "truncate font-medium text-[#192B3A]"
                    : "truncate text-[#65717C]"
                }
              >
                {selectedSubjects.length > 0
                  ? selectedSubjects.join(", ")
                  : "Select one or more subjects"}
              </span>
            </span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`shrink-0 text-[#65717C] transition-transform duration-150 ${
                subjectOpen ? "rotate-180 text-[#192B3A]" : ""
              }`}
            />
          </button>

          {selectedSubjects.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {selectedSubjects.map((subj) => (
                <span
                  key={subj}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 py-1 text-xs font-medium text-[#192B3A]"
                >
                  <span>{subj}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${subj}`}
                    onClick={() => toggleSubject(subj)}
                    className="cursor-pointer rounded text-[#65717C] hover:text-[#B9684D]"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {subjectOpen && (
            <div className="absolute right-0 left-0 top-full z-40 mt-1.5 overflow-hidden rounded-xl border border-[#E6E2DA] bg-white shadow-[0_18px_40px_-14px_rgba(25,43,58,0.18)]">
              <div className="border-b border-[#E6E2DA] p-2.5">
                <div className="relative">
                  <Search
                    size={15}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#65717C]"
                  />
                  <input
                    type="text"
                    value={subjectSearch}
                    onChange={(e) => setSubjectSearch(e.target.value)}
                    placeholder="Filter subjects..."
                    className="h-10 w-full rounded-lg border border-[#E6E2DA] bg-[#F7F5F0]/60 pr-3 pl-9 text-sm text-[#192B3A] outline-none focus:border-[#192B3A] focus:bg-white"
                  />
                </div>
              </div>

              <div className="max-h-56 overflow-y-auto p-1.5">
                {filteredSubjects.length > 0 ? (
                  filteredSubjects.map((subject) => {
                    const selected = selectedSubjects.includes(subject);
                    return (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => toggleSubject(subject)}
                        className={`flex min-h-[40px] w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                          selected
                            ? "bg-[#F7F5F0] font-semibold text-[#192B3A]"
                            : "text-[#192B3A] hover:bg-[#F7F5F0]/60"
                        }`}
                      >
                        <span
                          className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border ${
                            selected
                              ? "border-[#192B3A] bg-[#192B3A] text-white"
                              : "border-[#D4CFC5] bg-white"
                          }`}
                        >
                          {selected && (
                            <Check size={12} strokeWidth={3} aria-hidden="true" />
                          )}
                        </span>
                        <span>{subject}</span>
                      </button>
                    );
                  })
                ) : (
                  <p className="px-3 py-4 text-center text-xs text-[#65717C]">
                    No matching subjects found
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-[#E6E2DA] bg-[#F7F5F0]/70 px-3.5 py-2.5">
                <span className="text-xs font-medium text-[#65717C]">
                  {selectedSubjects.length} selected
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSubjectOpen(false);
                    setSubjectSearch("");
                  }}
                  className="cursor-pointer rounded-lg bg-[#192B3A] px-3 py-1.5 text-xs font-semibold text-[#F7F5F0] hover:bg-[#111F2B]"
                >
                  Done
                </button>
              </div>
            </div>
          )}

          {errors.subject ? (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.subject}
            </p>
          ) : (
            <p className="mt-1.5 text-xs text-[#65717C]">
              Select all subjects the student needs help with.
            </p>
          )}
        </div>

        {/* Number of Students */}
        <div className="sm:col-span-2">
          <label
            htmlFor="num-students-select"
            className="mb-1.5 block text-sm font-medium text-[#192B3A]"
          >
            Number of Students <span className="text-[#B9684D]">*</span>
          </label>
          <div className="relative">
            <Users
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
            />
            <select
              id="num-students-select"
              value={formData.numberOfStudents || 1}
              onChange={(e) =>
                updateFormData("numberOfStudents", Number(e.target.value))
              }
              className="min-h-[46px] w-full cursor-pointer appearance-none rounded-xl border border-[#E6E2DA] bg-white pr-10 pl-10 text-base font-medium text-[#192B3A] outline-none transition-colors hover:border-[#192B3A]/40 focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10 sm:text-sm"
            >
              {[1, 2, 3, 4, 5].map((num) => (
                <option key={num} value={num}>
                  {num} Student{num > 1 ? "s" : ""}
                </option>
              ))}
            </select>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[#65717C]"
            />
          </div>
          {errors.numberOfStudents && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.numberOfStudents}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
