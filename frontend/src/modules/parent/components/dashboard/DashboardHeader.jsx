import { motion } from "framer-motion";

export default function DashboardHeader({
  title,
  subtitle,
  buttonText,
  onButtonClick,
  icon: Icon,
}) {

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
    >

      {/* LEFT */}
      <div>

        <h1 className="text-3xl font-black text-slate-900">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2 text-slate-500">
            {subtitle}
          </p>
        )}
      </div>

      {/* ACTION BUTTON */}
      {buttonText && (
        <button
          onClick={
            onButtonClick
          }
          className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-4 font-semibold text-white transition hover:bg-slate-800"
        >

          {Icon && (
            <Icon
              size={18}
            />
          )}

          {buttonText}
        </button>
      )}
    </motion.div>
  );
}