// src/modules/tutors/components/tutorEditProfile/TeachingInfoForm.jsx

import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  GraduationCap,
  Plus,
  X,
} from "lucide-react";

export default function TeachingInfoForm({
  tutor,
  setTutor,
}) {
  const [subjectInput, setSubjectInput] = useState("");
  const [classInput, setClassInput] = useState("");
  const [expertiseInput, setExpertiseInput] = useState("");

  const teachingModeOptions = [
    "online",
    "offline",
    "hybrid",
  ];

  const handleChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addItem = (
    field,
    value,
    setter
  ) => {
    const trimmed = value.trim();

    if (!trimmed) return;
    if (tutor?.[field]?.includes(trimmed))
      return;

    setTutor((prev) => ({
      ...prev,
      [field]: [
        ...(prev[field] || []),
        trimmed,
      ],
    }));

    setter("");
  };

  const removeItem = (
    field,
    value
  ) => {
    setTutor((prev) => ({
      ...prev,
      [field]: (
        prev[field] || []
      ).filter(
        (item) => item !== value
      ),
    }));
  };

  const toggleMode = (mode) => {
    const exists =
      tutor?.teachingModes?.includes(
        mode
      );

    if (exists) {
      setTutor((prev) => ({
        ...prev,
        teachingModes: (
          prev.teachingModes || []
        ).filter(
          (item) => item !== mode
        ),
      }));
    } else {
      setTutor((prev) => ({
        ...prev,
        teachingModes: [
          ...(prev.teachingModes || []),
          mode,
        ],
      }));
    }
  };

  const sections = [
    {
      title: "Subjects",
      field: "subjects",
      input: subjectInput,
      setter: setSubjectInput,
      placeholder:
        "e.g. Mathematics",
      icon: BookOpen,
    },
    {
      title: "Classes",
      field: "classes",
      input: classInput,
      setter: setClassInput,
      placeholder: "e.g. Class 10",
      icon: GraduationCap,
    },
    {
      title: "Expertise",
      field: "expertise",
      input: expertiseInput,
      setter: setExpertiseInput,
      placeholder:
        "e.g. JEE Preparation",
      icon: Briefcase,
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600">
          Teaching Profile
        </p>

        <h2 className="mt-2 text-2xl lg:text-3xl font-bold text-slate-900">
          Teaching Information
        </h2>

        <p className="mt-2 text-sm lg:text-base text-slate-500">
          Add details about your teaching
          experience and expertise.
        </p>
      </div>

      <div className="space-y-5 lg:space-y-8">

        {/* Experience */}
        <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6">

          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-xl lg:rounded-2xl bg-cyan-100 p-2.5 lg:p-3">
              <Briefcase
                size={20}
                className="text-cyan-600"
              />
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-slate-900">
                Teaching Experience
              </h3>

              <p className="text-xs lg:text-sm text-slate-500">
                Total years of experience
              </p>
            </div>

          </div>

          <input
            type="number"
            min="0"
            placeholder="e.g. 3"
            value={
              tutor?.experience || ""
            }
            onChange={(e) =>
              handleChange(
                "experience",
                Number(e.target.value)
              )
            }
            className="w-full rounded-xl lg:rounded-[24px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
          />

        </div>

        {/* Teaching Modes */}
        <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6">

          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-xl lg:rounded-2xl bg-violet-100 p-2.5 lg:p-3">
              <GraduationCap
                size={20}
                className="text-violet-600"
              />
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-slate-900">
                Teaching Modes
              </h3>

              <p className="text-xs lg:text-sm text-slate-500">
                Select teaching methods
              </p>
            </div>

          </div>

          <div className="flex flex-wrap gap-2 lg:gap-4">

            {teachingModeOptions.map(
              (mode) => {
                const active =
                  tutor?.teachingModes?.includes(
                    mode
                  );

                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() =>
                      toggleMode(mode)
                    }
                    className={`rounded-full px-4 lg:px-5 py-2.5 lg:py-3 text-sm font-medium capitalize transition ${
                      active
                        ? "bg-slate-900 text-white"
                        : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {mode}
                  </button>
                );
              }
            )}

          </div>

        </div>

                {/* Tags */}
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.field}
              className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl lg:rounded-2xl bg-blue-100 p-2.5 lg:p-3">
                  <Icon
                    size={20}
                    className="text-blue-600"
                  />
                </div>

                <div>
                  <h3 className="text-base lg:text-lg font-bold text-slate-900">
                    {section.title}
                  </h3>

                  <p className="text-xs lg:text-sm text-slate-500">
                    Add your {section.title.toLowerCase()}
                  </p>
                </div>
              </div>

              {/* Input */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder={section.placeholder}
                  value={section.input}
                  onChange={(e) =>
                    section.setter(e.target.value)
                  }
                  className="flex-1 rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />

                <button
                  type="button"
                  onClick={() =>
                    addItem(
                      section.field,
                      section.input,
                      section.setter
                    )
                  }
                  className="flex items-center justify-center rounded-xl lg:rounded-[22px] bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
                >
                  <Plus size={20} />
                </button>
              </div>

              {/* Chips */}
              <div className="mt-5 flex flex-wrap gap-2 lg:gap-3">
                {(tutor?.[section.field] || []).map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 lg:px-4 py-2 shadow-sm transition hover:shadow-md"
                    >
                      <span className="text-sm font-medium text-slate-700">
                        {item}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          removeItem(
                            section.field,
                            item
                          )
                        }
                      >
                        <X
                          size={15}
                          className="text-red-500 hover:text-red-600"
                        />
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}