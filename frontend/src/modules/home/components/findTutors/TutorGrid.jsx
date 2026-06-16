// src/modules/tutors/components/findTutors/TutorGrid.jsx

import { motion } from "framer-motion";
import TutorCard from "./TutorCard";

export default function TutorGrid({
  tutors = [],
}) {

  if (
    !tutors.length
  ) {
    return (
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        className="
          flex
          min-h-[400px]
          items-center
          justify-center
          rounded-[40px]
          border
          border-dashed
          border-slate-200
          bg-white
          p-10
          text-center
        "
      >
        <div>

          <h3 className="text-2xl font-bold text-slate-900">
            No tutors found
          </h3>

          <p className="mt-2 text-slate-500">
            Try changing filters or
            search keywords.
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
        grid
        grid-cols-1
        gap-6
        md:grid-cols-2
        2xl:grid-cols-3
      "
    >

      {tutors.map(
        (
          tutor,
          index
        ) => (
          <motion.div
            key={
              tutor.id
            }
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay:
                index * 0.06,
              duration:
                0.45,
            }}
          >
            <TutorCard
              tutor={
                tutor
              }
            />
          </motion.div>
        )
      )}
    </motion.div>
  );
}