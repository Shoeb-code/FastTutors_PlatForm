import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  School,
  Users,
} from "lucide-react";

export default function StudentDetailsStep({
  formData,
  updateFormData,
}) {

  const classes = [
    "Nursery",
    "LKG",
    "UKG",
    "1st",
    "2nd",
    "3rd",
    "4th",
    "5th",
    "6th",
    "7th",
    "8th",
    "9th",
    "10th",
    "11th",
    "12th",
    "JEE",
    "NEET",
  ];

  const boards = [
    "CBSE",
    "ICSE",
    "IB",
    "IGCSE",
    "State Board",
    "Other",
  ];

  const subjects = [
    "Mathematics",
    "Science",
    "Physics",
    "Chemistry",
    "Biology",
    "English",
    "Hindi",
    "Social Science",
    "Computer Science",
    "Accounts",
    "Economics",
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

        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2">

          <GraduationCap
            size={16}
            className="text-indigo-600"
          />

          <span className="text-sm font-semibold text-indigo-700">
            Student Learning Details
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-black text-slate-900">
          Tell us about the student
        </h2>

        <p className="mt-3 max-w-2xl leading-7 text-slate-500">
          This helps us find the
          best tutor according to
          class level, subject,
          and learning goals.
        </p>
      </div>

      {/* CLASS */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Student Class
        </label>

        <div className="grid grid-cols-3 gap-3 md:grid-cols-5 lg:grid-cols-6">

          {classes.map(
            (
              item
            ) => {

              const isSelected =
                formData.classLevel ===
                item;

              return (
                <motion.button
                  key={item}
                  whileTap={{
                    scale: 0.96,
                  }}
                  whileHover={{
                    y: -2,
                  }}
                  onClick={() =>
                    updateFormData(
                      "classLevel",
                      item
                    )
                  }
                  className={`rounded-[22px] border p-4 text-sm font-semibold transition-all duration-300

                  ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-lg"

                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }
                  `}
                >
                  {item}
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* BOARD */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Board
        </label>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">

          {boards.map(
            (
              board
            ) => {

              const isSelected =
                formData.board ===
                board;

              return (
                <motion.button
                  key={board}
                  whileTap={{
                    scale: 0.97,
                  }}
                  whileHover={{
                    y: -2,
                  }}
                  onClick={() =>
                    updateFormData(
                      "board",
                      board
                    )
                  }
                  className={`flex items-center justify-center gap-2 rounded-[24px] border p-5 font-semibold transition duration-300

                  ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white"

                      : "border-slate-200 bg-white text-slate-700"
                  }
                  `}
                >

                  <School
                    size={18}
                  />

                  {board}
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* SUBJECT */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Subject Needed
        </label>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">

          {subjects.map(
            (
              subject
            ) => {

              const isSelected =
                formData.subject ===
                subject;

              return (
                <motion.button
                  key={
                    subject
                  }
                  whileTap={{
                    scale: 0.97,
                  }}
                  whileHover={{
                    y: -2,
                  }}
                  onClick={() =>
                    updateFormData(
                      "subject",
                      subject
                    )
                  }
                  className={`rounded-[24px] border p-5 font-semibold transition duration-300

                  ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white"

                      : "border-slate-200 bg-white text-slate-700"
                  }
                  `}
                >

                  <div className="flex items-center justify-center gap-2">

                    <BookOpen
                      size={18}
                    />

                    {subject}
                  </div>
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* NUMBER OF STUDENTS */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Number of Students
        </label>

        <div className="relative">

          <Users
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <select
            value={
              formData.numberOfStudents
            }
            onChange={(e) =>
              updateFormData(
                "numberOfStudents",
                Number(
                  e.target.value
                )
              )
            }
            className="h-16 w-full appearance-none rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 font-medium text-slate-900 outline-none transition duration-300 focus:border-slate-900 focus:bg-white"
          >

            {[1, 2, 3, 4, 5].map(
              (
                num
              ) => (
                <option
                  key={num}
                  value={num}
                >
                  {num} Student
                  {num > 1
                    ? "s"
                    : ""}
                </option>
              )
            )}
          </select>
        </div>
      </div>

      {/* INFO CARD */}
      <motion.div
        whileHover={{
          y: -3,
        }}
        className="rounded-[30px] border border-amber-100 bg-amber-50 p-5"
      >

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-white">

            <GraduationCap
              size={22}
              className="text-amber-600"
            />
          </div>

          <div>

            <h3 className="font-bold text-slate-900">
              Better details = Better tutors
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Accurate student
              information helps us
              match highly relevant
              tutors faster.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}