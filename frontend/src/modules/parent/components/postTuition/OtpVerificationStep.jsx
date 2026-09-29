import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Smartphone,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export default function OtpVerificationStep({
  formData,
  updateFormData,
  onComplete,
}) {
  const OTP_LENGTH = 6;

  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const inputRefs = useRef([]);

  const otp = formData.otp || "";

  /* --------------------------------
     AUTO FOCUS FIRST INPUT
  -------------------------------- */
  useEffect(() => {
    const timerId = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 150);

    return () => clearTimeout(timerId);
  }, []);

  /* --------------------------------
     RESEND COUNTDOWN
  -------------------------------- */
  useEffect(() => {
    if (timer <= 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  /* --------------------------------
     CHECK OTP COMPLETION
  -------------------------------- */
  useEffect(() => {
    if (otp.length === OTP_LENGTH) {
      setIsComplete(true);

      // Optional callback
      onComplete?.(otp);
    } else {
      setIsComplete(false);
    }
  }, [otp, onComplete]);

  /* --------------------------------
     UPDATE OTP
  -------------------------------- */
  const updateOtp = (newOtp) => {
    updateFormData("otp", newOtp);
  };

  /* --------------------------------
     HANDLE SINGLE DIGIT
  -------------------------------- */
  const handleOtpChange = (index, value) => {
    // Keep only numbers
    const numericValue = value.replace(/\D/g, "");

    if (!numericValue) {
      const otpArray = otp.split("");
      otpArray[index] = "";

      updateOtp(otpArray.join(""));

      return;
    }

    // --------------------------------
    // PASTE / MULTIPLE DIGITS
    // --------------------------------
    if (numericValue.length > 1) {
      const pastedOtp = numericValue
        .slice(0, OTP_LENGTH)
        .split("");

      updateOtp(pastedOtp.join(""));

      const nextIndex = Math.min(
        pastedOtp.length,
        OTP_LENGTH - 1
      );

      setTimeout(() => {
        inputRefs.current[nextIndex]?.focus();
      }, 0);

      return;
    }

    // --------------------------------
    // NORMAL SINGLE DIGIT
    // --------------------------------
    const otpArray = otp.split("");

    // Make sure array has 6 positions
    while (otpArray.length < OTP_LENGTH) {
      otpArray.push("");
    }

    otpArray[index] = numericValue;

    const newOtp = otpArray.join("");

    updateOtp(newOtp);

    // Move to next input
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  /* --------------------------------
     HANDLE KEYBOARD
  -------------------------------- */
  const handleKeyDown = (index, event) => {
    // Backspace
    if (event.key === "Backspace") {
      const otpArray = otp.split("");

      if (otpArray[index]) {
        otpArray[index] = "";
        updateOtp(otpArray.join(""));
        return;
      }

      if (index > 0) {
        inputRefs.current[index - 1]?.focus();

        otpArray[index - 1] = "";
        updateOtp(otpArray.join(""));
      }

      return;
    }

    // Arrow Left
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }

    // Arrow Right
    if (
      event.key === "ArrowRight" &&
      index < OTP_LENGTH - 1
    ) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  /* --------------------------------
     HANDLE PASTE
  -------------------------------- */
  const handlePaste = (event) => {
    event.preventDefault();

    const pastedText = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pastedText) return;

    updateOtp(pastedText);

    const focusIndex = Math.min(
      pastedText.length,
      OTP_LENGTH - 1
    );

    setTimeout(() => {
      inputRefs.current[focusIndex]?.focus();
    }, 0);
  };

  /* --------------------------------
     RESEND OTP
  -------------------------------- */
  const resendOtp = async () => {
    if (!canResend) return;

    try {
      setTimer(30);
      setCanResend(false);
      setIsComplete(false);

      updateOtp("");

      // --------------------------------
      // CONNECT YOUR API HERE
      // --------------------------------
      //
      // Example:
      //
      // await axios.post(
      //   "/parent/send-otp",
      //   {
      //     email: formData.email,
      //   }
      // );

      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 100);
    } catch (error) {
      console.error("Resend OTP error:", error);

      setCanResend(true);
      setTimer(0);
    }
  };

  /* --------------------------------
     MASK PHONE NUMBER
  -------------------------------- */
  const getMaskedPhone = () => {
    const phone = formData.phone || "";

    if (!phone) {
      return "+91 ••••••••••";
    }

    if (phone.length <= 4) {
      return `+91 ${phone}`;
    }

    return `+91 ••••••${phone.slice(-4)}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mx-auto w-full max-w-2xl"
    >
      {/* =========================================
          MAIN CONTAINER
      ========================================== */}

      <div className="rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.25)] sm:p-7">
        {/* =========================================
            HEADER
        ========================================== */}

        <div className="text-center">
          {/* Security Badge */}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.05 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
              <ShieldCheck size={12} strokeWidth={2.5} />
            </span>

            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-700">
              Secure verification
            </span>
          </motion.div>

          <h2 className="mt-4 text-2xl font-black tracking-[-0.03em] text-slate-950 sm:text-3xl">
            Verify your phone
          </h2>

          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm">
            Enter the 6-digit verification code sent to your
            registered phone number.
          </p>
        </div>

        {/* =========================================
            PHONE INFORMATION
        ========================================== */}

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 flex max-w-md items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/80 px-3.5 py-3 sm:px-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white shadow-sm">
              <Smartphone size={18} />
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
                Code sent to
              </p>

              <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                {getMaskedPhone()}
              </p>
            </div>
          </div>

          <div className="hidden shrink-0 items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-emerald-600 shadow-sm sm:flex">
            <CheckCircle2 size={12} />
            Secure
          </div>
        </motion.div>

        {/* =========================================
            OTP SECTION
        ========================================== */}

        <div className="mx-auto mt-7 max-w-md">
          <div className="mb-3 flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 sm:text-sm">
              Verification code
            </label>

            <span className="text-[10px] font-medium text-slate-400 sm:text-xs">
              6 digits
            </span>
          </div>

          {/* OTP BOXES */}

          <div
            className="flex justify-center gap-1.5 sm:gap-2.5"
            onPaste={handlePaste}
          >
            {Array.from({ length: OTP_LENGTH }).map(
              (_, index) => {
                const value = otp[index] || "";

                return (
                  <motion.div
                    key={index}
                    animate={{
                      scale: value ? 1.02 : 1,
                    }}
                    transition={{
                      duration: 0.15,
                    }}
                  >
                    <input
                      ref={(element) => {
                        inputRefs.current[index] = element;
                      }}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      autoComplete={
                        index === 0 ? "one-time-code" : "off"
                      }
                      maxLength={OTP_LENGTH}
                      value={value}
                      onChange={(event) =>
                        handleOtpChange(
                          index,
                          event.target.value
                        )
                      }
                      onKeyDown={(event) =>
                        handleKeyDown(index, event)
                      }
                      onPaste={handlePaste}
                      aria-label={`OTP digit ${index + 1}`}
                      className={`
                        h-12 w-10
                        rounded-xl
                        border
                        bg-white
                        text-center
                        text-lg
                        font-black
                        tracking-tight
                        outline-none
                        transition-all
                        sm:h-14
                        sm:w-12
                        sm:rounded-2xl
                        sm:text-xl

                        ${
                          value
                            ? "border-slate-900 bg-slate-950 text-black shadow-[0_6px_18px_-8px_rgba(15,23,42,0.5)]"
                            : "border-slate-200 text-slate-900 hover:border-slate-300"
                        }

                        focus:border-slate-950
                        focus:ring-4
                        focus:ring-slate-900/5
                      `}
                    />
                  </motion.div>
                );
              }
            )}
          </div>

          {/* COPY/PASTE HELPER */}

          <p className="mt-3 text-center text-[10px] font-medium text-slate-400 sm:text-xs">
            You can paste the complete 6-digit code here
          </p>

          {/* VERIFIED STATE */}

          <AnimatePresence>
            {isComplete && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 5,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  height: "auto",
                }}
                exit={{
                  opacity: 0,
                  y: -5,
                  height: 0,
                }}
                className="mt-4 overflow-hidden"
              >
                <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5">
                  <CheckCircle2
                    size={15}
                    className="text-emerald-600"
                  />

                  <span className="text-xs font-bold text-emerald-700">
                    Verification code entered
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* =========================================
            RESEND
        ========================================== */}

        <div className="mt-6 flex justify-center">
          {canResend ? (
            <motion.button
              type="button"
              whileHover={{
                y: -1,
              }}
              whileTap={{
                scale: 0.97,
              }}
              onClick={resendOtp}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50"
            >
              <RefreshCw size={14} />

              Resend code
            </motion.button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-slate-400">
              <RefreshCw size={13} />

              <span>
                Resend available in{" "}
                <span className="font-bold text-slate-700">
                  {timer}s
                </span>
              </span>
            </div>
          )}
        </div>

        {/* =========================================
            SECURITY INFORMATION
        ========================================== */}

        <div className="mt-7 border-t border-slate-100 pt-5">
          <div className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <LockKeyhole size={15} />
            </div>

            <div>
              <p className="text-xs font-bold text-slate-800">
                Your verification is protected
              </p>

              <p className="mt-0.5 text-[10px] leading-relaxed text-slate-400 sm:text-xs">
                This verification code is temporary and should
                never be shared with anyone.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================
            OPTIONAL CONTINUE INDICATOR
        ========================================== */}

        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{
                opacity: 0,
                y: 6,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="mt-4 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-400"
            >
              <span>Ready to verify</span>
              <ArrowRight size={12} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}