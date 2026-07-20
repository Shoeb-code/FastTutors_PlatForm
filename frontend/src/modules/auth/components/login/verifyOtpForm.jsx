// src/modules/auth/components/VerifyOtpForm.jsx

import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../../../context/AuthContext.jsx";
import toast from "react-hot-toast";
import { ShieldCheck, RotateCcw, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import AuthAlert from "./AuthAlert"; // Reusing your standardized alert component

const LoginVerifyOtpForm = ({ email, setStep }) => {
  const { verifyOtp, resendOtp, loading } = useAuth();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(60);
  const [error, setError] = useState("");
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError("");
    const finalOtp = otp.join("");
    if (finalOtp.length !== 6) return setError("Enter a valid 6-digit OTP");
    
    try {
      await verifyOtp({ email, otp: finalOtp });
      toast.success("Account verified successfully");
    } catch (err) {
      setError(err.message || "Invalid OTP");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md mx-auto px-1">
      <div className="text-center mb-6">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-black text-white shadow-xs">
          <ShieldCheck size={26} />
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Verify OTP</h2>
        <p className="mt-1.5 text-[14px] sm:text-[16px] text-slate-600">
          Enter the 6-digit code sent to <span className="block font-semibold text-black mt-0.5">{email}</span>
        </p>
      </div>

      <form onSubmit={handleVerifyOtp} className="space-y-4">
        {error && <AuthAlert type="error" message={error} />}

        <div className="flex justify-center gap-2">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="h-11 w-10 sm:h-13 sm:w-11 rounded-xl border border-slate-200 text-center text-lg font-black outline-none transition-all focus:border-black focus:shadow-xs bg-white"
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 sm:h-13 rounded-xl bg-black text-white text-sm font-semibold hover:bg-slate-900 transition disabled:opacity-70 shadow-xs"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        <div className="flex items-center justify-between text-xs sm:text-sm pt-2">
          <p className="text-slate-500 font-medium">
            {timer > 0 ? `Resend in ${timer}s` : "Didn't receive code?"}
          </p>
          <button
            type="button"
            disabled={timer > 0}
            onClick={() => { resendOtp(email); setTimer(60); }}
            className="font-bold text-black hover:underline disabled:opacity-40"
          >
            <span className="flex items-center gap-1.5"><RotateCcw size={14} /> Resend</span>
          </button>
        </div>

        <button type="button" onClick={() => setStep("register")} className="w-full flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-black pt-2">
          <ArrowLeft size={14} /> Back to Registration
        </button>
      </form>
    </motion.div>
  );
};

export default LoginVerifyOtpForm;