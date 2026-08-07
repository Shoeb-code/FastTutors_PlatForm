import { motion } from "framer-motion";
import { User, Mail, Phone, ShieldCheck } from "lucide-react";

export default function ParentDetailsStep({ formData, updateFormData }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 will-change-transform"
    >
      {/* HEADER SECTION */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1">
          <ShieldCheck size={14} className="text-emerald-600" />
          <span className="text-[12px] sm:text-[14px] font-bold text-emerald-700 uppercase tracking-wide">
            Secure Parent Verification
          </span>
        </div>

        <h2 className="mt-4 text-xl font-black text-slate-900 sm:text-3xl">
          Tell us about yourself
        </h2>

        <p className="mt-1.5 max-w-xl text-[13px] sm:text-[15px] leading-relaxed text-slate-600 sm:text-sm">
          We use these details to connect you with trusted tutors and verify target tuition requests securely.
        </p>
      </div>

      {/* FORM FIELDS MATRIX */}
      <div className="grid gap-4">
        
        {/* Parent Name */}
        <div>
          <label className="mb-1.5 block text-[16px] sm:text-[18px] font-bold text-slate-700 sm:text-sm">
            Parent Name
          </label>
          <div className="group relative">
            <User
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600 transition-colors "
            />
            <input
              type="text"
              placeholder="Enter parent full name"
              value={formData.parentName || ""}
              onChange={(e) => updateFormData("parentName", e.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-[14px] sm:text-[15px] text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:bg-white"
            />
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label className="mb-1.5 block text-[16px] sm:text-[18px] font-bold text-slate-700 sm:text-sm">
            Phone Number
          </label>
          <div className="group relative">
            <Phone
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-green-600 transition-colors "
            />
            <input
              type="tel"
              placeholder="784589XXXX"
              value={formData.phone || ""}
              onChange={(e) => updateFormData("phone", e.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-[14px] sm:text-[15px] text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-green-600 focus:bg-white"
            />
          </div>
          <p className="mt-1.5 text-[13px] text-slate-500 font-medium">
            OTP verification will be issued to this number.
          </p>
        </div>

        {/* Email Address */}
        <div>
          <label className="mb-1.5 block text-[16px] sm:text-[18px] font-bold text-slate-700 sm:text-sm">
            Email Address
          </label>
          <div className="group relative">
            <Mail
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600 transition-colors "
            />
            <input
              type="email"
              placeholder="Enter email address"
              value={formData.email || ""}
              onChange={(e) => updateFormData("email", e.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-[14px] sm:text-[15px] text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-red-700 focus:bg-white"
            />
          </div>
        </div>
        
      </div>

      {/* PRIVACY FOOTER CARD */}
      <motion.div
        whileHover={{ y: -1 }}
        className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 will-change-transform"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-blue-100 text-blue-600">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h3 className="text-[15px] sm:text-[18px] font-bold text-slate-900 sm:text-sm">
              Your privacy matters
            </h3>
            <p className="mt-1 text-[13px] sm:text-[15px] leading-relaxed text-slate-600 sm:text-xs">
              Contact parameters stay isolated and are solely allocated for system verification match pipelines.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}