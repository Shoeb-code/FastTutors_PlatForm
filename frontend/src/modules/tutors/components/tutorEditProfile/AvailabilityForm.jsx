// src/modules/tutors/components/edit-profile/AvailabilityForm.jsx

import { useState } from "react";
import {
  Clock3,
  Plus,
  Trash2,
  CalendarDays,
} from "lucide-react";

export default function AvailabilityForm() {
  const [availability,
    setAvailability,
  ] = useState([
    {
      day: "monday",
      startTime:
        "",
      endTime:
        "",
    },
  ]);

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
    const updated =
      [...availability];

    updated[index][field] =
      value;

    setAvailability(
      updated
    );
  };

  const addSlot =
    () => {
      setAvailability([
        ...availability,
        {
          day:
            "monday",
          startTime:
            "",
          endTime:
            "",
        },
      ]);
    };

  const removeSlot =
    (
      index
    ) => {
      setAvailability(
        availability.filter(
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
          Availability
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Teaching Schedule
        </h2>

        <p className="mt-2 text-slate-500">
          Set when you're
          available to teach
          students.
        </p>
      </div>

      <div className="space-y-6">

        {availability.map(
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
              {availability.length >
                1 && (
                <button
                  onClick={() =>
                    removeSlot(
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
                  <CalendarDays
                    className="text-blue-600"
                    size={
                      22
                    }
                  />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    Schedule{" "}
                    {
                      index +
                      1
                    }
                  </h3>

                  <p className="text-sm text-slate-500">
                    Set available
                    day and timing
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="grid gap-5 md:grid-cols-3">

                {/* Day */}
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Day
                  </label>

                  <select
                    value={
                      item.day
                    }
                    onChange={(
                      e
                    ) =>
                      handleChange(
                        index,
                        "day",
                        e.target
                          .value
                      )
                    }
                    className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 capitalize outline-none transition focus:border-blue-500"
                  >
                    {days.map(
                      (
                        day
                      ) => (
                        <option
                          key={
                            day
                          }
                          value={
                            day
                          }
                        >
                          {
                            day
                          }
                        </option>
                      )
                    )}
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
                      value={
                        item.startTime
                      }
                      onChange={(
                        e
                      ) =>
                        handleChange(
                          index,
                          "startTime",
                          e
                            .target
                            .value
                        )
                      }
                      className="w-full rounded-[22px] border border-slate-200 bg-white py-4 pl-12 pr-5 outline-none transition focus:border-blue-500"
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
                      value={
                        item.endTime
                      }
                      onChange={(
                        e
                      ) =>
                        handleChange(
                          index,
                          "endTime",
                          e
                            .target
                            .value
                        )
                      }
                      className="w-full rounded-[22px] border border-slate-200 bg-white py-4 pl-12 pr-5 outline-none transition focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )
        )}

        {/* Add Button */}
        <button
          onClick={
            addSlot
          }
          className="flex items-center gap-2 rounded-[24px] bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus
            size={18}
          />
          Add Availability
        </button>

        {/* Preview */}
        <div className="rounded-[36px] bg-slate-900 p-6 text-white">
          <h3 className="text-lg font-bold">
            Weekly Availability
          </h3>

          <div className="mt-5 space-y-3">
            {availability.map(
              (
                slot,
                index
              ) => (
                <div
                  key={
                    index
                  }
                  className="flex items-center justify-between rounded-[24px] bg-white/10 px-5 py-4"
                >
                  <span className="capitalize font-medium">
                    {
                      slot.day
                    }
                  </span>

                  <span className="text-slate-300">
                    {slot.startTime ||
                      "--:--"}{" "}
                    -{" "}
                    {slot.endTime ||
                      "--:--"}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}