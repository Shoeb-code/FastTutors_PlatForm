// src/modules/tutors/components/edit-profile/EducationForm.jsx

import {
  GraduationCap,
  School,
  Trash2,
  Plus,
} from "lucide-react";

export default function EducationForm({tutor,setTutor,}) {

  const handleChange = (index,field,value) => {
    setTutor((prev) => {const updated = [...(prev.education ||[]), ];

        updated[index] = {...(updated[index] || {}),[field]: value,};
        return {...prev,education:updated, };
      }
    );
  };

  const addEducation =() => {
      setTutor( (prev) => ({...prev,
          education:[...(prev.education ||[]),
              { degree: "",
                institution: "",
                specialization:"",
                startYear:"",
                endYear:"",
              },
            ],
        })
      );
    };

  const removeEducation =( index) => {
      setTutor(( prev) => ({
          ...prev,
          education:( prev.education ||[]).filter(( _, i) =>i!==index),
        })
      );
    };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Academic Background
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Education
        </h2>

        <p className="mt-2 text-slate-500">
          Add your educational
          qualifications to
          build credibility
          with students.
        </p>
      </div>

      <div className="space-y-6">

        {/* Empty State */}
        {!tutor
          ?.education
          ?.length && (
          <div className="rounded-[30px] border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-slate-500">
            No education added yet
          </div>
        )}

        {/* Education List */}
        {(tutor?.education ||
          []).map(
          (
            item,
            index
          ) => (
            <div
              key={
                index
              }
              className="relative overflow-hidden rounded-[36px] border border-slate-200 bg-slate-50 p-6"
            >
              {/* Remove */}
              {tutor
                ?.education
                ?.length >
                1 && (
                <button
                  type="button"
                  onClick={() =>
                    removeEducation(
                      index
                    )
                  }
                  className="absolute right-5 top-5 rounded-2xl bg-red-50 p-3 text-red-500 transition hover:bg-red-100"
                >
                  <Trash2
                    size={
                      18
                    }
                  />
                </button>
              )}

              {/* Header */}
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-blue-100 p-3">
                  <GraduationCap
                    className="text-blue-600"
                    size={
                      22
                    }
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Education{" "}
                    {
                      index +
                      1
                    }
                  </h3>

                  <p className="text-sm text-slate-500">
                    Academic qualification
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="grid gap-5 md:grid-cols-2">

                {/* Degree */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Degree
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. B.Tech"
                    value={
                      item.degree ||
                      ""
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "degree",
                        e.target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
                  />
                </div>

                {/* Institution */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Institution
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Jamia Millia Islamia"
                    value={
                      item.institution ||
                      ""
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "institution",
                        e.target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
                  />
                </div>

                {/* Specialization */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Specialization
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Mechanical Engineering"
                    value={
                      item.specialization ||
                      ""
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "specialization",
                        e.target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
                  />
                </div>

                {/* Type */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Type
                  </label>

                  <div className="flex h-[58px] items-center gap-3 rounded-[22px] border border-slate-200 bg-white px-5">
                    <School
                      size={
                        18
                      }
                      className="text-slate-400"
                    />

                    <span className="text-slate-700">
                      Higher Education
                    </span>
                  </div>
                </div>

                {/* Start Year */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Start Year
                  </label>

                  <input
                    type="number"
                    placeholder="2021"
                    value={
                      item.startYear ||
                      ""
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "startYear",
                        e.target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
                  />
                </div>

                {/* End Year */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    End Year
                  </label>

                  <input
                    type="number"
                    placeholder="2025"
                    value={
                      item.endYear ||
                      ""
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "endYear",
                        e.target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )
        )}

        {/* Add Button */}
        <button
          type="button"
          onClick={
            addEducation
          }
          className="flex items-center gap-2 rounded-[24px] bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus
            size={18}
          />
          Add Education
        </button>
      </div>
    </div>
  );
}