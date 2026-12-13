import { useEffect, useRef, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { ShieldCheck, RotateCcw, ArrowLeft, Clock, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext.jsx";
import { verifyForgotOtpApi } from "../../api/authApi";

const VerifyOtpForm = ({ email, setStep, type = "register" }) => {
  const navigate = useNavigate();
  const { verifyOtp, resendOtp, loading } = useAuth();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(120);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const inputRefs = useRef([]);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (timer <= 0) return;
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [timer]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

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
            error.response?.data?.message ||
              error.message ||
              "Invalid OTP. Please check and try again."
          );
        }
        hasTriggeredRef.current = false;
      } finally {
        setIsVerifying(false);
      }
    },
    [email, type, verifyOtp, navigate, setStep, isVerifying, loading]
  );

  const handleOtpChange = (value, index) => {
    const cleanDigits = value.replace(/\D/g, "");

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

    if (singleDigit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = updatedOtp.join("");
    if (fullCode.length === 6 && updatedOtp.every((d) => d !== "")) {
      triggerAutoVerify(fullCode);
    }
  };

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

    const nextIndex = Math.min(digits.length, 5);
    inputRefs.current[nextIndex]?.focus();

    if (digits.length === 6) {
      triggerAutoVerify(digits);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      hasTriggeredRef.current = false;
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const finalOtp = otp.join("");
    if (finalOtp.length !== 6) {
      return toast.error("Please enter the complete 6-digit OTP");
    }
    triggerAutoVerify(finalOtp);
  };

  const handleResendOtp = async () => {
    if (timer > 0 || isResending) return;

    try {
      setIsResending(true);
      setOtp(["", "", "", "", "", ""]);
      hasTriggeredRef.current = false;
      inputRefs.current[0]?.focus();
      setTimer(120);

      const res = await resendOtp(email);
      toast.success(res?.message || "New OTP generated & sent to your email!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message || "Failed to resend OTP"
      );
    } finally {
      setIsResending(false);
    }
  };

  const isFormLoading = loading || isVerifying || isResending;

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Header */}
      <div className="mb-7 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] text-[#192B3A]">
          <ShieldCheck size={26} strokeWidth={1.9} className="text-[#B9684D]" aria-hidden="true" />
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
          Verify Email OTP
        </h2>

        <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#65717C] sm:text-sm">
          Enter the 6-digit verification code sent to{" "}
          <span className="mt-0.5 block max-w-full truncate font-semibold text-[#192B3A]">
            {email}
          </span>
        </p>

        <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-3.5 py-1 text-xs font-semibold text-[#192B3A]">
          <Clock size={13} className="text-[#B9684D]" aria-hidden="true" />
          <span>
            {timer > 0 ? (
              <>
                Expires in{" "}
                <span className="font-mono text-[#192B3A]">{formatTime(timer)}</span>
              </>
            ) : (
              <span className="text-[#B9684D]">OTP Expired</span>
            )}
          </span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleVerifyOtp} className="space-y-6">
        <div
          onPaste={handlePaste}
          className="flex items-center justify-center gap-1.5 sm:gap-2.5"
        >
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={1}
              aria-label={`Digit ${index + 1}`}
              value={digit}
              disabled={isFormLoading}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              className={`h-12 w-10 rounded-xl border text-center text-lg font-bold outline-none transition-colors sm:h-14 sm:w-12 sm:text-xl ${
                digit
                  ? "border-[#192B3A] bg-[#F7F5F0]/80 text-[#192B3A]"
                  : "border-[#E6E2DA] bg-white text-[#192B3A] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          ))}
        </div>

        {isVerifying && (
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#B9684D]">
            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
            <span>Verifying OTP automatically...</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isFormLoading || otp.join("").length !== 6}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#B9684D] disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer"
        >
          {isFormLoading ? (
            <>
              <Loader2 size={17} className="animate-spin" aria-hidden="true" />
              <span>Verifying...</span>
            </>
          ) : (
            <span>Verify &amp; Continue</span>
          )}
        </button>

        <div className="flex items-center justify-between border-t border-[#E6E2DA] pt-4 text-xs sm:text-sm">
          <p className="font-medium text-[#65717C]">
            {timer > 0 ? (
              <>
                Resend in{" "}
                <span className="font-mono font-semibold text-[#192B3A]">
                  {formatTime(timer)}
                </span>
              </>
            ) : (
              "Didn't receive the code?"
            )}
          </p>

          <button
            type="button"
            disabled={timer > 0 || isResending}
            onClick={handleResendOtp}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-[#B9684D] transition-colors hover:text-[#192B3A] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            {isResending ? (
              <Loader2 size={14} className="animate-spin" aria-hidden="true" />
            ) : (
              <RotateCcw size={14} aria-hidden="true" />
            )}
            <span>Resend OTP</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            setStep(type === "register" ? "register" : "forgot-password")
          }
          className="flex min-h-[40px] w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#65717C] transition-colors hover:text-[#192B3A] sm:text-sm cursor-pointer"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          <span>
            {type === "register"
              ? "Return to registration form"
              : "Back to login"}
          </span>
        </button>
      </form>
    </div>
  );
};

export default VerifyOtpForm;
