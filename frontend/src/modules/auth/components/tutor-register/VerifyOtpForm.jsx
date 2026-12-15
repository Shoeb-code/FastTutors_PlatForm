import { useEffect, useRef, useState, useCallback } from "react";
import toast from "react-hot-toast";
import { ShieldCheck, RotateCcw, ArrowLeft, Clock, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext.jsx";
import { verifyForgotOtpApi } from "../../api/authApi";
import AuthAlert from "./AuthAlert.jsx";

const VerifyOtpForm = ({ email, setStep, type = "register" }) => {
  const navigate = useNavigate();
  const { verifyOtp, resendOtp, loading } = useAuth();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(120);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const inputRefs = useRef([]);
  const verifyingLockRef = useRef(false);
  const lastRejectedOtpRef = useRef("");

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

  const submitVerification = useCallback(
    async (codeToVerify, { manual = false } = {}) => {
      const cleanCode = String(codeToVerify || "").replace(/\D/g, "");
      if (cleanCode.length !== 6) {
        if (manual) {
          setErrorMessage("Please enter the complete 6-digit OTP.");
        }
        return;
      }

      if (verifyingLockRef.current || isResending || verified) {
        return;
      }

      if (!manual && cleanCode === lastRejectedOtpRef.current) {
        return;
      }

      verifyingLockRef.current = true;
      setIsVerifying(true);
      setErrorMessage("");

      try {
        if (type === "register") {
          const response = await verifyOtp({ email, otp: cleanCode });
          lastRejectedOtpRef.current = "";
          setVerified(true);
          toast.success(
            response?.message || "Account verified successfully! Welcome to FastTutors."
          );

          const role =
            response?.user?.role || response?.data?.user?.role || "tutor";
          if (role === "admin") {
            navigate("/admin/cms", { replace: true });
          } else if (role === "tutor") {
            navigate("/tutor/dashboard", { replace: true });
          } else {
            navigate("/", { replace: true });
          }
        } else {
          const response = await verifyForgotOtpApi({ email, otp: cleanCode });
          if (!response?.success) {
            throw new Error(response?.message || "Invalid verification OTP.");
          }
          lastRejectedOtpRef.current = "";
          setVerified(true);
          toast.success(response.message || "OTP verified successfully");
          setStep("create-password");
        }
      } catch (error) {
        lastRejectedOtpRef.current = cleanCode;
        const isTimeout = error?.code === "ECONNABORTED";
        const isNetworkError = !error?.response && error?.request;
        const resolvedMessage = isTimeout
          ? "Verification timed out. Please try again."
          : isNetworkError
          ? "Network error. Please check your connection and try again."
          : error?.response?.data?.message ||
            error?.message ||
            "Invalid or expired OTP. Please check and try again.";

        setErrorMessage(resolvedMessage);
        if (type !== "register") {
          toast.error(resolvedMessage);
        }
      } finally {
        verifyingLockRef.current = false;
        setIsVerifying(false);
      }
    },
    [email, type, verifyOtp, navigate, setStep, isResending, verified]
  );

  const handleOtpChange = (value, index) => {
    const cleanDigits = String(value || "").replace(/\D/g, "");
    if (value && !cleanDigits) return;

    if (errorMessage) setErrorMessage("");

    if (cleanDigits.length > 1) {
      const digits = cleanDigits.slice(0, 6);
      const updatedOtp = Array.from({ length: 6 }, (_, i) => digits[i] || "");
      setOtp(updatedOtp);
      lastRejectedOtpRef.current = "";

      const nextFocus = Math.min(Math.max(digits.length - 1, 0), 5);
      inputRefs.current[nextFocus]?.focus();

      if (digits.length === 6) {
        submitVerification(digits);
      }
      return;
    }

    const singleDigit = cleanDigits.slice(-1);
    const updatedOtp = [...otp];
    updatedOtp[index] = singleDigit;
    setOtp(updatedOtp);
    lastRejectedOtpRef.current = "";

    if (singleDigit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    const fullCode = updatedOtp.join("");
    if (fullCode.length === 6 && updatedOtp.every((d) => d !== "")) {
      submitVerification(fullCode);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (verifyingLockRef.current || isResending) return;

    const pastedData = e.clipboardData?.getData("text/plain") || "";
    const digits = pastedData.replace(/\D/g, "").slice(0, 6);
    if (!digits) return;

    const updatedOtp = Array.from({ length: 6 }, (_, i) => digits[i] || "");
    setOtp(updatedOtp);
    setErrorMessage("");
    lastRejectedOtpRef.current = "";

    const focusIdx = Math.min(Math.max(digits.length - 1, 0), 5);
    inputRefs.current[focusIdx]?.focus();

    if (digits.length === 6) {
      submitVerification(digits);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
      lastRejectedOtpRef.current = "";
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    submitVerification(otp.join(""), { manual: true });
  };

  const handleResendOtp = async () => {
    if (timer > 0 || isResending || verifyingLockRef.current) return;

    try {
      setIsResending(true);
      setErrorMessage("");
      lastRejectedOtpRef.current = "";

      const res = await resendOtp(email);
      setOtp(["", "", "", "", "", ""]);
      setTimer(120);
      inputRefs.current[0]?.focus();
      toast.success(res?.message || "New OTP generated & sent to your email!");
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to resend OTP. Please try again.";
      setErrorMessage(msg);
      toast.error(msg);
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
          <ShieldCheck
            size={26}
            strokeWidth={1.9}
            className="text-[#B9684D]"
            aria-hidden="true"
          />
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
          Verify Email OTP
        </h2>

        <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#65717C] sm:text-sm">
          Enter the 6-digit verification code sent to{" "}
          <span className="mt-0.5 block max-w-full break-all font-semibold text-[#192B3A]">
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
      <form onSubmit={handleVerifyOtp} className="space-y-5">
        {errorMessage && <AuthAlert type="error" message={errorMessage} />}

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
              disabled={isFormLoading || verified}
              onChange={(e) => handleOtpChange(e.target.value, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`h-12 w-10 rounded-xl border text-center text-lg font-bold outline-none transition-colors sm:h-14 sm:w-12 sm:text-xl ${
                digit
                  ? "border-[#192B3A] bg-[#F7F5F0]/80 text-[#192B3A]"
                  : "border-[#E6E2DA] bg-white text-[#192B3A] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          ))}
        </div>

        {isVerifying && (
          <div
            aria-live="polite"
            className="flex items-center justify-center gap-2 text-xs font-semibold text-[#B9684D]"
          >
            <Loader2 size={15} className="animate-spin" aria-hidden="true" />
            <span>Verifying OTP automatically...</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isFormLoading || verified || otp.join("").length !== 6}
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-[#B9684D] disabled:cursor-not-allowed disabled:opacity-55 cursor-pointer"
        >
          {verified ? (
            <span>Verified! Redirecting...</span>
          ) : isVerifying || loading ? (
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
            disabled={timer > 0 || isResending || isVerifying || verified}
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
          disabled={isVerifying || verified}
          onClick={() =>
            setStep(type === "register" ? "register" : "forgot-password")
          }
          className="flex min-h-[40px] w-full items-center justify-center gap-1.5 text-xs font-semibold text-[#65717C] transition-colors hover:text-[#192B3A] disabled:opacity-50 sm:text-sm cursor-pointer"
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
