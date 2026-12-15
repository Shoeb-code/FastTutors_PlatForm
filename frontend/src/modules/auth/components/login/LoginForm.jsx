// src/modules/auth/components/login/LoginForm.jsx

import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import AuthAlert from "../tutor-register/AuthAlert";

const REMEMBERED_EMAIL_KEY = "ft_tutor_remember_email";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getInitialRememberedEmail() {
  try {
    return localStorage.getItem(REMEMBERED_EMAIL_KEY) || "";
  } catch {
    return "";
  }
}

export default function LoginForm({ setStep }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser, loading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const [formData, setFormData] = useState(() => {
    const savedEmail = getInitialRememberedEmail();
    return {
      email: savedEmail,
      password: "",
      remember: Boolean(savedEmail),
    };
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (formError) {
      setFormError("");
    }
  };

  const validateForm = () => {
    const errors = {};
    const trimmedEmail = formData.email.trim();

    if (!trimmedEmail) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      errors.password = "Please enter your password.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || loading) return;

    setFormError("");
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        email: formData.email.trim(),
      };

      const response = await loginUser(payload);

      if (response?.success) {
        try {
          if (payload.remember) {
            localStorage.setItem(REMEMBERED_EMAIL_KEY, payload.email);
          } else {
            localStorage.removeItem(REMEMBERED_EMAIL_KEY);
          }
        } catch {
          // Ignore storage restrictions
        }

        const redirectTo = location.state?.redirectTo;
        const tuitionId = location.state?.tuitionId;

        if (redirectTo) {
          navigate(redirectTo, { state: { tuitionId }, replace: true });
          return;
        }

        const role = response?.data?.user?.role;
        if (role === "admin") {
          navigate("/admin/cms", { replace: true });
        } else if (role === "parent") {
          navigate("/parent/dashboard", { replace: true });
        } else {
          navigate("/tutor/dashboard", { replace: true });
        }
      } else {
        setFormError(
          response?.message || "Invalid email or password. Please try again."
        );
      }
    } catch {
      setFormError("Unable to sign in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const busy = isSubmitting || loading;

  return (
    <div className="w-full">
      {/* Centered Header */}
      <header className="mb-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
          TUTOR PORTAL
        </p>

        <h1 className="mt-2.5 text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-[#192B3A] sm:text-[38px]">
          Welcome back.
        </h1>

        <p className="mx-auto mt-2.5 max-w-[380px] text-[15px] leading-[1.6] text-[#65717C] sm:text-[15.5px]">
          Sign in to your tutor account and continue making a difference.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {formError && <AuthAlert type="error" message={formError} />}

        {/* Email Field */}
        <div>
          <label
            htmlFor="tutor-login-email"
            className="mb-1.5 block text-[13.5px] font-medium text-[#192B3A]"
          >
            Email address
          </label>
          <div
            className={`group relative flex h-[54px] items-center rounded-[11px] border bg-white px-3.5 transition-all ${
              fieldErrors.email
                ? "border-[#B9684D] focus-within:border-[#B9684D] focus-within:ring-[3px] focus-within:ring-[#B9684D]/12"
                : "border-[#E6E2DA] focus-within:border-[#192B3A] focus-within:ring-[3px] focus-within:ring-[#192B3A]/8"
            }`}
          >
            <Mail
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mr-2.5 shrink-0 text-[#65717C] transition-colors group-focus-within:text-[#192B3A]"
            />
            <input
              id="tutor-login-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "tutor-login-email-error" : undefined
              }
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              className="h-full w-full bg-transparent text-[15px] text-[#192B3A] outline-none placeholder:text-[#65717C]/70"
            />
          </div>
          {fieldErrors.email && (
            <p
              id="tutor-login-email-error"
              role="alert"
              className="mt-1.5 text-[12.5px] font-medium text-[#9A4329]"
            >
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="tutor-login-password"
            className="mb-1.5 block text-[13.5px] font-medium text-[#192B3A]"
          >
            Password
          </label>
          <div
            className={`group relative flex h-[54px] items-center rounded-[11px] border bg-white pl-3.5 pr-1.5 transition-all ${
              fieldErrors.password
                ? "border-[#B9684D] focus-within:border-[#B9684D] focus-within:ring-[3px] focus-within:ring-[#B9684D]/12"
                : "border-[#E6E2DA] focus-within:border-[#192B3A] focus-within:ring-[3px] focus-within:ring-[#192B3A]/8"
            }`}
          >
            <Lock
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mr-2.5 shrink-0 text-[#65717C] transition-colors group-focus-within:text-[#192B3A]"
            />
            <input
              id="tutor-login-password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              required
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password ? "tutor-login-password-error" : undefined
              }
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="h-full w-full bg-transparent text-[15px] text-[#192B3A] outline-none placeholder:text-[#65717C]/70"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#192B3A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] cursor-pointer"
            >
              {showPassword ? (
                <EyeOff size={17} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Eye size={17} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
          {fieldErrors.password && (
            <p
              id="tutor-login-password-error"
              role="alert"
              className="mt-1.5 text-[12.5px] font-medium text-[#9A4329]"
            >
              {fieldErrors.password}
            </p>
          )}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between gap-3 pt-0.5">
          <label className="inline-flex cursor-pointer select-none items-center gap-2 text-[13.5px] font-medium text-[#65717C] transition-colors hover:text-[#192B3A]">
            <input
              type="checkbox"
              name="remember"
              checked={formData.remember}
              onChange={handleChange}
              className="h-4 w-4 cursor-pointer rounded border-[#E6E2DA] accent-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/20"
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => setStep("forgot-password")}
            className="text-[13.5px] font-medium text-[#65717C] underline-offset-4 transition-colors hover:text-[#B9684D] hover:underline active:text-[#9A4329] focus:outline-none focus-visible:underline cursor-pointer"
          >
            Forgot Password?
          </button>
        </div>

        {/* Submit CTA */}
        <button
          type="submit"
          disabled={busy}
          className="group flex h-[54px] w-full items-center justify-center gap-2 rounded-[11px] bg-[#192B3A] px-5 text-[15.5px] font-semibold text-white transition-colors hover:bg-[#22394D] active:bg-[#13212D] disabled:cursor-not-allowed disabled:opacity-65 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 cursor-pointer"
        >
          {busy ? (
            <>
              <Loader2
                size={18}
                className="animate-spin text-white/90"
                aria-hidden="true"
              />
              <span>Signing in...</span>
            </>
          ) : (
            <>
              <span>Sign in to Tutor Account</span>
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

      {/* Tutor Registration Link */}
      <p className="mt-6 text-center text-[14px] text-[#65717C]">
        New to FastTutors?{" "}
        <Link
          to="/tutor-register"
          className="font-semibold text-[#192B3A] underline decoration-[#B9684D]/55 underline-offset-4 transition-colors hover:text-[#B9684D] hover:decoration-[#B9684D]"
        >
          Create your tutor account
        </Link>
      </p>
    </div>
  );
}
