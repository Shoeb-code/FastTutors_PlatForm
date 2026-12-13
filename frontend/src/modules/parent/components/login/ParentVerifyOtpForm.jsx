import { useRef, useState } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, RefreshCcw, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import {
  sendParentLoginOtp,
  verifyParentLoginOtp,
} from "../../services/parentApi.js";
import { useAuth } from "../../../../context/AuthContext.jsx";

export default function ParentVerifyOtpForm({ email, setStep }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginParent } = useAuth();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleVerify = async (e) => {
    e.preventDefault();
    if (loading) return;

    const fullOtp = otp.join("");
    if (fullOtp.length < 6) {
      setErrorMessage("Please enter all 6 digits of your verification code.");
      return;
    }

    setErrorMessage("");
    try {
      setLoading(true);
      const response = await verifyParentLoginOtp(email, fullOtp);
      loginParent(response.parent);
      toast.success(response.message || "Signed in successfully");
      const redirectTo = location.state?.redirectTo || "/parent/dashboard";
      navigate(redirectTo, { replace: true });
    } catch (error) {
      const msg = error?.message || "Invalid or expired verification code.";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (index, value) => {
    const clean = value.replace(/\D/g, "");
    if (value && !clean) return;

    const newOtp = [...otp];
    newOtp[index] = clean.slice(-1);
    setOtp(newOtp);
    if (errorMessage) setErrorMessage("");

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6)
      .split("");
    if (pasted.length === 6) {
      e.preventDefault();
      setOtp(pasted);
      setErrorMessage("");
      inputRefs.current[5]?.focus();
    }
  };

  const handleResendOtp = async () => {
    if (resendLoading) return;
    setErrorMessage("");
    try {
      setResendLoading(true);
      const response = await sendParentLoginOtp(email);
      toast.success(response.message || "Verification code resent");
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (error) {
      const msg = error?.message || "Failed to resend verification code.";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-7">
        <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-200/80 bg-indigo-50 text-indigo-700">
          <ShieldCheck className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-[28px]">
          Verify Your Email
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Enter the 6-digit verification code sent to{" "}
          <span className="font-semibold text-slate-900">{email}</span>.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleVerify} className="space-y-6">
        <div>
          <label className="mb-2.5 block text-xs font-semibold tracking-wider text-slate-500 uppercase">
            6-Digit Verification Code
          </label>
          <div
            className="grid grid-cols-6 gap-2 sm:gap-2.5"
            onPaste={handlePaste}
          >
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={1}
                aria-label={`Verification digit ${index + 1} of 6`}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="h-[52px] w-full rounded-[11px] border border-slate-200 bg-white text-center text-lg font-bold text-slate-900 transition-colors focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15 focus:outline-none sm:text-xl"
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || otp.join("").length < 6}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#1E1B4B] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-55 sm:text-[15px]"
        >
          <span>{loading ? "Verifying..." : "Verify & Sign In"}</span>
          {!loading && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
        </button>

        <div className="flex flex-col items-center gap-3 border-t border-slate-100 pt-5 text-sm">
          <button
            type="button"
            disabled={resendLoading}
            onClick={handleResendOtp}
            className="inline-flex items-center gap-2 font-semibold text-indigo-700 transition-colors hover:text-indigo-900 disabled:opacity-55"
          >
            <RefreshCcw className="h-4 w-4" aria-hidden="true" />
            <span>{resendLoading ? "Resending code..." : "Resend Code"}</span>
          </button>

          <button
            type="button"
            onClick={() => setStep("login")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-900 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Use a different email</span>
          </button>
        </div>
      </form>
    </div>
  );
}
