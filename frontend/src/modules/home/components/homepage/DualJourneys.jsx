import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, GraduationCap, ShieldCheck } from "lucide-react";
import parentsPhoto from "../../../../assets/about/audience-parents.jpg";
import teachersPhoto from "../../../../assets/about/audience-teachers.jpg";
import { getAllTutorsApi } from "../../service/tuitionApi";

export default function DualJourneys() {
  const shouldReduceMotion = useReducedMotion();
  const [featuredTutor, setFeaturedTutor] = useState(null);

  useEffect(() => {
    let active = true;
    getAllTutorsApi({ page: 1, limit: 1 })
      .then((data) => {
        if (active && data?.tutors?.length > 0) {
          setFeaturedTutor(data.tutors[0]);
        }
      })
      .catch(() => {
        // Silently omit live preview card if API is unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  const tutorName = featuredTutor?.name || featuredTutor?.userId?.name;
  const tutorSubject =
    featuredTutor?.subjects?.slice(0, 2)?.join(" • ") || "1-on-1 Subject Specialist";
  const tutorCity = featuredTutor?.location?.city;

  return (
    <section
      aria-labelledby="dual-journeys-heading"
      className="bg-white py-18 sm:py-24 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
            Two Paths, One Platform
          </p>
          <h2
            id="dual-journeys-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
          >
            Built for families and educators alike.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* PANEL A — FOR PARENTS */}
          <motion.article
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50/40 via-white to-white p-5 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div>
              <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[16/10]">
                <img
                  src={parentsPhoto}
                  alt="Indian parent supporting their child while studying in a bright modern home"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

                {/* Floating Tutor Profile Card (only shown when real tutor data loads) */}
                {tutorName && (
                  <Link
                    to={`/tutor/${featuredTutor._id}`}
                    className="hidden sm:flex absolute left-4 bottom-4 items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md transition-transform hover:scale-[1.02]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white">
                      <ShieldCheck size={18} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-950 truncate">
                        {tutorName}
                      </p>
                      <p className="text-[11px] text-slate-600 truncate">
                        {tutorSubject}
                        {tutorCity ? ` • ${tutorCity}` : ""}
                      </p>
                    </div>
                  </Link>
                )}
              </div>

              <div className="mt-6">
                <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                  For Parents
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Find the right tutor for your child.
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                  Give your child the guidance, attention, and learning support they deserve.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {[
                    "Personalized learning support.",
                    "Find suitable educators.",
                    "Learning built around your child.",
                  ].map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-amber-600"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/find-tutors"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm hover:bg-slate-800 transition-all active:scale-[0.98]"
              >
                <span>Explore Tutors</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.article>

          {/* PANEL B — FOR TEACHERS */}
          <motion.article
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-indigo-200/70 bg-gradient-to-b from-indigo-50/40 via-white to-white p-5 sm:p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div>
              <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[16/10]">
                <img
                  src={teachersPhoto}
                  alt="Professional educator explaining a concept to a student"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

                <div className="hidden sm:flex absolute left-4 bottom-4 items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0606cc] text-white">
                    <GraduationCap size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-950">
                      Educator Profiles
                    </p>
                    <p className="text-[11px] text-slate-600">
                      Home &amp; Online Opportunities
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0606cc]">
                  For Teachers
                </span>
                <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                  Your knowledge can change a future.
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                  Connect with learners, share your expertise, and grow through meaningful teaching opportunities.
                </p>

                <ul className="mt-6 space-y-2.5">
                  {[
                    "Showcase your expertise.",
                    "Connect with students.",
                    "Grow as an educator.",
                  ].map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2.5 text-sm font-medium text-slate-800"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-[#0606cc]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/become-tutor"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm shadow-indigo-900/15 hover:bg-[#0505a8] transition-all active:scale-[0.98]"
              >
                <span>Join as a Tutor</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
