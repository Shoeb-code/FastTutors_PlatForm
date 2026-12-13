import { useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowRight, Lock, Mail, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { sendParentLoginOtp } from "../../services/parentApi.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ParentLoginForm({
  formCopy,
  initialEmail = "",
  setStep,
  setEmail,
}) {
  const [emailInput, setEmailInput] = useState(initialEmail);
  const [fieldError, setFieldError] = useState("");
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const trimmed = emailInput.trim();
    if (!trimmed) {
      setFieldError("Please enter your email address.");
      return;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setFieldError("Please enter a valid email address.");
      return;
    }

    setFieldError("");
    setApiError("");

    try {
      setLoading(true);
      await sendParentLoginOtp(trimmed);
      setEmail(trimmed);
      toast.success("Verification code sent to your email.");
      setStep("verify-otp");
    } catch (error) {
      const msg =
        error?.message || "Unable to send verification code. Please try again.";
      setApiError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-[#1E1B4B] sm:text-[30px]">
          {formCopy?.title || "Welcome Back"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          {formCopy?.subtitle ||
            "Sign in to continue your learning journey."}
        </p>
      </div>

      {apiError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-sm text-rose-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden="true" />
          <span>{apiError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="parent-login-email"
            className="mb-2 block text-sm font-semibold text-slate-800"
          >
            {formCopy?.emailLabel || "Email address"}
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute top-1/2 left-4 h-[18px] w-[18px] -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="parent-login-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              aria-invalid={Boolean(fieldError)}
              aria-describedby={
                fieldError ? "parent-login-email-error" : "parent-login-otp-note"
              }
              value={emailInput}
              onChange={(e) => {
                setEmailInput(e.target.value);
                if (fieldError) setFieldError("");
                if (apiError) setApiError("");
              }}
              placeholder={formCopy?.emailPlaceholder || "you@example.com"}
              className={`h-[52px] w-full rounded-[11px] border bg-white pr-4 pl-11 text-[15px] text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none ${
                fieldError
                  ? "border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/15"
                  : "border-slate-200 hover:border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/15"
              }`}
            />
          </div>

          {fieldError ? (
            <p
              id="parent-login-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-rose-600"
            >
              {fieldError}
            </p>
          ) : (
            <p
              id="parent-login-otp-note"
              className="mt-2 text-xs text-slate-500"
            >
              {formCopy?.otpNote ||
                "We will send a 6-digit verification code to your email."}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-[52px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#1E1B4B] px-5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65 sm:text-[15px]"
        >
          {loading ? (
            <span>
              {formCopy?.loadingLabel || "Sending Verification Code..."}
            </span>
          ) : (
            <>
              <span>{formCopy?.submitLabel || "Sign In"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </form>

      {/* Subtle Trust & Workflow Details */}
      <div className="mt-7 space-y-2.5 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-4">
        <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
          <Lock className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
          <span>
            {formCopy?.trustItems?.[0] || "Secure one-time code sign-in"}
          </span>
        </div>
        <div className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
          <span>
            {formCopy?.trustItems?.[1] || "Privacy-conscious parent access"}
          </span>
        </div>
      </div>

      {/* Registration & Alternate Login Links */}
      <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-center text-xs text-slate-600 sm:text-[13px]">
        <p>
          New parent on FastTutors?{" "}
          <Link
            to="/post-tuition"
            className="font-semibold text-indigo-700 hover:text-indigo-900 hover:underline"
          >
            Post a tuition requirement
          </Link>
        </p>
        <p>
          Looking to teach?{" "}
          <Link
            to="/login"
            className="font-semibold text-slate-800 hover:text-indigo-700 hover:underline"
          >
            Tutor Sign In
          </Link>
        </p>
      </div>

      <p className="mt-5 text-center text-[11px] leading-relaxed text-slate-500">
        By continuing, you agree to our{" "}
        <Link to="/privacy-policy" className="underline hover:text-slate-800">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
