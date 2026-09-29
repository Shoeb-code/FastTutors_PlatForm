import { motion } from "framer-motion";
import {
  IndianRupee,
  BadgeDollarSign,
  FileText,
  CircleDollarSign,
  Check,
  Sparkles,
} from "lucide-react";

export default function BudgetStep({ formData, updateFormData }) {
  const feeOptions = [
    2500,
    3000,
    3500,
    4000,
    4500,
    5000,
    6000,
    7000,
    8000,
  ];

  const isNegotiable = formData.isNegotiable !== false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: "easeOut" }}
      className="w-full space-y-6 sm:space-y-7"
    >
      {/* =========================================================
          HEADER
      ========================================================= */}
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
          <BadgeDollarSign
            size={14}
            strokeWidth={2}
            className="text-slate-700"
          />

          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-600">
            Budget & Expectations
          </span>
        </div>

        <h2 className="mt-3 text-[21px] font-black tracking-[-0.025em] text-slate-950 sm:mt-4 sm:text-[30px]">
          Set your tuition budget
        </h2>

        <p className="mt-1.5 max-w-xl text-[13px] leading-5 text-slate-500 sm:text-[14px] sm:leading-6">
          Tell us what you are comfortable spending so we can match tutors
          within your preferred budget.
        </p>
      </div>

      {/* =========================================================
          MAIN BUDGET SECTION
      ========================================================= */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-5">
        {/* SECTION HEADER */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <label className="block text-[13px] font-bold text-slate-900 sm:text-sm">
              Monthly tuition budget
            </label>

            <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
              Enter an amount or choose a suggested range
            </p>
          </div>

          <div className="hidden items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-1.5 sm:flex">
            <CircleDollarSign size={14} className="text-slate-500" />
            <span className="text-[11px] font-semibold text-slate-500">
              INR / month
            </span>
          </div>
        </div>

        {/* =====================================================
            LARGE INPUT
        ===================================================== */}
        <div className="mt-4">
          <div
            className={`group relative flex h-[54px] items-center rounded-xl border bg-slate-50 transition-all duration-200 sm:h-[58px] ${
              formData.fee
                ? "border-slate-300 bg-white"
                : "border-slate-200"
            } focus-within:border-slate-900 focus-within:bg-white focus-within:ring-4 focus-within:ring-slate-900/[0.04]`}
          >
            <div className="flex h-full w-11 shrink-0 items-center justify-center border-r border-slate-200">
              <IndianRupee
                size={17}
                strokeWidth={2.2}
                className="text-slate-500 transition-colors group-focus-within:text-slate-900"
              />
            </div>

            <input
              type="number"
              min="0"
              placeholder="Enter monthly budget"
              value={formData.fee || ""}
              onChange={(e) =>
                updateFormData(
                  "fee",
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              className="h-full w-full bg-transparent px-3 text-[18px] font-bold tracking-tight text-slate-950 outline-none placeholder:text-[15px] placeholder:font-medium placeholder:text-slate-400 sm:text-[20px]"
            />

            <span className="mr-4 hidden text-xs font-semibold text-slate-400 sm:block">
              / month
            </span>
          </div>
        </div>

        {/* =====================================================
            QUICK BUDGETS
        ===================================================== */}
        <div className="mt-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-400">
              Suggested budgets
            </span>

            {formData.fee && (
              <button
                type="button"
                onClick={() => updateFormData("fee", "")}
                className="text-[11px] font-semibold text-slate-400 transition-colors hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {feeOptions.map((amount) => {
              const isSelected = Number(formData.fee) === amount;

              return (
                <motion.button
                  key={amount}
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => updateFormData("fee", amount)}
                  className={`relative inline-flex h-9 items-center rounded-lg border px-3 text-[12px] font-bold transition-all duration-150 sm:h-10 sm:px-3.5 sm:text-[13px] ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {isSelected && (
                    <Check
                      size={13}
                      strokeWidth={2.5}
                      className="mr-1.5"
                    />
                  )}

                  ₹{amount.toLocaleString("en-IN")}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          NEGOTIABILITY
      ========================================================= */}
      <section>
        <div className="mb-2.5">
          <label className="block text-[13px] font-bold text-slate-900 sm:text-sm">
            Is your budget negotiable?
          </label>

          <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
            Let tutors know how flexible your budget is.
          </p>
        </div>

        <div className="inline-flex w-full max-w-[420px] rounded-xl border border-slate-200 bg-slate-100/70 p-1">
          {/* YES */}
          <button
            type="button"
            onClick={() => updateFormData("isNegotiable", true)}
            className={`relative flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-3 text-[12px] font-bold transition-all duration-200 sm:text-[13px] ${
              isNegotiable
                ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {isNegotiable && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white">
                <Check size={11} strokeWidth={3} />
              </span>
            )}

            {!isNegotiable && (
              <CircleDollarSign
                size={15}
                className="text-slate-400"
              />
            )}

            Flexible
          </button>

          {/* NO */}
          <button
            type="button"
            onClick={() => updateFormData("isNegotiable", false)}
            className={`relative flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-3 text-[12px] font-bold transition-all duration-200 sm:text-[13px] ${
              !isNegotiable
                ? "bg-white text-slate-950 shadow-sm ring-1 ring-slate-200"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {!isNegotiable && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-900 text-white">
                <Check size={11} strokeWidth={3} />
              </span>
            )}

            {isNegotiable && (
              <CircleDollarSign
                size={15}
                className="text-slate-400"
              />
            )}

            Fixed budget
          </button>
        </div>
      </section>

      {/* =========================================================
          ADDITIONAL NOTES
      ========================================================= */}
      <section>
        <div className="mb-2.5 flex items-end justify-between gap-3">
          <div>
            <label className="block text-[13px] font-bold text-slate-900 sm:text-sm">
              Additional notes
              <span className="ml-1.5 font-normal text-slate-400">
                Optional
              </span>
            </label>

            <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
              Share anything tutors should know about your expectations.
            </p>
          </div>

          <FileText
            size={15}
            className="mb-1 hidden text-slate-400 sm:block"
          />
        </div>

        <div className="relative">
          <textarea
            rows={3}
            maxLength={500}
            placeholder="For example: Looking for CBSE Class 10 Maths board preparation..."
            value={formData.description || ""}
            onChange={(e) =>
              updateFormData("description", e.target.value)
            }
            className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[13px] font-medium leading-5 text-slate-900 outline-none transition-all placeholder:font-normal placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-900/[0.04]"
          />

          <div className="pointer-events-none absolute bottom-2.5 right-3.5">
            <span className="text-[10px] font-medium text-slate-400">
              {(formData.description || "").length}/500
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================
          SMART MATCHING INFO
      ========================================================= */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 sm:p-4"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
          <Sparkles
            size={15}
            strokeWidth={2}
            className="text-slate-700"
          />
        </div>

        <div className="min-w-0">
          <h3 className="text-[12px] font-bold text-slate-900 sm:text-[13px]">
            Better budget details improve matching
          </h3>

          <p className="mt-0.5 max-w-2xl text-[11px] leading-4.5 text-slate-500 sm:text-xs sm:leading-5">
            Your budget and flexibility preferences help tutors understand
            the opportunity before responding.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}