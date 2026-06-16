import { motion } from "framer-motion";
import {
  ShieldCheck,
  Star,
  GraduationCap,
} from "lucide-react";

export default function ParentLoginLayout({
  children,
}) {
  return (
    <section className="min-h-screen bg-[#f8fafc]">

      <div className="mx-auto flex min-h-screen max-w-[1250px] items-center justify-center px-4 py-6 md:px-8">

        <div className="grid w-full overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_30px_80px_rgba(15,23,42,0.08)] lg:grid-cols-[0.95fr_0.75fr]">

          {/* LEFT PANEL */}
        {/* LEFT PANEL */}
<div className="relative hidden overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-8 lg:flex lg:flex-col lg:justify-between">

{/* GLOW */}
<div className="absolute left-[-60px] top-[-60px] h-[180px] w-[180px] rounded-full bg-blue-500/20 blur-[90px]" />

<div className="absolute bottom-[-60px] right-[-60px] h-[180px] w-[180px] rounded-full bg-indigo-500/20 blur-[90px]" />

{/* TOP */}
<div className="relative z-10">

  {/* LOGO */}
  <div className="flex items-center gap-4">

    <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-white/10 backdrop-blur-xl">

      <GraduationCap
        size={28}
        className="text-white"
      />
    </div>

    <div>

      <h1 className="text-2xl font-black text-white">
        FastTutors
      </h1>

      <p className="text-sm text-slate-400">
        Find trusted tutors
      </p>
    </div>
  </div>

  {/* IMAGE */}
  <motion.div
    initial={{
      opacity: 0,
      y: 20,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    className="mt-8 overflow-hidden rounded-[30px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl"
  >

    <img
      src="https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop"
      alt="Teacher helping student"
      className="h-[280px] w-full object-cover"
    />
  </motion.div>

  {/* TEXT */}
  <motion.div
    initial={{
      opacity: 0,
      y: 20,
    }}
    animate={{
      opacity: 1,
      y: 0,
    }}
    className="mt-8 max-w-md"
  >

    <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-slate-200 backdrop-blur-xl">
      Trusted by parents
    </span>

    <h2 className="mt-5 text-4xl font-black leading-tight text-white">
      Help your child
      learn with the
      right tutor.
    </h2>

    <p className="mt-4 text-sm leading-7 text-slate-300">
      Find verified tutors
      near you and receive
      responses quickly.
    </p>
  </motion.div>
</div>

{/* FEATURES */}
<div className="relative z-10 mt-8 space-y-3">

  <Feature
    icon={ShieldCheck}
    text="Verified Tutors"
  />

  <Feature
    icon={Star}
    text="Trusted by Families"
  />
</div>
</div>

          {/* RIGHT PANEL */}
          <div className="flex items-center justify-center bg-white p-5 md:p-8 lg:p-10">

            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="w-full max-w-[480px]"
            >
              {children}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Feature({
  icon: Icon,
  text,
}) {
  return (
    <div className="flex items-center gap-3 rounded-[20px] border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl">

      <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-white/10">

        <Icon
          size={18}
          className="text-white"
        />
      </div>

      <span className="text-sm font-medium text-slate-200">
        {text}
      </span>
    </div>
  );
}