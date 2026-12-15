// src/modules/auth/components/login/ForgotPasswordForm.jsx

import { useState } from "react";
import { ArrowLeft, ArrowRight, Loader2, Mail } from "lucide-react";
import toast from "react-hot-toast";

import { forgotPasswordApi } from "../../api/authApi";
import AuthAlert from "../tutor-register/AuthAlert";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordForm({ setStep, setEmail }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmailValue] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage("Please enter your registered email address.");
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      const response = await forgotPasswordApi({ email: trimmedEmail });
      toast.success(response.message || "OTP sent successfully");

      setEmail(trimmedEmail);
      setStep("verify-otp");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to send verification code. Please try again.";
      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <header className="mb-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
          ACCOUNT RECOVERY
        </p>

        <h1 className="mt-2.5 text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-[#192B3A] sm:text-[36px]">
          Reset your password.
        </h1>

        <p className="mx-auto mt-2.5 max-w-[380px] text-[15px] leading-[1.6] text-[#65717C]">
          Enter your registered email and we&apos;ll send a verification OTP to reset your password.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {errorMessage && <AuthAlert type="error" message={errorMessage} />}

        <div>
          <label
            htmlFor="tutor-forgot-email"
            className="mb-1.5 block text-[13.5px] font-medium text-[#192B3A]"
          >
            Email address
          </label>
          <div className="group relative flex h-[54px] items-center rounded-[11px] border border-[#E6E2DA] bg-white px-3.5 transition-all focus-within:border-[#192B3A] focus-within:ring-[3px] focus-within:ring-[#192B3A]/8">
            <Mail
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mr-2.5 shrink-0 text-[#65717C] transition-colors group-focus-within:text-[#192B3A]"
            />
            <input
              id="tutor-forgot-email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmailValue(e.target.value);
                if (errorMessage) setErrorMessage("");
              }}
              className="h-full w-full bg-transparent text-[15px] text-[#192B3A] outline-none placeholder:text-[#65717C]/70"
            />
          </div>
        </div>

        <button
          disabled={loading}
          type="submit"
          className="group flex h-[54px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#192B3A] px-5 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#22394D] disabled:cursor-not-allowed disabled:opacity-65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" aria-hidden="true" />
              <span>Sending OTP...</span>
            </>
          ) : (
            <>
              <span>Send Verification OTP</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <button
          type="button"
          onClick={() => setStep("login")}
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#65717C] transition-colors hover:text-[#192B3A] cursor-pointer"
        >
          <ArrowLeft size={15} strokeWidth={1.8} aria-hidden="true" />
          <span>Back to sign in</span>
        </button>
      </div>
    </div>
  );
}
