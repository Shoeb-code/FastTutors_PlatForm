import { Wallet, BadgeCheck, CheckCircle2, Sparkles, IndianRupee, HelpCircle } from "lucide-react";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-11 pr-4 py-3 text-base font-semibold text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 tracking-tight";

const HOURLY_PRESETS = [300, 500, 750, 1000, 1500];
const MONTHLY_PRESETS = [2500, 4000, 6000, 8000, 12000];

export default function PricingForm({ tutor, setTutor }) {
  const handlePricingChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      pricing: { ...(prev?.pricing || {}), [field]: value },
    }));
  };

  const hourlyRate = tutor?.pricing?.hourlyRate ?? "";
  const monthlyRate = tutor?.pricing?.monthlyRate ?? "";
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Tuition Pricing & Free Demo
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            Configure transparent fees to attract motivated students and establish your coaching value
          </p>
        </div>
      </div>

      {/* PRICING INPUTS */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <Wallet size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Standard Tuition Rates
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Set your rates in Indian Rupees (₹). You can adjust this anytime.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Hourly Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className={labelClass}>Hourly Rate</label>
              <span className="text-xs text-slate-400">per 1 hour lesson</span>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-400 font-bold text-base">₹</span>
              <input
                type="number"
                min="0"
                step="50"
                placeholder="500"
                value={hourlyRate}
                onChange={(e) =>
                  handlePricingChange(
                    "hourlyRate",
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                className={inputClass}
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {HOURLY_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handlePricingChange("hourlyRate", val)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                    Number(hourlyRate) === val
                      ? "bg-slate-900 text-white border-slate-900 font-bold"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  ₹{val}
                </button>
              ))}
            </div>
          </div>

          {/* Monthly Rate */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className={labelClass}>Monthly Rate</label>
              <span className="text-xs text-slate-400">approx 12-16 hrs / month</span>
            </div>
            <div className="relative">
              <span className="absolute left-4 top-3.5 text-slate-400 font-bold text-base">₹</span>
              <input
                type="number"
                min="0"
                step="500"
                placeholder="4000"
                value={monthlyRate}
                onChange={(e) =>
                  handlePricingChange(
                    "monthlyRate",
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
                className={inputClass}
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {MONTHLY_PRESETS.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handlePricingChange("monthlyRate", val)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
                    Number(monthlyRate) === val
                      ? "bg-slate-900 text-white border-slate-900 font-bold"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  ₹{val}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FREE DEMO TOGGLE CARD */}
      <div className="rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50/60 via-white to-emerald-50/40 p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
              <BadgeCheck size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">
                  Offer Free Introductory Demo Class (30-45 mins)
                </h3>
                <span className="hidden sm:inline-block text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white uppercase tracking-wider">
                  Recommended
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed max-w-xl">
                Tutors who offer a free 30-minute demonstration class get <strong>60% more trial lesson requests</strong>. It allows you to understand the student's level before committing.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handlePricingChange("freeDemoClass", !freeDemo)}
            className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none self-start sm:self-center ${
              freeDemo ? "bg-emerald-600" : "bg-slate-300"
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                freeDemo ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {freeDemo && (
          <div className="mt-5 flex items-center gap-2.5 rounded-xl bg-emerald-100/70 border border-emerald-200 px-4 py-3 text-sm font-semibold text-emerald-900 animate-in fade-in duration-200">
            <CheckCircle2 size={18} className="text-emerald-700 shrink-0" />
            <span>Active: A "Free Demo Session Available" badge will be highlighted on your tutor card!</span>
          </div>
        )}
      </div>

      {/* STUDENT FACING PREVIEW CARD */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-7 text-white shadow-xs">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-white/10 text-emerald-400 border border-white/10">
            <Wallet size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Student-Facing Pricing Card
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              How students and parents will view your charges on your public profile
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl bg-white/5 p-4 border border-white/5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Hourly Fee
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">
              {hourlyRate ? `₹${hourlyRate}` : "₹0"}{" "}
              <span className="text-xs font-normal text-slate-400">/ hour</span>
            </p>
          </div>

          <div className="rounded-xl bg-white/5 p-4 border border-white/5">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
              Monthly Package
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold text-white">
              {monthlyRate ? `₹${monthlyRate}` : "₹0"}{" "}
              <span className="text-xs font-normal text-slate-400">/ month</span>
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 border border-white/5">
          <span className="text-sm font-medium text-slate-300">
            Introductory Demo Class
          </span>
          <span
            className={`text-xs font-bold px-3 py-1 rounded-full ${
              freeDemo
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                : "bg-slate-800 text-slate-400 border border-slate-700"
            }`}
          >
            {freeDemo ? "FREE DEMO AVAILABLE" : "NO FREE DEMO"}
          </span>
        </div>
      </div>
    </div>
  );
}