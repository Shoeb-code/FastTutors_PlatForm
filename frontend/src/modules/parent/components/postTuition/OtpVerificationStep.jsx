import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ShieldCheck, Smartphone, RefreshCw, CheckCircle2 } from "lucide-react";

export default function OtpVerificationStep({ formData, updateFormData }) {
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
    setCanResend(true);
  }, [timer]);

  const handleOtpChange = (index, value) => {
    const otpArray = (formData.otp || "").split("");
    otpArray[index] = value;
    const newOtp = otpArray.join("");

    updateFormData("otp", newOtp);
    
    // Auto focus next input block
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const resendOtp = () => {
    setTimer(30);
    setCanResend(false);
    console.log("Resend OTP Request Fired");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4 sm:space-y-6 will-change-transform"
    >
      {/* HEADER SECTION */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 sm:px-3 sm:py-1">
          <ShieldCheck size={12} className="text-emerald-600 sm:size-[14px]" />
          <span className="text-[12px] sm:text-[14px] font-bold text-emerald-700 uppercase tracking-wide">
            Phone Verification
          </span>
        </div>

        <h2 className="mt-2 text-lg font-black text-slate-900 sm:mt-4 sm:text-3xl">
          Verify your phone number
        </h2>

        <p className="mt-1 max-w-xl text-[11px] leading-normal text-slate-500 sm:mt-1.5 sm:text-sm sm:leading-relaxed">
          We've sent a 6-digit verification security token code to your registered phone number.
        </p>
      </div>

      {/* PHONE CARD INFOBAR - HIGH DENSITY */}
      <motion.div
        whileHover={{ y: -1 }}
        className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4 will-change-transform"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-slate-900 text-white shrink-0">
            <Smartphone size={16} className="sm:size-[20px]" />
          </div>
          <div>
            <p className="text-[10px] sm:text-xs text-slate-500">OTP sent to verified device</p>
            <h3 className="text-xs sm:text-base font-bold text-slate-900 tracking-tight">
              +91 {formData.phone || "XXXXXX"}
            </h3>
          </div>
        </div>
      </motion.div>

      {/* COMPRESSED 6-DIGIT OTP BOX GRID */}
      <div>
        <label className="mb-2 block text-center text-xs font-bold text-slate-700 sm:text-sm">
          Enter 6-digit OTP
        </label>
        <div className="flex justify-center gap-1.5 sm:gap-3">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              pattern="[0-9]*"
              inputMode="numeric"
              maxLength={1}
              value={(formData.otp || "")[index] || ""}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              className="h-11 w-9 sm:h-14 sm:w-12 rounded-lg sm:rounded-xl border border-slate-200 bg-slate-50 text-center text-sm sm:text-lg font-bold text-slate-900 outline-none transition-all focus:border-slate-900 focus:bg-white focus:ring-1 focus:ring-slate-900 shadow-sm"
            />
          ))}
        </div>
      </div>

      {/* RESEND TICKER CONTROL */}
      <div className="text-center">
        {canResend ? (
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={resendOtp}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-all hover:bg-slate-50 hover:border-slate-300 shadow-sm"
          >
            <RefreshCw size={12} />
            Resend OTP
          </motion.button>
        ) : (
          <p className="text-xs font-bold text-slate-400">
            Resend OTP in <span className="text-slate-900">{timer}s</span>
          </p>
        )}
      </div>

      {/* FINAL STEP TRUST FOOTER CARD */}
      <motion.div
        whileHover={{ y: -1 }}
        className="rounded-xl sm:rounded-2xl border border-emerald-100 bg-emerald-50/60 p-3 sm:p-4 will-change-transform"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-md sm:rounded-lg bg-white border border-emerald-100 text-emerald-600">
            <CheckCircle2 size={14} className="sm:size-[18px]" />
          </div>
          <div>
            <h3 className="text-[11px] font-bold text-slate-900 sm:text-xs">Final structural step</h3>
            <p className="mt-0.5 text-[10px] leading-relaxed text-slate-600 sm:text-xs">
              After verification matches lock, your requirement maps onto our matching matrix pipelines instantly to dispatch highly vetted educators.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}