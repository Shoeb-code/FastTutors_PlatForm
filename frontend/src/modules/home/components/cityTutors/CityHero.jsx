import { motion } from "framer-motion";
import { 
  MapPin, Sparkles, Search, ShieldCheck, 
  GraduationCap, Star, Users, CheckCircle2 
} from "lucide-react";

export const POPULAR_CITIES = [
  { name: "All Cities", label: "All Metros", icon: "🌐" },
  { name: "Delhi", label: "Delhi NCR", icon: "🏛️" },
  { name: "Mumbai", label: "Mumbai", icon: "🌊" },
  { name: "Bengaluru", label: "Bengaluru", icon: "💻" },
  { name: "Hyderabad", label: "Hyderabad", icon: "💎" },
  { name: "Pune", label: "Pune", icon: "🎓" },
  { name: "Kolkata", label: "Kolkata", icon: "🚖" },
  { name: "Chennai", label: "Chennai", icon: "🏖️" },
  { name: "Ahmedabad", label: "Ahmedabad", icon: "🪁" },
  { name: "Jaipur", label: "Jaipur", icon: "🏰" },
  { name: "Lucknow", label: "Lucknow", icon: "🕌" },
  { name: "Chandigarh", label: "Chandigarh", icon: "🌳" },
];

export default function CityHero({
  selectedCity,
  onSelectCity,
  searchTerm,
  setSearchTerm,
  totalTutors = 0,
}) {
  const isAll = !selectedCity || selectedCity.toLowerCase() === "all" || selectedCity.toLowerCase() === "all cities";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 px-5 py-10 sm:px-8 sm:py-14 text-white shadow-2xl">
      {/* Ambient background glow accents */}
      <div className="pointer-events-none absolute -top-24 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-blue-600/10 blur-[100px]" />

      <div className="relative mx-auto max-w-5xl text-center">
        {/* Top Highlight Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles size={14} className="text-amber-400" />
          <span className="text-xs font-semibold tracking-wide text-indigo-200 uppercase">
            SaaS Tutor Marketplace
          </span>
          <span className="hidden sm:inline text-indigo-400/60">•</span>
          <span className="hidden sm:inline text-xs font-medium text-slate-300">
            Verified Local Mentors
          </span>
        </motion.div>

        {/* Dynamic Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-5 text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl text-white"
        >
          {isAll ? (
            <>
              Explore Expert Tutors by <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">Cities</span>
            </>
          ) : (
            <>
              Best Home & Online Tutors in{" "}
              <span className="bg-gradient-to-r from-amber-300 via-orange-300 to-rose-300 bg-clip-text text-transparent">
                {selectedCity}
              </span>
            </>
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg"
        >
          Connect with top-rated, background-verified educators in {isAll ? "your city" : selectedCity}. 
          Compare hourly pricing, expertise, student reviews, and book a free trial class today.
        </motion.p>

        {/* Integrated Quick Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-8 max-w-2xl"
        >
          <div className="relative flex items-center rounded-2xl border border-white/15 bg-white/10 p-1.5 shadow-2xl backdrop-blur-xl transition-all focus-within:border-indigo-400 focus-within:bg-white/15">
            <div className="flex pl-3.5 text-slate-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search by tutor name, subject (e.g. Maths, Physics, NEET) or city...`}
              className="w-full bg-transparent px-3 py-2.5 text-sm sm:text-base text-white placeholder-slate-400 outline-none"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="mr-2 rounded-lg bg-white/10 px-2 py-1 text-xs font-semibold text-slate-300 hover:bg-white/20 transition-colors"
              >
                Clear
              </button>
            )}
          </div>
        </motion.div>

        {/* City Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-6"
        >
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
            <MapPin size={13} className="text-indigo-400" />
            <span>Popular Metros & Cities</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {POPULAR_CITIES.map((city) => {
              const isSelected =
                (city.name === "All Cities" && isAll) ||
                selectedCity?.toLowerCase() === city.name.toLowerCase();

              return (
                <button
                  key={city.name}
                  onClick={() => onSelectCity(city.name === "All Cities" ? "" : city.name)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    isSelected
                      ? "bg-white text-slate-950 shadow-md ring-2 ring-indigo-400"
                      : "bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white border border-white/10"
                  }`}
                >
                  <span className="text-sm">{city.icon}</span>
                  <span>{city.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Quick SaaS Stats Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-10 grid grid-cols-2 gap-3 border-t border-white/10 pt-6 sm:grid-cols-4 sm:gap-4"
        >
          <div className="flex items-center justify-center gap-2 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-blue-400">
              <Users size={18} />
            </div>
            <div>
              <p className="text-base font-extrabold text-white">{totalTutors > 0 ? `${totalTutors}+` : "2,500+"}</p>
              <p className="text-[11px] font-medium text-slate-400">Active Tutors</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
              <ShieldCheck size={18} />
            </div>
            <div>
              <p className="text-base font-extrabold text-white">100%</p>
              <p className="text-[11px] font-medium text-slate-400">Verified Credentials</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
              <Star size={18} className="fill-amber-400" />
            </div>
            <div>
              <p className="text-base font-extrabold text-white">4.9 / 5</p>
              <p className="text-[11px] font-medium text-slate-400">Parent Rating</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-left">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-500/20 text-purple-400">
              <GraduationCap size={18} />
            </div>
            <div>
              <p className="text-base font-extrabold text-white">Free Demo</p>
              <p className="text-[11px] font-medium text-slate-400">Trial Class</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
