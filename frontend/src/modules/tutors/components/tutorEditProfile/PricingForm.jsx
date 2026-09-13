import { Wallet, BadgeCheck, CheckCircle2 } from "lucide-react";

// Standard input & label classes (16px text size, balanced borders)
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

const labelClass =
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

export default function PricingForm({ tutor, setTutor }) {
  const handlePricingChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      pricing: { ...prev?.pricing, [field]: value },
    }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Tuition Pricing
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Set competitive fees to attract students and grow your practice
        </p>
      </div>

      {/* PRICING INPUTS */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <Wallet size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Pricing Details
            </h3>
            <p className="text-sm font-normal text-slate-500">
              Define your hourly and monthly tuition rates
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className={labelClass}>Hourly Rate (₹)</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 500"
              value={tutor?.pricing?.hourlyRate || ""}
              onChange={(e) =>
                handlePricingChange(
                  "hourlyRate",
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Monthly Rate (₹)</label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 4000"
              value={tutor?.pricing?.monthlyRate || ""}
              onChange={(e) =>
                handlePricingChange(
                  "monthlyRate",
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              className={inputClass}
            />
          </div>
        </div>
      </div>

      {/* FREE DEMO TOGGLE */}
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50/30 p-6 shadow-xs">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white text-emerald-600 border border-emerald-100 shadow-2xs">
              <BadgeCheck size={20} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Free Demo Class
              </h3>
              <p className="text-sm font-normal text-slate-600">
                Offer a free introductory session to build trust with new students
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              handlePricingChange(
                "freeDemoClass",
                !tutor?.pricing?.freeDemoClass
              )
            }
            className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              tutor?.pricing?.freeDemoClass ? "bg-emerald-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                tutor?.pricing?.freeDemoClass
                  ? "translate-x-5"
                  : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {tutor?.pricing?.freeDemoClass && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-emerald-100/70 px-4 py-3 text-base font-medium text-emerald-900">
            <CheckCircle2 size={18} className="text-emerald-700 shrink-0" />
            Students will see a "Free Demo Available" badge on your profile.
          </div>
        )}
      </div>

      {/* DARK MODE PREVIEW */}
      <div className="rounded-2xl border border-slate-100 bg-slate-900 p-6 text-white shadow-xs">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-white/10 text-emerald-400 border border-white/10">
            <Wallet size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Pricing Summary Preview
            </h3>
            <p className="text-sm font-normal text-slate-400">
              How students see your pricing structure on your public profile
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
          <div className="rounded-xl bg-white/5 p-4 border border-white/5">
            <p className="text-sm font-medium text-slate-400 mb-1">
              Hourly Fee
            </p>
            <p className="text-2xl font-bold text-white">
              ₹{tutor?.pricing?.hourlyRate || 0}
            </p>
          </div>

          <div className="rounded-xl bg-white/5 p-4 border border-white/5">
            <p className="text-sm font-medium text-slate-400 mb-1">
              Monthly Fee
            </p>
            <p className="text-2xl font-bold text-white">
              ₹{tutor?.pricing?.monthlyRate || 0}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 border border-white/5">
          <span className="text-base font-medium text-slate-200">
            Free Demo Session
          </span>
          <span
            className={`text-sm font-semibold px-3 py-1 rounded-lg ${
              tutor?.pricing?.freeDemoClass
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                : "bg-slate-800 text-slate-400 border border-slate-700"
            }`}
          >
            {tutor?.pricing?.freeDemoClass ? "ENABLED" : "DISABLED"}
          </span>
        </div>
      </div>
    </div>
  );
}