import { useEffect, useRef, useState } from "react";
import { MailCheck, RefreshCw, CheckCircle2, LockKeyhole } from "lucide-react";

const OTP_LENGTH = 6;

export default function OtpVerificationStep({
  formData,
  updateFormData,
  errors = {},
  onResendOtp,
}) {
  const [timer, setTimer] = useState(30);
  const [resending, setResending] = useState(false);
  const inputRefs = useRef([]);

  const otp = formData.otp || "";
  const canResend = timer <= 0 && !resending;
  const isComplete = otp.length === OTP_LENGTH;

  useEffect(() => {
    const id = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 120);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (timer <= 0) return undefined;
    const interval = setInterval(() => {
      setTimer((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  const handleOtpChange = (index, rawValue) => {
    const numericValue = rawValue.replace(/\D/g, "");
    const otpArray = Array.from(
      { length: OTP_LENGTH },
      (_, i) => otp[i] || ""
    );

    if (!numericValue) {
      otpArray[index] = "";
      updateFormData("otp", otpArray.join(""));
      return;
    }

    if (numericValue.length > 1) {
      const digits = numericValue.slice(0, OTP_LENGTH);
      updateFormData("otp", digits);
      const nextIndex = Math.min(digits.length, OTP_LENGTH - 1);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    otpArray[index] = numericValue;
    updateFormData("otp", otpArray.join(""));
    if (index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace") {
      const otpArray = Array.from(
        { length: OTP_LENGTH },
        (_, i) => otp[i] || ""
      );
      if (otpArray[index]) {
        otpArray[index] = "";
        updateFormData("otp", otpArray.join(""));
        return;
      }
      if (index > 0) {
        otpArray[index - 1] = "";
        updateFormData("otp", otpArray.join(""));
        inputRefs.current[index - 1]?.focus();
      }
    } else if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;
    updateFormData("otp", pasted);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleResend = async () => {
    if (!canResend) return;
    try {
      setResending(true);
      updateFormData("otp", "");
      if (onResendOtp) {
        await onResendOtp();
      }
      setTimer(30);
      inputRefs.current[0]?.focus();
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F7F5F0] text-[#B9684D] border border-[#E6E2DA]">
          <MailCheck size={20} aria-hidden="true" />
        </div>
        <div>
          <h3 className="text-lg font-semibold tracking-tight text-[#192B3A] sm:text-xl">
            Verify your email address
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#65717C]">
            Enter the 6-digit verification code sent to{" "}
            <span className="font-semibold text-[#192B3A]">
              {formData.email || "your email"}
            </span>
            .
          </p>
        </div>
      </div>

      {/* 6-Digit OTP Input Grid */}
      <div className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/75 p-5 sm:p-6">
        <div
          className="flex justify-center gap-2 sm:gap-3"
          onPaste={handlePaste}
        >
          {Array.from({ length: OTP_LENGTH }).map((_, index) => {
            const value = otp[index] || "";
            return (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                id={`tuition-otp-${index}`}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? "one-time-code" : "off"}
                maxLength={OTP_LENGTH}
                value={value}
                onChange={(e) => handleOtpChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                aria-label={`OTP digit ${index + 1}`}
                className={`h-12 w-10 rounded-xl border text-center text-lg font-semibold tabular-nums outline-none transition-colors sm:h-14 sm:w-12 sm:text-xl ${
                  errors.otp
                    ? "border-rose-500 bg-white text-[#192B3A]"
                    : value
                    ? "border-[#192B3A] bg-white text-[#192B3A] ring-2 ring-[#192B3A]/10"
                    : "border-[#E6E2DA] bg-white text-[#192B3A] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
                }`}
              />
            );
          })}
        </div>

        {errors.otp && (
          <p className="mt-3 text-center text-xs font-medium text-rose-600">
            {errors.otp}
          </p>
        )}

        <p className="mt-3 text-center text-xs text-[#65717C]">
          You can paste the full 6-digit code directly into any box.
        </p>

        {isComplete && (
          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-[#DDE5DC] bg-[#DDE5DC]/60 px-3 py-2 text-xs font-semibold text-[#192B3A]">
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>Code entered — click Verify &amp; Post Tuition below</span>
          </div>
        )}

        <div className="mt-5 flex justify-center">
          {canResend ? (
            <button
              type="button"
              onClick={handleResend}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40"
            >
              <RefreshCw size={13} aria-hidden="true" />
              <span>Resend verification code</span>
            </button>
          ) : (
            <p className="flex items-center gap-1.5 text-xs text-[#65717C]">
              <RefreshCw size={12} aria-hidden="true" />
              <span>
                {resending
                  ? "Sending code..."
                  : `Resend available in ${timer}s`}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#E6E2DA] bg-white p-4">
        <LockKeyhole
          size={16}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-[#65717C]"
        />
        <p className="text-xs leading-relaxed text-[#65717C]">
          This verification code is temporary and helps prevent spam on tutor
          enquiries.
        </p>
      </div>
    </div>
  );
}
