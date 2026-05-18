import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

import StatsCard from "./StatsCard";

export default function AuthBanner() {

  const fadeUp = {
    hidden: {
      opacity: 0,
      y: 30,
    },

    visible: {
      opacity: 1,
      y: 0,

      transition: {
        duration: 0.7,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        duration: 0.8,
      }}
      className="relative hidden overflow-hidden bg-gradient-to-br from-black via-slate-950 to-zinc-900 p-12 text-white lg:flex flex-col justify-between"
    >

      {/* Animated Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-gray-800 blur-[120px]"
      />

      {/* Secondary Glow */}
      <motion.div
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-120px] left-[-100px] h-[280px] w-[280px] rounded-full bg-slate-800 blur-[100px]"
      />

      {/* CONTENT */}
      <div className="relative z-10">

        {/* Logo */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-12 flex items-center gap-4"
        >

          <motion.div
            whileHover={{
              scale: 1.08,
              rotate: -6,
            }}
            transition={{
              duration: 0.25,
            }}
            className="rounded-[28px] border border-white/10 bg-white/10 p-4 backdrop-blur-xl"
          >
            <GraduationCap
              size={34}
            />
          </motion.div>

          <div>
            <h1 className="text-4xl font-black tracking-tight">
              FastTutors
            </h1>

            <p className="mt-1 text-slate-300">
              India’s Premium Tutor Network
            </p>
          </div>
        </motion.div>

        {/* Hero Text */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{
            delay: 0.2,
          }}
        >
          <h2 className="mb-8 text-6xl font-black leading-[1.05] tracking-tight">

            <motion.span
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
              }}
              className="block"
            >
              Teach.
            </motion.span>

            <motion.span
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
              }}
              className="block bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
            >
              Inspire.
            </motion.span>

            <motion.span
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.55,
              }}
              className="block"
            >
              Earn More.
            </motion.span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{
            delay: 0.6,
          }}
          className="max-w-md text-lg leading-8 text-slate-300"
        >
          Join thousands of verified tutors
          teaching online and offline while
          building a rewarding career.
        </motion.p>
      </div>

      {/* STATS */}
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 0.7,
          duration: 0.8,
        }}
        className="relative z-10 grid grid-cols-3 gap-4"
      >

        <motion.div
          whileHover={{
            y: -6,
          }}
        >
          <StatsCard
            title="15K+"
            subtitle="Students"
          />
        </motion.div>

        <motion.div
          whileHover={{
            y: -6,
          }}
        >
          <StatsCard
            title="2K+"
            subtitle="Tutors"
          />
        </motion.div>

        <motion.div
          whileHover={{
            y: -6,
          }}
        >
          <StatsCard
            title="₹50L+"
            subtitle="Earnings"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}