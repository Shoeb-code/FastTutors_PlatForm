// src/modules/tutors/components/edit-profile/WorkExperienceForm.jsx

import { useState } from "react";
import {
  Briefcase,
  Plus,
  Trash2,
} from "lucide-react";

export default function WorkExperienceForm() {
  const [experiences,setExperiences,] = useState([
    {
      organization: "",
      role: "",
      startDate: "",
      endDate: "",
      currentlyWorking:
        false,
    },
  ]);

  const handleChange = (index,field,value) => {
    const updated =[...experiences];
    updated[index][field] = value;

    // clear endDate if current working
    if (field ==="currentlyWorking") {
      if (value) {
        updated[index].endDate = "";
      }
    }

    setExperiences(
      updated
    );
  };

  const addExperience =
    () => {
      setExperiences(
        [
          ...experiences,

          {
            organization:
              "",
            role: "",
            startDate:
              "",
            endDate:
              "",
            currentlyWorking:
              false,
          },
        ]
      );
    };

  const removeExperience =
    (
      index
    ) => {
      setExperiences(
        experiences.filter(
          (_, i) =>
            i !==
            index
        )
      );
    };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Professional Background
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Work Experience
        </h2>

        <p className="mt-2 text-slate-500">
          Add your
          teaching or
          professional
          experience to
          build trust
          with students.
        </p>
      </div>

      <div className="space-y-6">
        {experiences.map(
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
              {experiences.length >
                1 && (
                <button
                  onClick={() =>
                    removeExperience(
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

              {/* Title */}
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-2xl bg-blue-100 p-3">
                  <Briefcase
                    className="text-blue-600"
                    size={
                      22
                    }
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Experience{" "}
                    {
                      index +
                      1
                    }
                  </h3>

                  <p className="text-sm text-slate-500">
                    Add your
                    professional
                    role
                  </p>
                </div>
              </div>

              {/* Form Grid */}
              <div className="grid gap-5 md:grid-cols-2">

                {/* Organization */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Organization
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. FastTutors"
                    value={
                      item.organization
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "organization",
                        e
                          .target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Role
                  </label>

                  <input
                    type="text"
                    placeholder="e.g. Mathematics Tutor"
                    value={
                      item.role
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "role",
                        e
                          .target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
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
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "startDate",
                        e
                          .target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
                  />
                </div>

                {/* End Date */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    End Date
                  </label>

                  <input
                    type="date"
                    disabled={
                      item.currentlyWorking
                    }
                    value={
                      item.endDate
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "endDate",
                        e
                          .target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition disabled:bg-slate-100 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Checkbox */}
              <div className="mt-5">
                <label className="flex items-center gap-3 text-slate-700">
                  <input
                    type="checkbox"
                    checked={
                      item.currentlyWorking
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "currentlyWorking",
                        e
                          .target
                          .checked
                      )
                    }
                    className="h-5 w-5 accent-blue-600"
                  />

                  Currently
                  Working
                  Here
                </label>
              </div>
            </div>
          )
        )}

        {/* Add Button */}
        <button
          onClick={
            addExperience
          }
          className="flex items-center gap-2 rounded-[24px] bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus
            size={18}
          />
          Add Experience
        </button>
      </div>
    </div>
  );
}