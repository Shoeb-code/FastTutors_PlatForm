// src/modules/tutors/components/edit-profile/WorkExperienceForm.jsx

import {
  Briefcase,
  Plus,
  Trash2,
} from "lucide-react";

export default function WorkExperienceForm({
  tutor,
  setTutor,
}) {
  const handleChange = (
    index,
    field,
    value
  ) => {
    setTutor((prev) => {
      const updated = [...(prev.workExperience || [])];

      updated[index] = {
        ...(updated[index] || {}),
        [field]: value,
      };

      if (
        field === "currentlyWorking" &&
        value
      ) {
        updated[index].endDate = "";
      }

      return {
        ...prev,
        workExperience: updated,
      };
    });
  };

  const addExperience = () => {
    setTutor((prev) => ({
      ...prev,
      workExperience: [
        ...(prev.workExperience || []),
        {
          organization: "",
          role: "",
          startDate: "",
          endDate: "",
          currentlyWorking: false,
        },
      ],
    }));
  };

  const removeExperience = (index) => {
    setTutor((prev) => ({
      ...prev,
      workExperience: (prev.workExperience || []).filter(
        (_, i) => i !== index
      ),
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600">
          Professional Background
        </p>

        <h2 className="mt-2 text-2xl lg:text-3xl font-bold text-slate-900">
          Work Experience
        </h2>

        <p className="mt-2 text-sm lg:text-base text-slate-500">
          Add your teaching or professional experience to build trust with
          students.
        </p>
      </div>

      <div className="space-y-5 lg:space-y-6">

        {/* Empty State */}
        {!tutor?.workExperience?.length && (
          <div className="rounded-2xl lg:rounded-[30px] border border-dashed border-slate-300 bg-slate-50 p-6 lg:p-10 text-center text-sm lg:text-base text-slate-500">
            No work experience added yet
          </div>
        )}

        {/* Experience List */}
        {(tutor?.workExperience || []).map((item, index) => (
          <div
            key={item._id || index}
            className="relative overflow-hidden rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6"
          >
            {/* Remove */}
            {tutor?.workExperience?.length > 1 && (
              <button
                type="button"
                onClick={() => removeExperience(index)}
                className="absolute right-4 top-4 lg:right-5 lg:top-5 rounded-xl lg:rounded-2xl bg-red-50 p-2.5 lg:p-3 text-red-500 transition hover:bg-red-100"
              >
                <Trash2 size={18} />
              </button>
            )}

            {/* Header */}
            <div className="mb-5 lg:mb-6 flex items-center gap-3">
              <div className="rounded-xl lg:rounded-2xl bg-blue-100 p-2.5 lg:p-3">
                <Briefcase
                  className="text-blue-600"
                  size={20}
                />
              </div>

              <div>
                <h3 className="text-base lg:text-lg font-bold text-slate-900">
                  Experience {index + 1}
                </h3>

                <p className="text-xs lg:text-sm text-slate-500">
                  Add your professional role
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">

              {/* Organization */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Organization
                </label>

                <input
                  type="text"
                  placeholder="FastTutors"
                  value={item.organization || ""}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "organization",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>

              {/* Role */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Role
                </label>

                <input
                  type="text"
                  placeholder="Mathematics Tutor"
                  value={item.role || ""}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "role",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>

                            {/* Start Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Start Date
                </label>

                <input
                  type="date"
                  value={
                    item.startDate
                      ? new Date(item.startDate)
                          .toISOString()
                          .split("T")[0]
                      : ""
                  }
                  onChange={(e) =>
                    handleChange(
                      index,
                      "startDate",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>

              {/* End Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  End Date
                </label>

                <input
                  type="date"
                  disabled={item.currentlyWorking}
                  value={
                    item.endDate
                      ? new Date(item.endDate)
                          .toISOString()
                          .split("T")[0]
                      : ""
                  }
                  onChange={(e) =>
                    handleChange(
                      index,
                      "endDate",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-400"
                />
              </div>

            </div>

            {/* Currently Working */}
            <div className="mt-5">
              <label className="flex items-center gap-3 rounded-xl bg-white p-3 lg:p-4 border border-slate-200">
                <input
                  type="checkbox"
                  checked={item.currentlyWorking || false}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "currentlyWorking",
                      e.target.checked
                    )
                  }
                  className="h-5 w-5 accent-blue-600"
                />

                <span className="text-sm lg:text-base text-slate-700">
                  Currently Working Here
                </span>
              </label>
            </div>

          </div>
        ))}

        {/* Add Experience */}
        <button
          type="button"
          onClick={addExperience}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl lg:rounded-[24px] bg-blue-600 px-5 lg:px-6 py-3 lg:py-4 text-sm lg:text-base font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Experience
        </button>

      </div>
    </div>
  );
}