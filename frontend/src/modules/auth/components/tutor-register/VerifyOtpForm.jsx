// src/modules/auth/components/tutor-register/VerifyOtpForm.jsx

import { useEffect, useRef, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { ShieldCheck, RotateCcw, ArrowLeft, Clock, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext.jsx";
import { verifyForgotOtpApi } from "../../api/authApi";

const VerifyOtpForm = ({ email, setStep, type = "register" }) => {
  const navigate = useNavigate();
  const { verifyOtp, resendOtp, loading } = useAuth();

  /* ---------------- STATE MANAGEMENT ---------------- */
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(120); // 2-MINUTE COUNTDOWN (120 SECONDS)
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef([]);
  const hasTriggeredRef = useRef(false);

  /* ---------------- 2-MINUTE COUNTDOWN TIMER ---------------- */
  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // Focus the first input box on initial mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  // Format seconds to mm:ss
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  /* ---------------- AUTO-VERIFICATION ENGINE ---------------- */
  const triggerAutoVerify = useCallback(
    async (codeToVerify) => {
      if (hasTriggeredRef.current || isVerifying || loading) return;
      hasTriggeredRef.current = true;
      setIsVerifying(true);

      try {
        if (type === "register") {
          const response = await verifyOtp({ email, otp: codeToVerify });
          toast.success("Account verified successfully! Welcome to your dashboard.");
          const role = response?.user?.role || response?.data?.user?.role || "tutor";
          if (role === "tutor") {
            navigate("/tutor/dashboard", { replace: true });
          } else {
            navigate("/", { replace: true });
          }
        } else {
          const response = await verifyForgotOtpApi({ email, otp: codeToVerify });
          toast.success(response.message || "OTP verified successfully");
          setStep("create-password");
        }
      } catch (error) {
        if (type !== "register") {
          toast.error(
            error.response?.data?.message || error.message || "Invalid OTP. Please check and try again."
          );
        }
        hasTriggeredRef.current = false;
      } finally {
        setIsVerifying(false);
      }
    },
    [email, type, verifyOtp, navigate, setStep, isVerifying, loading]
  );

  /* ---------------- OTP CHANGE & AUTO-ADVANCE ---------------- */
  const handleOtpChange = (value, index) => {
    const cleanDigits = value.replace(/\D/g, "");

    // If multiple digits were input (e.g. from mobile autocomplete or paste)
    if (cleanDigits.length > 1) {
      const digits = cleanDigits.slice(0, 6);
      const updatedOtp = [...otp];
      for (let i = 0; i < 6; i++) {
        updatedOtp[i] = digits[i] || "";
      }
      setOtp(updatedOtp);

      const nextFocus = Math.min(digits.length, 5);
      inputRefs.current[nextFocus]?.focus();

      if (digits.length === 6) {
        triggerAutoVerify(digits);
      }
      return;
    }

    const singleDigit = cleanDigits.slice(-1);
    const updatedOtp = [...otp];
    updatedOtp[index] = singleDigit;
    setOtp(updatedOtp);

    // Auto-advance focus to next input box
    if (singleDigit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify if all 6 digits are filled
    const fullCode = updatedOtp.join("");
    if (fullCode.length === 6 && updatedOtp.every((d) => d !== "")) {
      triggerAutoVerify(fullCode);
    }
  };

  /* ---------------- COPY-PASTE OTP HANDLER ---------------- */
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").trim();
    const digits = pastedData.replace(/\D/g, "").slice(0, 6);
    if (!digits) return;

    const updatedOtp = [...otp];
    for (let i = 0; i < 6; i++) {
      updatedOtp[i] = digits[i] || "";
    }
    setOtp(updatedOtp);

    // Focus the next empty input or the last input
    const nextIndex = Math.min(digits.length, 5);
    inputRefs.current[nextIndex]?.focus();

    // Auto-verify if all 6 digits were pasted
    if (digits.length === 6) {
      triggerAutoVerify(digits);
    }
  };

  /* ---------------- KEYBOARD NAVIGATION (BACKSPACE) ---------------- */
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      hasTriggeredRef.current = false;
    }
  };

  /* ---------------- MANUAL FORM SUBMIT ---------------- */
  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const finalOtp = otp.join("");
    if (finalOtp.length !== 6) {
      return toast.error("Please enter the complete 6-digit OTP");
    }
    triggerAutoVerify(finalOtp);
  };

  /* ---------------- RESEND OTP: RESET INPUTS & REGENERATE ---------------- */
  const handleResendOtp = async () => {
    if (timer > 0 || isResending) return;

    try {
      setIsResending(true);
      // 1. Reset OTP input fields in frontend
      setOtp(["", "", "", "", "", ""]);
      hasTriggeredRef.current = false;

      // 2. Focus first input box
      inputRefs.current[0]?.focus();

      // 3. Reset 2-minute countdown timer
      setTimer(120);

      // 4. Generate & send new OTP via backend
      const res = await resendOtp(email);
      toast.success(res?.message || "New OTP generated & sent to your email!");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Failed to resend OTP");
    } finally {
      setIsResending(false);
    }
  };

  const isFormLoading = loading || isVerifying || isResending;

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
          className="mx-auto mb-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-slate-900 text-white shadow-lg shadow-indigo-500/15"
        >
          <ShieldCheck size={28} />
        </motion.div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          Verify Email OTP
        </h2>

        <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
          Enter the 6-digit verification code sent to{" "}
          <span className="block font-bold text-slate-900 mt-0.5 truncate max-w-full">
            {email}
          </span>
        </p>

        {/* 2-MINUTE COUNTDOWN BADGE */}
        <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-indigo-150 bg-indigo-50/70 px-3.5 py-1 text-xs font-bold text-indigo-900">
          <Clock size={13} className="text-indigo-600" />
          <span>
            {timer > 0 ? (
              <>Expires in <span className="font-mono text-indigo-700">{formatTime(timer)}</span></>
            ) : (
              <span className="text-amber-800">OTP Expired</span>
            )}
          </span>
        </div>
      </div>

      {/* CORE VERIFICATION FORM MODULE */}
      <form onSubmit={handleVerifyOtp} className="space-y-5 sm:space-y-6">
        {/* RESPONSIVE SEGMENTED OTP BLOCK GRID WITH PASTE SUPPORT */}
        <div
          onPaste={handlePaste}
          className="flex items-center justify-center gap-2 sm:gap-2.5 text-black"
        >
          {otp.map((digit, index) => (
            <motion.input
              whileFocus={{ scale: 1.03 }}
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              value={digit}
              disabled={isFormLoading}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className={`h-12 w-11 sm:h-14 sm:w-13 rounded-2xl border text-center text-xl sm:text-2xl font-black outline-none transition-all duration-200 ${
                digit
                  ? "border-indigo-600 bg-indigo-50/30 text-indigo-950 ring-2 ring-indigo-500/10"
                  : "border-slate-200 bg-white text-slate-900 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-100"
              }`}
            />
          ))}
        </div>

        {/* AUTO-VERIFYING STATUS FEEDBACK */}
        {isVerifying && (
          <div className="flex items-center justify-center gap-2 text-xs font-bold text-indigo-600">
            <Loader2 size={15} className="animate-spin" />
            <span>Verifying OTP automatically...</span>
          </div>
        )}

        {/* PRIMARY SUBMIT ACTION BUTTON */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit"
          disabled={isFormLoading || otp.join("").length !== 6}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3.5 sm:py-4 text-base font-bold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isFormLoading ? (
            <div className="flex items-center gap-2">
              <Loader2 size={18} className="animate-spin" />
              <span>Verifying...</span>
            </div>
          ) : (
            <span>Verify & Continue</span>
          )}
        </motion.button>

        {/* RESEND MANAGEMENT PANEL */}
        <div className="flex items-center justify-between text-xs sm:text-sm border-t border-slate-100 pt-4">
          <p className="text-slate-500 font-medium">
            {timer > 0 ? (
              <>Resend available in <span className="font-mono font-bold text-slate-800">{formatTime(timer)}</span></>
            ) : (
              "Didn't receive the OTP code?"
            )}
          </p>

          <button
            type="button"
            disabled={timer > 0 || isResending}
            onClick={handleResendOtp}
            className="flex items-center gap-1.5 font-bold text-indigo-600 hover:text-indigo-800 disabled:no-underline disabled:cursor-not-allowed disabled:opacity-40 transition-all"
          >
            {isResending ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <RotateCcw size={14} />
            )}
            <span>Resend OTP</span>
          </button>
        </div>

        {/* RETURN NAVIGATION */}
        <button
          type="button"
          onClick={() => setStep(type === "register" ? "register" : "forgot-password")}
          className="flex w-full items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-400 hover:text-slate-800 transition-colors pt-1"
        >
          <ArrowLeft size={14} />
          <span>Return to registration form</span>
        </button>
      </form>
    </motion.div>
  );
};

export default VerifyOtpForm;