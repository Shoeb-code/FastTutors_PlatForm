import { motion } from "framer-motion";
import {User,Mail,Phone,ShieldCheck,} from "lucide-react";

export default function ParentDetailsStep({formData,updateFormData,}) {

  return (
    <motion.div
      initial={{  opacity: 0, y: 15,}}
      animate={{ opacity: 1, y: 0, }}
      transition={{duration: 0.3,}}
      className="space-y-8"
    >

      {/* HEADER */}
      <div>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">

          <ShieldCheck
            size={16}
            className="text-emerald-600"
          />

          <span className="text-sm font-semibold text-emerald-700">
            Secure Parent Verification
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-black text-slate-900">
          Tell us about yourself
        </h2>

        <p className="mt-3 max-w-2xl text-slate-500 leading-7">
          We use these details
          to connect you with
          trusted tutors and
          verify tuition requests.
        </p>
      </div>

      {/* FORM */}
      <div className="grid gap-6">

        {/* Parent Name */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Parent Name
          </label>

          <div className="group relative">

            <User
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-slate-900"
            />

            <input
              type="text"
               placeholder="Enter parent full name"
               value={formData.parentName }
               onChange={(e) =>
                updateFormData( "parentName", e.target.value)
              }
              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>

        {/* Phone */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Phone Number
          </label>

          <div className="group relative">

            <Phone
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-slate-900"
            />

            <input
              type="tel"
              placeholder="+91 Enter phone number"
              value={ formData.phone }
              onChange={(e) =>updateFormData("phone",e.target.value)}

              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
            />
          </div>

          <p className="mt-2 text-sm text-slate-500">
            OTP verification will be sent to this number.
          </p>
        </div>

        {/* Email */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Email Address
            {/* <span className="ml-2 text-slate-400">
              (Optional)
            </span> */}
          </label>

          <div className="group relative">

            <Mail
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-slate-900"
            />

            <input
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => updateFormData("email",e.target.value) }

              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* INFO CARD */}
      <motion.div
        whileHover={{y: -3,}}
        className="rounded-[28px] border border-blue-100 bg-blue-50 p-5"
      >

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-white">

            <ShieldCheck
              size={22}
              className="text-blue-600"
            />
          </div>

          <div>

            <h3 className="font-bold text-slate-900">
              Your privacy matters
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Your contact details stay private and are only used for tutor matching and OTP  verification.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}