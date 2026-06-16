import { motion } from "framer-motion";
import heroImage from "../../../../assets/images/do.jpg";

import {
  GraduationCap, ShieldCheck, ArrowRight,Sparkles,CheckCircle2,} from "lucide-react";

export default function PostTuitionHero() {
  return (
    <section className="bg-[#f8fafc] px-4 pt-5 md:px-8 lg:px-10">

      <div className="mx-auto max-w-[1550px] overflow-hidden rounded-[40px] bg-[#0f172a] shadow-[0_30px_90px_rgba(15,23,42,0.18)]">

      <div className="grid items-center lg:grid-cols-[1.1fr_0.9fr]">

          {/* IMAGE SIDE */}
          <motion.div initial={{ opacity: 0,scale: 1.02, }}
            animate={{opacity: 1,scale: 1,}}
            transition={{ duration: 0.6,}}
            className="relative h-[180px] overflow-hidden md:h-[240px] lg:h-[290px]"
          >

            <img
              src={heroImage}
              alt="Education"
              className="h-full w-full object-cover"
            />

            {/* Premium Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0f172a]" />

            {/* Floating Trust Card */}
            <motion.div
              animate={{ y: [0, -8, 0], }}
              transition={{ duration: 4, repeat: Infinity, }}
              className="absolute bottom-5 left-5 hidden rounded-[28px] border border-white/10 bg-black/30 p-5 backdrop-blur-xl md:block"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-emerald-500/20">

                  <GraduationCap
                    size={26}
                    className="text-emerald-300"
                  />
                </div>

                <div>

                  <h3 className="font-bold text-white">
                    25K+ Verified Tutors
                  </h3>

                  <p className="text-sm text-slate-300">
                    Personalized learning for every student
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* CONTENT SIDE */}
          <div className="flex items-center">

            <div className="w-full p-5 md:p-7 lg:p-10">

              {/* Badge */}
              <motion.div initial={{
                opacity: 0, y: 20,}}
                animate={{ opacity: 1,y: 0,}}
                className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2"
              >

                <Sparkles
                  size={16}
                  className="text-amber-400"
                />

                <span className="text-sm font-semibold text-emerald-200">
                  Trusted by thousands of parents
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 25, }}
                animate={{opacity: 1, y: 0, }}
                transition={{ delay: 0.1, }}

                className="mt-4 text-2xl font-black leading-tight text-white md:text-4xl lg:text-[46px]"
              >
                Find the
                <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-white bg-clip-text text-transparent">
                  {" "}perfect tutor
                </span>
                <br />
                for your child
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20,}}
                animate={{opacity: 1, y: 0,}}
                transition={{delay: 0.2, }}
                className="mt-5 max-w-lg text-sm leading-7 text-slate-300 md:text-base"
              >
                Post your tuition requirement
                and connect with trusted tutors
                for home tuition, online learning,
                and exam preparation.
              </motion.p>

              {/* Trust Points */}
              <motion.div
                initial={{ opacity: 0, y: 20, }}
                animate={{opacity: 1, y: 0,}}
                transition={{ delay: 0.3, }}
                className="mt-5 space-y-3"
              >

                <TrustItem text="Verified & experienced tutors" />
                <TrustItem text="Online & home tuition available" />
                <TrustItem text="Quick tutor matching in minutes" />
              </motion.div>

              {/* Bottom CTA Card */}
              <motion.div
                initial={{ opacity: 0,y: 20, }}
                animate={{ opacity: 1, y: 0, }}
                transition={{ delay: 0.4,}}
                whileHover={{y: -2,}}
                className="mt-5 flex items-center justify-between rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
              >

                <div>

                  <h4 className="font-bold text-white">
                    Start posting tuition
                  </h4>

                  <p className="mt-1 text-sm text-slate-300">
                    It only takes 2 minutes
                  </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-white text-slate-900">

                  <ArrowRight
                    size={20}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustItem({ text,}) {
  return (
    <motion.div whileHover={{x: 4,}}
      className="flex items-center gap-3"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20">

        <CheckCircle2
          size={18}
          className="text-emerald-300"
        />
      </div>

      <span className="font-medium text-slate-200">
        {text}
      </span>
    </motion.div>
  );
}