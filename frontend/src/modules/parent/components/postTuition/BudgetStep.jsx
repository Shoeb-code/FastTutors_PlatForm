import { motion } from "framer-motion";
import { IndianRupee, BadgeDollarSign, FileText, CircleDollarSign } from "lucide-react";

export default function BudgetStep({ formData, updateFormData }) {
  const feeOptions = [1000, 2000, 3000, 5000, 7000, 10000, 15000, 20000];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-6 will-change-transform"
    >
      {/* HEADER SECTION */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-50 px-2.5 py-0.5 sm:px-3 sm:py-1">
          <BadgeDollarSign size={12} className="text-amber-600 sm:size-[14px]" />
          <span className="text-[12px] sm:text-[14px] font-bold text-amber-700 uppercase tracking-wide">
            Budget & Expectations
          </span>
        </div>

        <h2 className="mt-2 text-[15px] sm:text-[22px] font-black text-slate-900 sm:mt-4 sm:text-3xl">
          Set your tuition budget
        </h2>

        <p className="mt-1 max-w-xl text-[13px] sm:text-[16px] leading-normal text-slate-600 sm:mt-1.5 sm:text-sm sm:leading-relaxed">
          Tutors matching your budget parameter controls are given structural system priority to optimize response velocity.
        </p>
      </div>

      {/* FEE DIRECT INPUT - COMPRESSED */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[17px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Monthly Tuition Fee
        </label>
        <div className="group relative">
          <IndianRupee
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:size-[20px]"
          />
          <input
            type="number"
            placeholder="Enter monthly budget"
            value={formData.fee || ""}
            onChange={(e) => updateFormData("fee", e.target.value)}
            className="h-9 sm:h-11 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 text-[14px] sm:text-[16px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* QUICK SELECT MATRIX */}
      <div>
        <label className="mb-1 block text-[15px] sm:text-[17px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Quick Select
        </label>
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
          {feeOptions.map((amount) => {
            const isSelected = Number(formData.fee) === amount;

            return (
              <motion.button
                key={amount}
                whileTap={{ scale: 0.97 }}
                onClick={() => updateFormData("fee", amount)}
                className={`rounded-lg sm:rounded-xl p-1.5 sm:p-2.5 text-center text-[13px] sm:text-[15px] font-bold border transition-all ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                }`}
              >
                ₹{amount}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* NEGOTIABLE TOGGLE GRID - COMPRESSED BY 30% ON MOBILE */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[17px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Budget Negotiable?
        </label>
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {/* YES ACTION BUTTON */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => updateFormData("isNegotiable", true)}
            className={`rounded-lg sm:rounded-xl p-2 sm:p-4 border transition-all ${
              formData.isNegotiable
                ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center gap-2 sm:flex-col sm:items-center sm:text-center sm:gap-1">
              <div className={`flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg ${
                formData.isNegotiable ? "bg-white/10 text-white" : "bg-slate-100 text-slate-500"
              }`}>
                <CircleDollarSign size={14} className="sm:size-[18px]" />
              </div>
              <div className="text-left sm:text-center min-w-0">
                <h3 className="text-[10px] sm:text-xs font-bold tracking-tight">Yes</h3>
                <p className={`text-[8px] sm:text-[10px] hidden xs:block ${formData.isNegotiable ? "text-slate-300" : "text-slate-400"}`}>
                  Open to discussion
                </p>
              </div>
            </div>
          </motion.button>

          {/* NO ACTION BUTTON */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => updateFormData("isNegotiable", false)}
            className={`rounded-lg sm:rounded-xl p-2 sm:p-4 border transition-all ${
              !formData.isNegotiable
                ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
            }`}
          >
            <div className="flex items-center gap-2 sm:flex-col sm:items-center sm:text-center sm:gap-1">
              <div className={`flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg ${
                !formData.isNegotiable ? "bg-white/10 text-white" : "bg-slate-100 text-slate-500"
              }`}>
                <CircleDollarSign size={14} className="sm:size-[18px]" />
              </div>
              <div className="text-left sm:text-center min-w-0">
                <h3 className="text-[10px] sm:text-xs font-bold tracking-tight">No</h3>
                <p className={`text-[8px] sm:text-[10px] hidden xs:block ${!formData.isNegotiable ? "text-slate-300" : "text-slate-400"}`}>
                  Fixed budget rate
                </p>
              </div>
            </div>
          </motion.button>
        </div>
      </div>

      {/* ADDITIONAL NOTES TEXTAREA */}
      <div>
        <label className="mb-1 block text-[14px] sm:text-[17px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Additional Notes <span className="text-slate-500 font-normal">(Optional)</span>
        </label>
        <div className="group relative">
          <FileText
            size={14}
            className="absolute left-3.5 top-3 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:top-3.5 sm:size-[16px]"
          />
          <textarea
            rows={2.5}
            placeholder="Looking for CBSE Class 10 Maths board preparation options..."
            value={formData.description || ""}
            onChange={(e) => updateFormData("description", e.target.value)}
            className="w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 pt-2 sm:pt-2.5 text-[12px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* STRATEGIC TRUST FOOTER CARD */}
      <motion.div
        whileHover={{ y: -1 }}
        className="rounded-xl sm:rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3 sm:p-4 will-change-transform"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg bg-white border border-emerald-100 text-emerald-600">
            <BadgeDollarSign size={16} className="sm:size-[18px]" />
          </div>
          <div>
            <h3 className="text-[14px] sm:text-[17px] font-bold text-slate-900 sm:text-xs">
              Optimized budget matching mechanics
            </h3>
            <p className="mt-0.5 text-[13px] sm:text-[15px] leading-relaxed text-slate-600 sm:text-xs">
              Realistic budgets automatically assist verified local educators in executing faster tuition deployments.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}