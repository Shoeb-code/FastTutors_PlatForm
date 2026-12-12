import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Search, ArrowRight, MapPin, Star, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import { getAllTutorsApi } from "../../../modules/home/service/tuitionApi";

export default function HeroDiscovery({ id, content }) {
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubject, setActiveSubject] = useState("All");
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const params =
      activeSubject === "All"
        ? { page: 1, limit: 3 }
        : { page: 1, limit: 3, subject: activeSubject };

    getAllTutorsApi(params)
      .then((res) => {
        if (active) {
          setTutors(Array.isArray(res?.tutors) ? res.tutors.slice(0, 3) : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setTutors([]);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [activeSubject]);

  const handleSelectSubject = (subj) => {
    if (subj !== activeSubject) {
      setLoading(true);
      setActiveSubject(subj);
    }
  };

  if (!content) return null;

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      navigate(`/find-tutors?search=${encodeURIComponent(trimmed)}`);
    } else if (activeSubject !== "All") {
      navigate(`/subject/${activeSubject.toLowerCase()}`);
    } else {
      navigate("/find-tutors");
    }
  };

  return (
    <section
      id={id}
      aria-labelledby="hero-discovery-heading"
      className="relative overflow-hidden bg-white border-b border-slate-200/80"
    >
      {/* Clean hairline architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_85%_65%_at_50%_0%,#000_55%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-18 sm:pb-24">
        {/* TOP AREA: EDITORIAL LOCKUP + DUAL CTA */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          {content.eyebrow && (
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0606cc]" aria-hidden="true" />
              <span>{content.eyebrow}</span>
            </div>
          )}

          <h1
            id="hero-discovery-heading"
            className="mt-5 text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-[-0.035em] text-slate-950 leading-[1.06]"
          >
            {content.title}{" "}
            {content.titleHighlight && (
              <span className="text-[#0606cc]">{content.titleHighlight}</span>
            )}
          </h1>

          {content.description && (
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-2xl mx-auto">
              {content.description}
            </p>
          )}

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            {content.primaryCta && (
              <Link
                to={content.primaryCta.href}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white shadow-sm shadow-indigo-900/15 transition-colors hover:bg-[#0505a8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0606cc] focus-visible:ring-offset-2"
              >
                <span>{content.primaryCta.label}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </Link>
            )}

            {content.secondaryCta && (
              <Link
                to={content.secondaryCta.href}
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-900 shadow-2xs transition-colors hover:bg-slate-50 hover:border-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                {content.secondaryCta.label}
              </Link>
            )}
          </div>
        </motion.div>

        {/* MAIN VISUAL AREA: LAYERED INTERACTIVE TUTOR DISCOVERY INTERFACE */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-12 sm:mt-16 max-w-6xl"
        >
          {/* Subtle UI depth backdrop layer */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -inset-x-4 -bottom-4 top-6 rounded-3xl border border-slate-200/70 bg-slate-50/80"
          />

          {/* Main Product Surface */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200/95 bg-white shadow-[0_24px_70px_-15px_rgba(15,23,42,0.1)]">
            {/* Browser/App Window Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-slate-50/70 px-4 sm:px-6 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                <span className="ml-2 text-xs font-medium text-slate-500">
                  Tutor Discovery
                </span>
              </div>
              <Link
                to="/find-tutors"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0606cc] hover:underline"
              >
                <span>Open Full Directory</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>

            {/* Functional Search + Subject Filter Bar */}
            <div className="border-b border-slate-200/80 p-4 sm:p-6">
              <form
                onSubmit={handleSearch}
                role="search"
                aria-label="Search FastTutors directory"
                className="flex flex-col sm:flex-row gap-2.5 rounded-xl border border-slate-200 bg-slate-50/60 p-1.5 focus-within:border-[#0606cc]/50 focus-within:bg-white transition-colors"
              >
                <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
                  <Search size={17} className="shrink-0 text-slate-400" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={content.searchPlaceholder}
                    aria-label="Search by subject, class, or city"
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                >
                  <span>Search Tutors</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </form>

              {/* Subject Filter Pills */}
              <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 shrink-0 mr-1">
                  <SlidersHorizontal size={12} aria-hidden="true" />
                  Subject:
                </span>
                {(content.filterSubjects || []).map((subj) => {
                  const isSelected = activeSubject === subj;
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => handleSelectSubject(subj)}
                      className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#0606cc] text-white"
                          : "border border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {subj}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Tutor Profile Previews Grid */}
            <div className="p-4 sm:p-6 bg-slate-50/30">
              {loading ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {[1, 2, 3].map((n) => (
                    <div
                      key={n}
                      className="h-40 rounded-xl border border-slate-200/80 bg-white p-4 animate-pulse"
                    >
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl bg-slate-200" />
                        <div className="flex-1 space-y-2">
                          <div className="h-3.5 w-2/3 rounded bg-slate-200" />
                          <div className="h-3 w-1/2 rounded bg-slate-100" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : tutors.length > 0 ? (
                <div className="grid gap-4 md:grid-cols-3">
                  {tutors.map((tutor) => {
                    const name = tutor.name || tutor.userId?.name || "Educator";
                    const subjects = tutor.subjects?.slice(0, 3) || [];
                    const modes = tutor.teachingModes?.slice(0, 2) || [];
                    const city = tutor.location?.city;
                    const rate = tutor.pricing?.hourlyRate;
                    const hasReviews = tutor.totalReviews > 0 && tutor.averageRating > 0;

                    return (
                      <Link
                        key={tutor._id}
                        to={`/tutor/${tutor._id}`}
                        className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={
                                  tutor.profilePhoto ||
                                  `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                    name
                                  )}&background=0606cc&color=ffffff&bold=true`
                                }
                                alt={name}
                                className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-slate-200 bg-slate-100"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-950 truncate group-hover:text-[#0606cc]">
                                  {name}
                                </p>
                                {tutor.headline ? (
                                  <p className="text-xs text-slate-500 truncate mt-0.5">
                                    {tutor.headline}
                                  </p>
                                ) : (
                                  city && (
                                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500 truncate">
                                      <MapPin size={11} aria-hidden="true" />
                                      {city}
                                    </p>
                                  )
                                )}
                              </div>
                            </div>

                            {hasReviews && (
                              <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 shrink-0">
                                <Star size={11} className="fill-amber-500 text-amber-500" aria-hidden="true" />
                                {tutor.averageRating.toFixed(1)}
                              </span>
                            )}
                          </div>

                          {subjects.length > 0 && (
                            <div className="mt-3.5 flex flex-wrap gap-1.5">
                              {subjects.map((s) => (
                                <span
                                  key={s}
                                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                          <span className="text-slate-500 capitalize">
                            {modes.length > 0 ? modes.join(" · ") : city || "1-on-1 Tuition"}
                          </span>
                          <span className="font-semibold text-slate-900 tabular-nums">
                            {rate > 0 ? `₹${rate}/hr` : "View Profile →"}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-white px-5 py-6">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      Explore educators for {activeSubject === "All" ? "every subject" : activeSubject}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Open the full tutor directory to browse profiles by city, class, and teaching mode.
                    </p>
                  </div>
                  <Link
                    to={activeSubject === "All" ? "/find-tutors" : `/subject/${activeSubject.toLowerCase()}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0606cc] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0505a8] shrink-0"
                  >
                    <span>Browse Directory</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
