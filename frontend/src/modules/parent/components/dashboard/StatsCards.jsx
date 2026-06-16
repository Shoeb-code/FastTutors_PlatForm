import { motion } from "framer-motion";

export default function StatsCards({
  stats = [],
}) {

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

      {stats.map(
        (
          item,
          index
        ) => {

          const Icon =
            item.icon;

          return (
            <motion.div
              key={
                item.title
              }
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay:
                  index *
                  0.06,
              }}
              whileHover={{
                y: -4,
              }}
              className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl"
            >

              {/* BACKGROUND GLOW */}
              <div className="absolute right-[-30px] top-[-30px] h-[120px] w-[120px] rounded-full bg-slate-100 opacity-50 blur-[50px]" />

              <div className="relative z-10 flex items-start justify-between">

                {/* LEFT */}
                <div>

                  <p className="text-sm font-medium text-slate-500">
                    {
                      item.title
                    }
                  </p>

                  <h2 className="mt-3 text-4xl font-black text-slate-900">
                    {
                      item.value
                    }
                  </h2>

                  {item.change && (
                    <div className="mt-3 inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">

                      {
                        item.change
                      }
                    </div>
                  )}
                </div>

                {/* ICON */}
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-[22px] transition-transform duration-300 group-hover:scale-110 ${
                    item.iconBg ||
                    "bg-slate-100"
                  }`}
                >

                  <Icon
                    size={26}
                    className={
                      item.iconColor ||
                      "text-slate-700"
                    }
                  />
                </div>
              </div>
            </motion.div>
          );
        }
      )}
    </div>
  );
}