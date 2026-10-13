import { motion } from "framer-motion";

export default function StatsCards({ stats = [] }) {
  const colorMap = {
    "Active Posts": {
      iconBg: "bg-indigo-50 text-indigo-600 border-indigo-100/80",
      accent: "text-indigo-600",
      badge: "bg-indigo-50/70 text-indigo-700",
      label: "Live on platform",
    },
    "Tutor Responses": {
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100/80",
      accent: "text-emerald-600",
      badge: "bg-emerald-50/70 text-emerald-700",
      label: "Educator proposals",
    },
    "Responses": {
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-100/80",
      accent: "text-emerald-600",
      badge: "bg-emerald-50/70 text-emerald-700",
      label: "Educator proposals",
    },
    "Pending": {
      iconBg: "bg-amber-50 text-amber-600 border-amber-100/80",
      accent: "text-amber-600",
      badge: "bg-amber-50/70 text-amber-700",
      label: "Awaiting review",
    },
    "Matched": {
      iconBg: "bg-sky-50 text-sky-600 border-sky-100/80",
      accent: "text-sky-600",
      badge: "bg-sky-50/70 text-sky-700",
      label: "Tutors connected",
    },
  };

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((item, index) => {
        const Icon = item.icon;
        const conf = colorMap[item.title] || {
          iconBg: "bg-slate-100 text-slate-700 border-slate-200",
          accent: "text-slate-900",
          badge: "bg-slate-100 text-slate-600",
          label: "Total count",
        };

        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.2 }}
            whileHover={{ y: -3 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4.5 sm:p-5 shadow-xs transition-all duration-200 hover:border-slate-300 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  {item.title}
                </p>
                <h3 className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                  {item.value}
                </h3>
              </div>

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${conf.iconBg}`}
              >
                <Icon size={20} />
              </div>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-100/80 flex items-center justify-between text-[11px]">
              <span className="text-slate-400 font-medium">
                {conf.label}
              </span>
              <span className={`px-2 py-0.5 rounded-full font-bold ${conf.badge}`}>
                {item.value > 0 ? "Active" : "None"}
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}