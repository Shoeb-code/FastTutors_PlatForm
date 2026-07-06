// src/modules/tutors/components/edit-profile/AvailabilityForm.jsx

import {
  Clock3,
  Plus,
  Trash2,
  CalendarDays,
} from "lucide-react";

export default function AvailabilityForm({
  tutor,
  setTutor,
}) {
  const days = [
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
  ];

  const handleChange = (
    index,
    field,
    value
  ) => {
    setTutor((prev) => {
      const updated = [...(prev.availability || [])];

      updated[index] = {
        ...updated[index],
        [field]: value,
      };

      return {
        ...prev,
        availability: updated,
      };
    });
  };

  const addSlot = () => {
    setTutor((prev) => ({
      ...prev,
      availability: [
        ...(prev.availability || []),
        {
          day: "monday",
          startTime: "",
          endTime: "",
        },
      ],
    }));
  };

  const removeSlot = (index) => {
    setTutor((prev) => ({
      ...prev,
      availability: (prev.availability || []).filter(
        (_, i) => i !== index
      ),
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600">
          Availability
        </p>

        <h2 className="mt-2 text-2xl lg:text-3xl font-bold text-slate-900">
          Teaching Schedule
        </h2>

        <p className="mt-2 text-sm lg:text-base text-slate-500">
          Set when you're available to teach students.
        </p>
      </div>

      <div className="space-y-5 lg:space-y-6">

        {(tutor?.availability || []).map((item, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6"
          >
            {/* Remove */}
            {tutor?.availability?.length > 1 && (
              <button
                type="button"
                onClick={() => removeSlot(index)}
                className="absolute right-4 top-4 lg:right-5 lg:top-5 rounded-xl lg:rounded-2xl bg-red-50 p-2.5 lg:p-3 text-red-500 transition hover:bg-red-100"
              >
                <Trash2 size={18} />
              </button>
            )}

            {/* Card Header */}
            <div className="mb-5 lg:mb-6 flex items-center gap-3">
              <div className="rounded-xl lg:rounded-2xl bg-blue-100 p-2.5 lg:p-3">
                <CalendarDays
                  size={20}
                  className="text-blue-600"
                />
              </div>

              <div>
                <h3 className="text-base lg:text-lg font-bold text-slate-900">
                  Schedule {index + 1}
                </h3>

                <p className="text-xs lg:text-sm text-slate-500">
                  Set available day and timing
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">

              {/* Day */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Day
                </label>

                <select
                  value={item.day || "monday"}
                  onChange={(e) =>
                    handleChange(
                      index,
                      "day",
                      e.target.value
                    )
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 capitalize outline-none transition focus:border-blue-500"
                >
                  {days.map((day) => (
                    <option
                      key={day}
                      value={day}
                    >
                      {day}
                    </option>
                  ))}
                </select>
              </div>

              {/* Start Time */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Start Time
                </label>

                <div className="relative">
                  <Clock3
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="time"
                    value={item.startTime || ""}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "startTime",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white py-3 lg:py-4 pl-12 pr-4 lg:pr-5 outline-none transition focus:border-blue-500"
                  />
                </div>
              </div>

              {/* End Time */}
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  End Time
                </label>

                <div className="relative">
                  <Clock3
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="time"
                    value={item.endTime || ""}
                    onChange={(e) =>
                      handleChange(
                        index,
                        "endTime",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white py-3 lg:py-4 pl-12 pr-4 lg:pr-5 outline-none transition focus:border-blue-500"
                  />
                </div>
              </div>

            </div>
          </div>
        ))}

                {/* Add Button */}
        <button
          type="button"
          onClick={addSlot}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl lg:rounded-[24px] bg-blue-600 px-5 lg:px-6 py-3 lg:py-4 text-sm lg:text-base font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Availability
        </button>

        {/* Weekly Preview */}
        <div className="rounded-2xl lg:rounded-[36px] bg-slate-900 p-4 sm:p-5 lg:p-6 text-white">
          <h3 className="text-base lg:text-lg font-bold">
            Weekly Availability
          </h3>

          <div className="mt-4 lg:mt-5 space-y-3">

            {tutor?.availability?.length ? (
              tutor.availability.map((slot, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl lg:rounded-[24px] bg-white/10 px-4 lg:px-5 py-3 lg:py-4"
                >
                  <span className="capitalize text-sm lg:text-base font-medium">
                    {slot.day}
                  </span>

                  <span className="text-sm lg:text-base text-slate-300">
                    {slot.startTime || "00:00"} -{" "}
                    {slot.endTime || "12:00"}
                  </span>
                </div>
              ))
            ) : (
              <div className="rounded-xl lg:rounded-[24px] border border-dashed border-white/20 p-5 lg:p-6 text-center text-sm lg:text-base text-slate-400">
                No availability added yet
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}