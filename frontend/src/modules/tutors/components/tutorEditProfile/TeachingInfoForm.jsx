// src/modules/tutors/components/edit-profile/TeachingInfoForm.jsx

import { useState } from "react";
import {
  BookOpen,
  Briefcase,
  GraduationCap,
  Plus,
  X,
} from "lucide-react";

export default function TeachingInfoForm() {
  const [formData,
    setFormData,
  ] = useState({
    experience: "",

    subjects: [],

    teachingModes:
      [],

    classes: [],

    expertise: [],
  });

  const [subjectInput,
    setSubjectInput,
  ] = useState("");

  const [classInput,
    setClassInput,
  ] = useState("");

  const [expertiseInput,
    setExpertiseInput,
  ] = useState("");

  const teachingModeOptions =
    [
      "online",
      "offline",
      "hybrid",
    ];

  const handleChange =
    (
      field,
      value
    ) => {
      setFormData(
        (
          prev
        ) => ({
          ...prev,
          [field]:
            value,
        })
      );
    };

  const addItem = (
    field,
    value,
    setter
  ) => {
    if (
      !value.trim()
    )
      return;

    if (
      formData[
        field
      ].includes(
        value
      )
    )
      return;

    setFormData(
      (
        prev
      ) => ({
        ...prev,

        [field]:
          [
            ...prev[
              field
            ],
            value,
          ],
      })
    );

    setter("");
  };

  const removeItem =
    (
      field,
      value
    ) => {
      setFormData(
        (
          prev
        ) => ({
          ...prev,

          [field]:
            prev[
              field
            ].filter(
              (
                item
              ) =>
                item !==
                value
            ),
        })
      );
    };

  const toggleMode =
    (
      mode
    ) => {
      const exists =
        formData.teachingModes.includes(
          mode
        );

      if (
        exists
      ) {
        setFormData(
          (
            prev
          ) => ({
            ...prev,
            teachingModes:
              prev.teachingModes.filter(
                (
                  item
                ) =>
                  item !==
                  mode
              ),
          })
        );
      } else {
        setFormData(
          (
            prev
          ) => ({
            ...prev,
            teachingModes:
              [
                ...prev.teachingModes,
                mode,
              ],
          })
        );
      }
    };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Teaching Profile
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Teaching Information
        </h2>

        <p className="mt-2 text-slate-500">
          Add details about
          your teaching
          experience and
          expertise.
        </p>
      </div>

      <div className="space-y-8">

        {/* Experience */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-100 p-3">
              <Briefcase
                size={22}
                className="text-cyan-600"
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Teaching Experience
              </h3>

              <p className="text-sm text-slate-500">
                Total years of experience
              </p>
            </div>
          </div>

          <input
            type="number"
            min="0"
            placeholder="e.g. 3"
            value={
              formData.experience
            }
            onChange={(
              e
            ) =>
              handleChange(
                "experience",
                e.target
                  .value
              )
            }
            className="w-full rounded-[24px] border border-slate-200 bg-white px-5 py-4 outline-none focus:border-blue-500"
          />
        </div>

        {/* Teaching Modes */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-violet-100 p-3">
              <GraduationCap
                size={22}
                className="text-violet-600"
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Teaching Modes
              </h3>

              <p className="text-sm text-slate-500">
                Select teaching methods
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            {teachingModeOptions.map(
              (
                mode
              ) => {
                const active =
                  formData.teachingModes.includes(
                    mode
                  );

                return (
                  <button
                    key={
                      mode
                    }
                    onClick={() =>
                      toggleMode(
                        mode
                      )
                    }
                    className={`rounded-full px-5 py-3 font-medium capitalize transition ${
                      active
                        ? "bg-slate-900 text-white"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {
                      mode
                    }
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Reusable Tag Section */}
        {[
          {
            title:
              "Subjects",
            field:
              "subjects",
            input:
              subjectInput,
            setter:
              setSubjectInput,
            placeholder:
              "e.g. Mathematics",
            icon:
              BookOpen,
          },

          {
            title:
              "Classes",
            field:
              "classes",
            input:
              classInput,
            setter:
              setClassInput,
            placeholder:
              "e.g. Class 10",
            icon:
              GraduationCap,
          },

          {
            title:
              "Expertise",
            field:
              "expertise",
            input:
              expertiseInput,
            setter:
              setExpertiseInput,
            placeholder:
              "e.g. JEE Preparation",
            icon:
              Briefcase,
          },
        ].map(
          (
            section
          ) => {
            const Icon =
              section.icon;

            return (
              <div
                key={
                  section.field
                }
                className="rounded-[36px] border border-slate-200 bg-slate-50 p-6"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="rounded-2xl bg-blue-100 p-3">
                    <Icon
                      size={
                        22
                      }
                      className="text-blue-600"
                    />
                  </div>

                  <h3 className="font-bold text-slate-900">
                    {
                      section.title
                    }
                  </h3>
                </div>

                {/* Input */}
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder={
                      section.placeholder
                    }
                    value={
                      section.input
                    }
                    onChange={(
                      e
                    ) =>
                      section.setter(
                        e
                          .target
                          .value
                      )
                    }
                    className="flex-1 rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none focus:border-blue-500"
                  />

                  <button
                    onClick={() =>
                      addItem(
                        section.field,
                        section.input,
                        section.setter
                      )
                    }
                    className="rounded-[22px] bg-blue-600 px-5 text-white hover:bg-blue-700"
                  >
                    <Plus />
                  </button>
                </div>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-3">
                  {formData[
                    section.field
                  ].map(
                    (
                      item
                    ) => (
                      <div
                        key={
                          item
                        }
                        className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"
                      >
                        <span className="font-medium text-slate-700">
                          {
                            item
                          }
                        </span>

                        <button
                          onClick={() =>
                            removeItem(
                              section.field,
                              item
                            )
                          }
                        >
                          <X
                            size={
                              16
                            }
                            className="text-red-500"
                          />
                        </button>
                      </div>
                    )
                  )}
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}