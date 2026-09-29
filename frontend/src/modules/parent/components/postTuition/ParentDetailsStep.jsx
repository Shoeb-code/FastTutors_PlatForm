import { motion } from "framer-motion";
import { User, Mail, Phone, ShieldCheck } from "lucide-react";

export default function ParentDetailsStep({ formData, updateFormData,errors }) {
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
  <label className="mb-1.5 block text-sm font-bold text-slate-700">
    Parent Name
  </label>

  <div className="relative">
    <User
      size={20}
      className={`absolute left-4 top-1/2 -translate-y-1/2 ${
        errors?.parentName ? "text-red-500" : "text-blue-600"
      }`}
    />

    <input
      type="text"
      placeholder="Enter parent full name"
      value={formData.parentName || ""}
      onChange={(e) =>
        updateFormData("parentName", e.target.value)
      }
      className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 text-[14px] text-slate-900 outline-none transition-all
        ${
          errors?.parentName
            ? "border-red-500 bg-red-50/30 focus:border-red-500"
            : "border-slate-200 focus:border-blue-600 focus:bg-white"
        }`}
    />
  </div>

  {errors?.parentName && (
    <p className="mt-1.5 text-sm font-medium text-red-500">
      {errors.parentName}
    </p>
  )}
</div>

        {/* Phone Number */}
       <div>
  <label className="mb-1.5 block text-sm font-bold text-slate-700">
    Phone Number
  </label>

  <div className="relative">
    <Phone
      size={20}
      className={`absolute left-4 top-1/2 -translate-y-1/2 ${
        errors?.phone ? "text-red-500" : "text-green-600"
      }`}
    />

    <input
      type="tel"
      placeholder="784589XXXX"
      value={formData.phone || ""}
      onChange={(e) =>
        updateFormData("phone", e.target.value)
      }
      className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 text-[14px] text-slate-900 outline-none transition-all
        ${
          errors?.phone
            ? "border-red-500 bg-red-50/30 focus:border-red-500"
            : "border-slate-200 focus:border-green-600 focus:bg-white"
        }`}
    />
  </div>

  {errors?.phone && (
    <p className="mt-1.5 text-sm font-medium text-red-500">
      {errors.phone}
    </p>
  )}
</div>

        {/* Email Address */}
       <div>
  <label className="mb-1.5 block text-sm font-bold text-slate-700">
    Email Address
  </label>

  <div className="relative">
    <Mail
      size={20}
      className={`absolute left-4 top-1/2 -translate-y-1/2 ${
        errors?.email ? "text-red-500" : "text-red-600"
      }`}
    />

    <input
      type="email"
      placeholder="Enter email address"
      value={formData.email || ""}
      onChange={(e) =>
        updateFormData("email", e.target.value)
      }
      className={`h-12 w-full rounded-xl border bg-slate-50 pl-11 pr-4 text-[14px] text-slate-900 outline-none transition-all
        ${
          errors?.email
            ? "border-red-500 bg-red-50/30 focus:border-red-500"
            : "border-slate-200 focus:border-red-600 focus:bg-white"
        }`}
    />
  </div>

  {errors?.email && (
    <p className="mt-1.5 text-sm font-medium text-red-500">
      {errors.email}
    </p>
  )}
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