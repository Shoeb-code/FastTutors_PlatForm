import {
    GraduationCap,
    Users,
    BadgeCheck,
    ArrowUpRight,
  } from "lucide-react";
  
  import { motion } from "framer-motion";
  
  import { useInView } from "react-intersection-observer";
  
  const stats = [
    {
      title: "Expert Tutors",
      value: 48000,
      suffix: "+",
      icon: GraduationCap,
    },
  
    {
      title: "Students",
      value: 21000,
      suffix: "+",
      icon: Users,
    },
  
    {
      title: "Sessions Completed",
      value: 280000,
      suffix: "+",
      icon: BadgeCheck,
    },
  ];
  
  export default function AchievementSection() {
    const { ref, inView } = useInView({
      triggerOnce: true,
      threshold: 0.2,
    });
  
    return (
      <section
        ref={ref}
        className="overflow-hidden bg-white px-4 py-28 md:px-6"
      >
        <div className="mx-auto max-w-7xl">
          
          {/* Main Wrapper */}
          <div className="relative overflow-hidden rounded-[3rem] border border-slate-100 bg-gradient-to-br from-[#f8fbff] via-white to-[#fffaf7] p-8 shadow-[0_40px_120px_rgba(0,0,0,0.06)] md:p-16">
            
            {/* Background Blur */}
            <div className="absolute -top-24 left-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl" />
  
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-100 blur-3xl" />
  
            <div className="relative grid items-center gap-20 md:grid-cols-2">
              
              {/* LEFT CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={
                  inView
                    ? { opacity: 1, y: 0 }
                    : {}
                }
                transition={{ duration: 0.7 }}
              >
                {/* Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 shadow-sm">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
  
                  <span className="text-sm font-semibold text-slate-700">
                    Trusted by Thousands
                  </span>
                </div>
  
                {/* Heading */}
                <h2 className="mt-7 text-5xl font-black leading-tight tracking-tight text-slate-900 md:text-6xl">
                  Modern tutoring platform built for real results
                </h2>
  
                {/* Description */}
                <p className="mt-8 max-w-xl text-lg leading-[2rem] text-slate-600">
                  FastTutors connects students with verified
                  teachers across academics, coding, music,
                  fitness, and professional skills through a
                  premium learning experience.
                </p>
  
                {/* Features */}
                <div className="mt-10 space-y-5">
                  {[
                    "Verified & experienced tutors",
                    "Fast tutor matching",
                    "Flexible online & offline classes",
                    "Trusted learning ecosystem",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-4"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <ArrowUpRight
                          size={18}
                          className="text-slate-800"
                        />
                      </div>
  
                      <p className="text-lg font-semibold text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
  
              {/* RIGHT IMAGE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={
                  inView
                    ? { opacity: 1, scale: 1 }
                    : {}
                }
                transition={{ duration: 0.7 }}
                className="relative flex justify-center"
              >
                {/* Glow */}
                <div className="absolute h-[420px] w-[420px] rounded-full bg-gradient-to-br from-blue-300/40 to-orange-200/40 blur-3xl" />
  
                {/* Main Image */}
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200"
                  alt="Students"
                  className="relative z-10 h-[520px] rounded-[2.5rem] object-cover shadow-2xl"
                />
  
                {/* Floating Card */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={
                    inView
                      ? { opacity: 1, y: 0 }
                      : {}
                  }
                  transition={{
                    duration: 0.6,
                    delay: 0.3,
                  }}
                  className="absolute -bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 rounded-3xl border border-white/70 bg-white/90 px-6 py-4 shadow-2xl backdrop-blur-xl"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
                    <BadgeCheck
                      size={28}
                      className="text-emerald-600"
                    />
                  </div>
  
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Success Rate
                    </p>
  
                    <h3 className="text-3xl font-black text-slate-900">
                      98%
                    </h3>
                  </div>
                </motion.div>
              </motion.div>
            </div>
  
            {/* STATS */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={
                inView
                  ? { opacity: 1, y: 0 }
                  : {}
              }
              transition={{
                duration: 0.7,
                delay: 0.2,
              }}
              className="relative mt-20 grid gap-5 md:grid-cols-3"
            >
              {stats.map((item) => {
                const Icon = item.icon;
  
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={
                      inView
                        ? { opacity: 1, y: 0 }
                        : {}
                    }
                    transition={{
                      duration: 0.5,
                    }}
                    className="rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-lg backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-4xl font-black tracking-tight text-slate-900">
                          {item.value.toLocaleString()}
                          {item.suffix}
                        </h3>
  
                        <p className="mt-2 text-base font-semibold text-slate-500">
                          {item.title}
                        </p>
                      </div>
  
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                        <Icon
                          size={26}
                          className="text-slate-800"
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </section>
    );
  }