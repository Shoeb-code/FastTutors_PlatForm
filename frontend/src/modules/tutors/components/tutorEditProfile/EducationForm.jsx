// src/modules/tutors/components/edit-profile/EducationForm.jsx

import {
  GraduationCap,
  School,
  Trash2,
  Plus,
} from "lucide-react";

export default function EducationForm({
  tutor,
  setTutor,
}) {
  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev.education || [])];

      updated[index] = {
        ...(updated[index] || {}),
        [field]: value,
      };

      return {
        ...prev,
        education: updated,
      };
    });
  };

  const addEducation = () => {
    setTutor((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        {
          degree: "",
          institution: "",
          specialization: "",
          startYear: "",
          endYear: "",
        },
      ],
    }));
  };

  const removeEducation = (index) => {
    setTutor((prev) => ({
      ...prev,
      education: (prev.education || []).filter(
        (_, i) => i !== index
      ),
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600">
          Academic Background
        </p>

        <h2 className="mt-2 text-2xl lg:text-3xl font-bold text-slate-900">
          Education
        </h2>

        <p className="mt-2 text-sm lg:text-base text-slate-500">
          Add your educational qualifications to build credibility with
          students.
        </p>
      </div>

      <div className="space-y-5 lg:space-y-6">

        {/* Empty State */}
        {!tutor?.education?.length && (
          <div className="rounded-2xl lg:rounded-[30px] border border-dashed border-slate-300 bg-slate-50 p-6 lg:p-10 text-center text-sm lg:text-base text-slate-500">
            No education added yet
          </div>
        )}

        {/* Education List */}
        {(tutor?.education || []).map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6"
          >
            {/* Remove */}
            {tutor?.education?.length > 1 && (
              <button
                type="button"
                onClick={() => removeEducation(index)}
                className="absolute right-4 top-4 lg:right-5 lg:top-5 rounded-xl lg:rounded-2xl bg-red-50 p-2.5 lg:p-3 text-red-500 transition hover:bg-red-100"
              >
                <Trash2 size={18} />
              </button>
            )}

            {/* Header */}
            <div className="mb-5 lg:mb-6 flex items-center gap-3">
              <div className="rounded-xl lg:rounded-2xl bg-blue-100 p-2.5 lg:p-3">
                <GraduationCap
                  size={20}
                  className="text-blue-600"
                />
              </div>

              <div>
                <h3 className="text-base lg:text-lg font-bold text-slate-900">
                  Education {index + 1}
                </h3>

                <p className="text-xs lg:text-sm text-slate-500">
                  Academic qualification
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">

              {/* Degree */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Degree
                </label>

                <input
                  type="text"
                  placeholder="B.Tech"
                  value={item.degree || ""}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "degree",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>

              {/* Institution */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Institution
                </label>

                <input
                  type="text"
                  placeholder="Jamia Millia Islamia"
                  value={item.institution || ""}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "institution",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>

                            {/* Specialization */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Specialization
                </label>

                <input
                  type="text"
                  placeholder="Mechanical Engineering"
                  value={item.specialization || ""}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "specialization",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>

              {/* Type */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Type
                </label>

                <div className="flex h-[52px] lg:h-[58px] items-center gap-3 rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5">
                  <School
                    size={18}
                    className="text-slate-400"
                  />

                  <span className="text-sm lg:text-base text-slate-700">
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
                  value={item.startYear || ""}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "startYear",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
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
                  value={item.endYear || ""}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "endYear",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        ))}

        {/* Add Education */}
        <button
          type="button"
          onClick={addEducation}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl lg:rounded-[24px] bg-blue-600 px-5 lg:px-6 py-3 lg:py-4 text-sm lg:text-base font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Education
        </button>

      </div>
    </div>
  );
}