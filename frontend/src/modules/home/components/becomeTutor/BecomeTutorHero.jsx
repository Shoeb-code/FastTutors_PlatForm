import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  UserCheck,
  MessageSquare,
} from "lucide-react";

export default function BecomeTutorHero({ content, isTutorUser = false }) {
  const shouldReduceMotion = useReducedMotion();
  if (!content) return null;

  const primaryHref = isTutorUser
    ? content.primaryCta?.authTutorHref || "/tutor/edit-profile"
    : content.primaryCta?.href || "/tutor-register";

  const scrollToProcess = (e) => {
    if (content.secondaryCta?.href === "#how-it-works") {
      e.preventDefault();
      const target = document.getElementById("how-it-works");
      if (target) {
        target.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
      }
    }
  };

  return (
    <section
      aria-labelledby="become-tutor-hero-heading"
      className="relative overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-18 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: MESSAGING & CTAs */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
                {content.eyebrow}
              </p>
            )}

            <h1
              id="become-tutor-hero-heading"
              className="mt-4 text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.035em] text-slate-950 leading-[1.08]"
            >
              {content.title}
            </h1>

            {content.description && (
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
                {content.description}
              </p>
            )}

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to={primaryHref}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-sm shadow-indigo-900/15 transition-colors hover:bg-[#0505a8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0606cc] focus-visible:ring-offset-2"
              >
                <span>
                  {isTutorUser ? "Edit Your Tutor Profile" : content.primaryCta?.label}
                </span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href={content.secondaryCta?.href || "#how-it-works"}
                onClick={scrollToProcess}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-900 transition-colors hover:bg-slate-50 hover:border-slate-400"
              >
                {content.secondaryCta?.label || "Explore How It Works"}
              </a>
            </div>

            {Array.isArray(content.highlights) && (
              <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-slate-700">
                {content.highlights.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-[#0606cc]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>

          {/* RIGHT: AUTHENTIC PHOTOGRAPH + LAYERED UI ELEMENTS */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[560px]">
              {/* Subtle layered background offset */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -inset-3 rounded-3xl border border-indigo-100 bg-indigo-50/50 -rotate-1"
              />

              {/* Main Editorial Image Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-100 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.12)] aspect-[4/3]">
                <img
                  src={content.image}
                  alt={content.imageAlt}
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Top-Left: Tutor Profile Preview Pill */}
              <div className="hidden sm:flex absolute -left-4 -top-4 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0606cc] text-white">
                  <UserCheck size={15} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-950 leading-tight">
                    Educator Profile
                  </p>
                  <p className="text-[10px] text-slate-500">Subjects &amp; Fees</p>
                </div>
              </div>

              {/* Top-Right: Subtle 3D Graduation Cap Accent */}
              <div className="hidden sm:flex absolute -right-3 -top-4 h-12 w-12 items-center justify-center rounded-2xl border border-indigo-200 bg-white text-[#0606cc] shadow-lg">
                <GraduationCap size={22} aria-hidden="true" />
              </div>

              {/* Bottom-Left: Subject Expertise Tag */}
              <div className="hidden sm:flex absolute -left-4 bottom-5 items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2 shadow-lg">
                <BookOpen size={14} className="text-indigo-600" aria-hidden="true" />
                <span className="text-xs font-semibold text-slate-900">
                  Maths · Physics · Coding
                </span>
              </div>

              {/* Bottom-Right: Student Connection Notification */}
              <div className="hidden sm:flex absolute -right-3 -bottom-4 items-center gap-2.5 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 shadow-lg">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <MessageSquare size={15} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-950 leading-tight">
                    Student Enquiries
                  </p>
                  <p className="text-[10px] text-slate-500">Home &amp; Online</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
