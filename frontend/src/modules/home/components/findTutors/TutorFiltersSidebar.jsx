// src/modules/tutors/components/findTutors/TutorFiltersSidebar.jsx

import { motion } from "framer-motion";
import {
  SlidersHorizontal,
  Sparkles,
  RotateCcw,
  Star,
  IndianRupee,
  GraduationCap,
} from "lucide-react";

export default function TutorFiltersSidebar({
  filters,
  setFilters,
}) {

  const subjects = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Computer Science",
    "Accounts",
    "Economics",
  ];

  const teachingModes = [
    "Online",
    "Offline",
    "Online & Offline",
  ];

  const handleChange = (
    key,
    value
  ) => {

    setFilters(
      (
        prev
      ) => ({
        ...prev,
        [key]:
          value,
      })
    );
  };

  const clearFilters =
    () => {

      setFilters({
        subject: "",
        teachingMode:
          "",
        rating: "",
        premium:
          false,
        maxPrice:
          2000,
      });
    };

  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: -20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration:
          0.45,
      }}
      className="rounded-[36px] border border-slate-200 bg-white p-6 shadow-[0_10px_40px_rgba(15,23,42,0.05)]"
    >

      {/* HEADER */}
      <div className="mb-8 flex items-center justify-between">

        <div>

          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">

            <Sparkles
              size={14}
            />

            Smart Filters
          </div>

          <h3 className="text-2xl font-black text-slate-900">
            Filters
          </h3>
        </div>

        <motion.button
          whileHover={{
            rotate:
              180,
          }}
          onClick={
            clearFilters
          }
          className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200"
        >
          <RotateCcw
            size={18}
          />
        </motion.button>
      </div>

      <div className="space-y-8">

        {/* SUBJECT */}
        <div>
          <label className="mb-3 block text-sm font-bold text-slate-800">
            Subject
          </label>

          <select
            value={
              filters.subject
            }
            onChange={(
              e
            ) =>
              handleChange(
                "subject",
                e.target
                  .value
              )
            }
            className="h-14 w-full text-black rounded-[20px] border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-black"
          >
            <option value="">
              All Subjects
            </option>

            {subjects.map(
              (
                subject
              ) => (
                <option
                  key={
                    subject
                  }
                  value={
                    subject
                  }
                >
                  {
                    subject
                  }
                </option>
              )
            )}
          </select>
        </div>

        {/* TEACHING MODE */}
        <div>
          <label className="mb-3 block text-sm font-bold text-slate-800">
            Teaching Mode
          </label>

          <div className="space-y-3">

            {teachingModes.map(
              (
                mode
              ) => (
                <motion.label
                  whileHover={{
                    x: 4,
                  }}
                  key={mode}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 p-4 transition hover:bg-slate-50"
                >

                  <input
                    type="radio"
                    checked={
                      filters.teachingMode ===
                      mode
                    }
                    onChange={() =>
                      handleChange(
                        "teachingMode",
                        mode
                      )
                    }
                  />

                  <GraduationCap
                    size={16}
                    className="text-slate-500"
                  />

                  <span className="font-medium text-slate-700">
                    {mode}
                  </span>
                </motion.label>
              )
            )}
          </div>
        </div>

        {/* PRICE */}
        <div>
          <div className="mb-4 flex items-center justify-between">

            <label className="text-sm font-bold text-slate-800">
              Max Price
            </label>

            <span className="font-bold text-slate-900">
              ₹
              {
                filters.maxPrice
              }
            </span>
          </div>

          <input
            type="range"
            min="300"
            max="2000"
            step="100"
            value={
              filters.maxPrice
            }
            onChange={(
              e
            ) =>
              handleChange(
                "maxPrice",
                Number(
                  e.target
                    .value
                )
              )
            }
            className="w-full accent-black"
          />
        </div>

        {/* RATING */}
        <div>
          <label className="mb-3 block text-sm font-bold text-slate-800">
            Minimum Rating
          </label>

          <select
            value={
              filters.rating
            }
            onChange={(
              e
            ) =>
              handleChange(
                "rating",
                e.target
                  .value
              )
            }
            className="h-14 w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 text-black outline-none transition focus:border-black"
          >
            <option value="">
              Any Rating
            </option>

            <option value="4">
              4★ & above
            </option>

            <option value="4.5">
              4.5★ & above
            </option>

            <option value="4.8">
              4.8★ & above
            </option>
          </select>
        </div>

        {/* PREMIUM */}
        <motion.label
          whileHover={{
            scale: 1.01,
          }}
          className="flex cursor-pointer items-center justify-between rounded-[24px] border border-amber-200 bg-amber-50 p-5"
        >

          <div className="flex items-center gap-3">

            <Star
              size={18}
              className="fill-amber-400 text-amber-400"
            />

            <div>
              <h4 className="font-bold text-slate-900">
                Premium Tutors
              </h4>

              <p className="text-sm text-slate-500">
                Verified top tutors
              </p>
            </div>
          </div>

          <input
            type="checkbox"
            checked={
              filters.premium
            }
            onChange={(
              e
            ) =>
              handleChange(
                "premium",
                e.target
                  .checked
              )
            }
            className="h-5 w-5 accent-black"
          />
        </motion.label>
      </div>
    </motion.aside>
  );
}