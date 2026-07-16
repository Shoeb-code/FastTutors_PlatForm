// src/modules/auth/components/login/ForgotPasswordForm.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

import { forgotPasswordApi } from "../../api/authApi";

export default function ForgotPasswordForm({ setStep, setEmail }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmailValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrorMessage("");

      if (!email.trim()) {
        return setErrorMessage("Email is required");
      }
      const response = await forgotPasswordApi({ email });
      toast.success(response.message || "OTP sent successfully");
      
      // save email globally
      setEmail(email);
      // move to otp screen
      setStep("verify-otp");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md  sm:px-0 mx-auto"
    >
      {/* Header */}
      <div className="mb-6 text-center sm:text-left">
        <motion.button
          whileHover={{ x: -4 }}
          type="button"
          onClick={() => setStep("login")}
          className="mb-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 transition hover:text-slate-800"
        >
          <ArrowLeft size={16} />
          Back to Login
        </motion.button>

        <div></div> {/* Visual Spacer */}
        
        <div className="mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1 text-xs font-semibold text-blue-700">
          <ShieldCheck size={14} />
          Secure Recovery
        </div>

        <h2 className="text-2xl sm:text-3xl md:text-[38px] font-extrabold leading-tight tracking-tight text-slate-900">
          Forgot Password?
        </h2>

        <p className="mt-1.5 text-sm sm:text-[15px] leading-relaxed text-slate-500 max-w-sm mx-auto sm:mx-0">
          Enter your registered email and we’ll send you a verification OTP to reset your password.
        </p>
      </div>

      {/* Card Wrapper */}
      <div className="rounded-2xl  sm:rounded-[32px] border border-slate-100 sm:border-slate-200 bg-white px-2  py-5 sm:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          
          {/* Error Message */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-600"
            >
              {errorMessage}
            </motion.div>
          )}

          {/* Email Input */}
          <div>
            <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="group relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-600"
              />

              <input
                type="email"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmailValue(e.target.value)}
                className="h-12 sm:h-14 w-full rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/50 pl-11 pr-4 text-sm sm:text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="group flex h-12 sm:h-14 w-full items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-blue-600 text-sm sm:text-base font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? (
              "Sending OTP..."
            ) : (
              <>
                Send OTP
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}