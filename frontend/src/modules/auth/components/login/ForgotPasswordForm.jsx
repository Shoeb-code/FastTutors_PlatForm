// src/modules/auth/components/login/ForgotPasswordForm.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Mail, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

import { forgotPasswordApi } from "../../api/authApi";
import AuthAlert from "../tutor-register/AuthAlert";

export default function ForgotPasswordForm({ setStep, setEmail }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmailValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  /* ---------------- ASYNC PASSWORD RECOVERY RUNNER ---------------- */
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
      
      setEmail(email);
      setStep("verify-otp");
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Something went wrong";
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
      className="w-full max-w-md mx-auto px-1"
    >
      {/* BRAND & NAVIGATION HEADER */}
      <div className="mb-6 sm:mb-8 text-center sm:text-left">
        <motion.button
          whileHover={{ x: -3 }}
          type="button"
          onClick={() => setStep("login")}
          className="mb-4 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 transition hover:text-black"
        >
          <ArrowLeft size={18} className="text-amber-800" />
              Back to Login
         </motion.button>
        
        <div className="mb-3 block">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600 tracking-wide uppercase">
            <ShieldCheck size={18} className="text-emerald-500" />
            Secure Recovery
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-pink-600">
          Forgot Password?
        </h2>

        <p className="mt-1.5 text-[14px] text-slate-600 leading-relaxed max-w-xs mx-auto sm:mx-0">
          Enter your registered email and we’ll send you a verification OTP to reset your password.
        </p>
      </div>

      {/* RECOVERY INTERACTION FORM */}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        
        {/* COMPONENT ALIGNED ERROR SYSTEM */}
        {errorMessage && (
          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>
            <AuthAlert type="error" message={errorMessage} />
          </motion.div>
        )}

        {/* EMAIL ADDRESS CONTROLLER */}
        <div className="space-y-1">
          <label className="block text-[13px] font-bold text-slate-700 tracking-wide uppercase">
            Email Address
          </label>

          <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-2 h-11 sm:h-13 transition-all focus-within:border-black focus-within:shadow-xs">
            <Mail size={18} className="text-blue-600 shrink-0 mr-2.5" />
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmailValue(e.target.value)}
              className="w-full bg-transparent text-[15px] sm:text-[18px] outline-none text-black placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* SUBMIT TRANSACTION ACTION ENGINE */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          disabled={loading}
          type="submit"
          className="group flex h-11 sm:h-13 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm sm:text-base font-semibold text-white transition-all hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-70 shadow-xs"
        >
          {loading ? (
            "Sending OTP..."
          ) : (
            <>
              Send OTP
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
}