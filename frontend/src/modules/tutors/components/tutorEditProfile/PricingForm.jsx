import { Wallet, IndianRupee, BadgeCheck, CheckCircle2 } from "lucide-react";

// Standardized UI Classes
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm lg:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const labelClass = "mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

export default function PricingForm({ tutor, setTutor }) {
  const handlePricingChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      pricing: { ...prev.pricing, [field]: value },
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900">Tuition Pricing</h2>
        <p className="text-sm text-slate-500 mt-1">Set your fees to attract students and grow your practice.</p>
      </div>

      {/* Pricing Inputs */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl"><Wallet size={20} /></div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Pricing Details</h3>
            <p className="text-xs text-slate-500">Set your hourly & monthly rates</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Hourly Rate (₹)</label>
            <input type="number" placeholder="500" value={tutor.pricing?.hourlyRate || ""} onChange={(e) => handlePricingChange("hourlyRate", Number(e.target.value))} className={inputClass} />
          </div>
          <div>
            <label className={labelClass}>Monthly Rate (₹)</label>
            <input type="number" placeholder="4000" value={tutor.pricing?.monthlyRate || ""} onChange={(e) => handlePricingChange("monthlyRate", Number(e.target.value))} className={inputClass} />
          </div>
        </div>
      </div>

      {/* Free Demo Toggle */}
      <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-4 sm:p-6 border border-emerald-100 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white text-emerald-600 rounded-xl shadow-sm"><BadgeCheck size={20} /></div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Free Demo Class</h3>
              <p className="text-xs text-slate-600">Gain student trust with a free session.</p>
            </div>
          </div>

          <button
            onClick={() => handlePricingChange("freeDemoClass", !tutor.pricing?.freeDemoClass)}
            className={`relative h-6 w-12 rounded-full transition-colors ${tutor.pricing?.freeDemoClass ? "bg-emerald-500" : "bg-slate-300"}`}
          >
            <span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-all ${tutor.pricing?.freeDemoClass ? "left-7" : "left-1"}`} />
          </button>
        </div>

        {tutor.pricing?.freeDemoClass && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-100/50 p-3 text-xs font-semibold text-emerald-800">
            <CheckCircle2 size={16} />
            Students will see "Free Demo Available" on your profile.
          </div>
        )}
      </div>

      {/* Dark Mode Preview */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white">
        <h3 className="font-bold text-lg mb-4">Pricing Preview</h3>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Hourly Fee</p>
            <p className="text-xl font-black">₹{tutor.pricing?.hourlyRate || 0}</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4">
            <p className="text-[10px] uppercase font-bold text-slate-400 mb-1">Monthly Fee</p>
            <p className="text-xl font-black">₹{tutor.pricing?.monthlyRate || 0}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between bg-white/5 rounded-xl p-4">
          <span className="text-sm font-medium">Free Demo</span>
          <span className={`text-xs font-bold px-2 py-1 rounded-lg ${tutor.pricing?.freeDemoClass ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-700 text-slate-400"}`}>
            {tutor.pricing?.freeDemoClass ? "ENABLED" : "DISABLED"}
          </span>
        </div>
      </div>
    </div>
  );
}