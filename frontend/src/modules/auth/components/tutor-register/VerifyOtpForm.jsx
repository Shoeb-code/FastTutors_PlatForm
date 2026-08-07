// src/modules/auth/components/VerifyOtpForm.jsx

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { ShieldCheck, RotateCcw, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext.jsx";
import { verifyForgotOtpApi } from "../../api/authApi";

const VerifyOtpForm = ({ email, setStep, type = "register" }) => {
  const navigate = useNavigate();
  const { verifyOtp, resendOtp, loading } = useAuth();

  /* ---------------- STATE MANAGEMENT ---------------- */
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);

  /* ---------------- COUNTDOWN TIMER SYSTEM ---------------- */
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  /* ---------------- OTP INTERACTION ENGINE ---------------- */
  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    // Auto-advance Focus Framework
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  /* ---------------- DYNAMIC KEYBOARD HANDLING ---------------- */
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  /* ---------------- ASYNC OTP VALIDATION RUNNER ---------------- */
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const finalOtp = otp.join("");
      if (finalOtp.length !== 6) {
        return toast.error("Enter valid OTP");
      }

      if (type === "register") {
        await verifyOtp({ email, otp: finalOtp });
        toast.success("Account verified successfully");
        navigate("/login");
      } else {
        const response = await verifyForgotOtpApi({ email, otp: finalOtp });
        toast.success(response.message || "OTP verified");
        setStep("create-password");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Invalid OTP");
    }
  };

  /* ---------------- OTP RE-GENERATE INTERACTION ---------------- */
  const handleResendOtp = async () => {
    try {
      await resendOtp(email);
      toast.success("OTP resent successfully");
      setTimer(60);
    } catch (error) {
      toast.error(error.message || "Failed to resend OTP");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto px-1"
    >
      {/* BRAND & STATUS CONTEXT HEADER */}
      <div className="mb-6 sm:mb-8 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto mb-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-indigo-600 text-white shadow-md shadow-emerald-500/10"
        >
          <ShieldCheck size={26} />
        </motion.div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          Verify OTP
        </h2>
        
        <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
          Enter the 6-digit verification code sent to{" "}
          <span className="block font-semibold text-black mt-0.5 truncate max-w-full">
            {email}
          </span>
        </p>
      </div>

      {/* CORE VERIFICATION FORM MODULE */}
      <form onSubmit={handleVerifyOtp} className="space-y-5 sm:space-y-6">
        
        {/* RESPONSIVE SEGMENTED OTP BLOCK GRID */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 text-black">
          {otp.map((digit, index) => (
            <motion.input
              whileFocus={{ scale: 1.02 }}
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="h-11 w-10 sm:h-14 sm:w-12 rounded-xl border border-slate-200 text-center text-lg sm:text-2xl font-black outline-none transition-all focus:border-black focus:shadow-xs bg-white shadow-xs"
            />
          ))}
        </div>

        {/* PRIMARY TRANSACTION ACTION ENGINE */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-black py-3 sm:py-4 text-base sm:text-lg font-semibold text-white transition-all hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </motion.button>

        {/* RESEND MANAGEMENT PANEL */}
        <div className="flex items-center justify-between text-xs sm:text-sm border-t border-slate-100 pt-4">
          <p className="text-slate-500 font-medium">
            {timer > 0 ? `Resend code in ${timer}s` : "Didn't receive the code?"}
          </p>
          <button
            type="button"
            disabled={timer > 0}
            onClick={handleResendOtp}
            className="flex items-center gap-1.5 font-bold text-black hover:underline underline-offset-4 disabled:no-underline disabled:cursor-not-allowed disabled:opacity-40 transition-all"
          >
            <RotateCcw size={14} />
            Resend
          </button>
        </div>

        {/* REVERT / RETURN NAVIGATION CONTROLLER */}
        <button
          type="button"
          onClick={() => setStep(type === "register" ? "register" : "forgot-password")}
          className="flex w-full items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-black transition-colors pt-1"
        >
          <ArrowLeft size={14} />
          Return to previous step
        </button>
      </form>
    </motion.div>
  );
};

export default VerifyOtpForm;