import { motion } from "framer-motion";
import { Globe, MapPinned, Building2, MapPin, Home, Mailbox, ShieldCheck } from "lucide-react";

export default function AddressStep({ formData, updateFormData }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-6 will-change-transform"
    >
      {/* HEADER */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 sm:px-3 sm:py-1">
          <MapPin size={20} className="text-emerald-600 sm:size-[14px]" />
          <span className="text-[12px] sm:text-[14px] font-bold text-emerald-700 uppercase tracking-wide">
            Tuition Location
          </span>
        </div>
        <h2 className="mt-2 text-[15px] sm:text-[15px] font-black text-slate-900 sm:mt-4 sm:text-3xl">
          Where should tutoring happen?
        </h2>
        <p className="mt-1 max-w-xl text-[13px] sm:text-[15px] leading-normal text-slate-600 sm:mt-1.5 sm:text-sm sm:leading-relaxed">
          This helps tutors know the exact teaching location and improves local tutor matching configurations.
        </p>
      </div>

      {/* COUNTRY + STATE GRID - COMPRESSED */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        {/* Country */}
        <div>
          <label className="mb-1 block text-[13px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
            Country
          </label>
          <div className="group relative">
            <Globe
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:size-[16px]"
            />
            <input
              type="text"
              placeholder="Country"
              value={formData.country || ""}
              onChange={(e) => updateFormData("country", e.target.value)}
              className="h-9 sm:h-11 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 text-[13px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>

        {/* State */}
        <div>
          <label className="mb-1 block text-[13px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
            State
          </label>
          <div className="group relative">
            <MapPinned
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:size-[16px]"
            />
            <input
              type="text"
              placeholder="State"
              value={formData.state || ""}
              onChange={(e) => updateFormData("state", e.target.value)}
              className="h-9 sm:h-11 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 text-[13px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* CITY + AREA GRID - COMPRESSED */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        {/* City */}
        <div>
          <label className="mb-1 block text-[13px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
            City
          </label>
          <div className="group relative">
            <Building2
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:size-[16px]"
            />
            <input
              type="text"
              placeholder="City"
              value={formData.city || ""}
              onChange={(e) => updateFormData("city", e.target.value)}
              className="h-9 sm:h-11 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 text-[13px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>

        {/* Area */}
        <div>
          <label className="mb-1 block text-[13px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
            Area / Locality
          </label>
          <div className="group relative">
            <MapPin
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:size-[16px]"
            />
            <input
              type="text"
              placeholder="Area or locality"
              value={formData.area || ""}
              onChange={(e) => updateFormData("area", e.target.value)}
              className="h-9 sm:h-11 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 text-[13px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* FULL ADDRESS TEXTAREA - DENSE ROW COUNTS */}
      <div>
        <label className="mb-1 block text-[13px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Full Address
        </label>
        <div className="group relative">
          <Home
            size={14}
            className="absolute left-3.5 top-3 text-slate-400 transition-colors group-focus-within:text-slate-900 sm:left-4 sm:top-3.5 sm:size-[16px]"
          />
          <textarea
            rows={3}
            placeholder="House no, street, landmark..."
            value={formData.address || ""}
            onChange={(e) => updateFormData("address", e.target.value)}
            className="w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 pt-2 sm:pt-2.5 text-[13px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* PINCODE INPUT - COMPRESSED BY 30% */}
      <div>
        <label className="mb-1 block text-[13px] sm:text-[16px] font-bold text-slate-700 sm:mb-2 sm:text-sm">
          Pincode
        </label>
        <div className="group relative">
          <Mailbox
            size={20}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-green-600 transition-colors  sm:left-4 sm:size-[16px]"
          />
          <input
            type="number"
            placeholder="Enter pincode"
            value={formData.pincode || ""}
            onChange={(e) => updateFormData("pincode", e.target.value)}
            className="h-9 sm:h-11 w-full rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 pl-9 sm:pl-11 pr-4 text-[13px] sm:text-[15px] font-bold text-slate-900 outline-none transition-all placeholder:text-slate-400 placeholder:font-normal focus:border-green-700 focus:bg-white"
          />
        </div>
      </div>

      {/* TRUST SAFETY CARD */}
      <motion.div
        whileHover={{ y: -1 }}
        className="rounded-xl sm:rounded-2xl border border-blue-100 bg-blue-50/60 p-3 sm:p-4 will-change-transform"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg bg-white border border-blue-100 text-blue-600">
            <ShieldCheck size={20} className="sm:size-[18px]" />
          </div>
          <div>
            <h3 className="text-[14px] sm:text-[16px] font-bold text-slate-900 sm:text-xs">
              Address encryption privacy
            </h3>
            <p className="mt-0.5 text-[13px] sm:text-[16px] leading-relaxed text-slate-700 sm:text-xs">
              Your precise local perimeter deployment address details remain strictly secure and hidden until manual tutor assignments lock.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}