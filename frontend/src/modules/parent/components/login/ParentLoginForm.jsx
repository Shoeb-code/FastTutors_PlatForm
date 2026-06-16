import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

import { sendParentLoginOtp } from "../../services/parentApi.js";

export default function ParentLoginForm({
  setStep,
  setEmail,
}) {
  const [email, setEmailInput] = useState("");
  const [loading, setLoading] =useState(false);

  const handleSubmit = async (e) => {
      e.preventDefault();

      if (!email.trim()) {
        return toast.error("Please enter email");
      }

      try {
        setLoading(true);
        const response = await sendParentLoginOtp(email);
        toast.success( response.message ||"OTP sent successfully");
        setEmail(email);

        setStep("verify-otp");
      } catch (error) {
        toast.error(error.message ||"Failed to send OTP");
      } finally {
        setLoading(false);
      }
    };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      className="w-full"
    >
      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">

        {/* HEADER */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-8 text-center sm:px-8 sm:py-10">

          {/* Glow */}
          <div className="absolute left-[-40px] top-[-40px] h-[120px] w-[120px] rounded-full bg-blue-500/20 blur-[70px]" />

          <div className="absolute bottom-[-30px] right-[-30px] h-[120px] w-[120px] rounded-full bg-emerald-500/20 blur-[70px]" />

          {/* Icon */}
          <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-white/10 backdrop-blur-xl sm:h-20 sm:w-20">

            <Mail
              size={30}
              className="text-white"
            />
          </div>

          {/* Title */}
          <h1 className="relative z-10 mt-5 text-2xl font-black text-white sm:text-4xl">
            Parent Login
          </h1>

          <p className="relative z-10 mt-3 text-sm leading-6 text-slate-300 sm:text-base">
            Securely login with
            email verification.
          </p>
        </div>

        {/* BODY */}
        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-6 p-5 sm:p-8"
        >

          {/* TRUST BADGE */}
          <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">

              <ShieldCheck
                size={18}
                className="text-emerald-600"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-800">
                Safe & Secure Login
              </p>

              <p className="text-xs text-slate-500">
                No password required
              </p>
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="relative">

              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) =>
                  setEmailInput(
                    e.target.value
                  )
                }
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-200"
              />
            </div>
          </div>

          {/* BUTTON */}
          <motion.button
            whileTap={{
              scale: 0.98,
            }}
            whileHover={{
              y: -1,
            }}
            disabled={loading}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              "Sending OTP..."
            ) : (
              <>
                Continue

                <ArrowRight
                  size={18}
                />
              </>
            )}
          </motion.button>

          {/* FOOTER */}
          <p className="text-center text-xs leading-6 text-slate-500 sm:text-sm">
            We’ll send a secure
            verification code to
            your email address.
          </p>
        </form>
      </div>
    </motion.div>
  );
}