import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock3,
  BookOpenCheck,
} from "lucide-react";

export default function ScheduleStep({
  formData,
  updateFormData,
}) {

  const classesPerWeek =
    [1, 2, 3, 4, 5, 6, 7];

  const timeSlots = [
    "6 AM - 8 AM",
    "8 AM - 10 AM",
    "10 AM - 12 PM",
    "12 PM - 2 PM",
    "2 PM - 4 PM",
    "4 PM - 6 PM",
    "6 PM - 8 PM",
    "8 PM - 10 PM",
    "Flexible",
  ];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      className="space-y-10"
    >

      {/* HEADER */}
      <div>

        <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2">

          <CalendarDays
            size={16}
            className="text-violet-600"
          />

          <span className="text-sm font-semibold text-violet-700">
            Tuition Schedule
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-black text-slate-900">
          Set class schedule
        </h2>

        <p className="mt-3 max-w-2xl leading-7 text-slate-500">
          Choose how often
          classes should happen
          and your preferred
          timings.
        </p>
      </div>

      {/* CLASSES/WEEK */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Classes Per Week
        </label>

        <div className="grid grid-cols-3 gap-3 md:grid-cols-4 lg:grid-cols-7">

          {classesPerWeek.map(
            (count) => {

              const isSelected =
                formData.classesPerWeek ===
                count;

              return (
                <motion.button
                  key={count}
                  whileHover={{
                    y: -3,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  onClick={() =>
                    updateFormData(
                      "classesPerWeek",
                      count
                    )
                  }
                  className={`rounded-[24px] border p-5 text-center transition-all duration-300

                  ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-lg"

                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }
                  `}
                >

                  <h3 className="text-2xl font-black">
                    {count}
                  </h3>

                  <p className="mt-1 text-xs font-medium">
                    / week
                  </p>
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* TIME SLOT */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Preferred Timing
        </label>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">

          {timeSlots.map(
            (time) => {

              const isSelected =
                formData.preferredTime ===
                time;

              return (
                <motion.button
                  key={time}
                  whileHover={{
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  onClick={() =>
                    updateFormData(
                      "preferredTime",
                      time
                    )
                  }
                  className={`rounded-[24px] border p-5 text-left transition duration-300

                  ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-xl"

                      : "border-slate-200 bg-white text-slate-700"
                  }
                  `}
                >

                  <div className="flex items-center gap-3">

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-[18px]

                      ${
                        isSelected
                          ? "bg-white/10"

                          : "bg-slate-100"
                      }
                      `}
                    >

                      <Clock3
                        size={20}
                      />
                    </div>

                    <div>

                      <h3 className="font-bold">
                        {time}
                      </h3>

                      <p
                        className={`text-sm

                        ${
                          isSelected
                            ? "text-slate-300"

                            : "text-slate-500"
                        }
                        `}
                      >
                        Preferred time
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* START DATE */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Preferred Start Date
        </label>

        <div className="relative">

          <BookOpenCheck
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="date"
            value={
              formData.startDate
            }
            onChange={(e) =>
              updateFormData(
                "startDate",
                e.target.value
              )
            }
            className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* INFO CARD */}
      <motion.div
        whileHover={{
          y: -3,
        }}
        className="rounded-[30px] border border-sky-100 bg-sky-50 p-5"
      >

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-white">

            <Clock3
              size={22}
              className="text-sky-600"
            />
          </div>

          <div>

            <h3 className="font-bold text-slate-900">
              Flexible scheduling
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Tutors matching your
              preferred schedule
              will be prioritized
              for faster responses.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}