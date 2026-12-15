import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "../../../../context/AuthContext";
import AuthInput from "./AuthInput";
import AuthAlert from "./AuthAlert";

export default function RegisterForm({ setStep, setEmail }) {
  const { registerUser, loading } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErrorMessage("");
      const trimmedName = formData.name.trim();
      const trimmedEmail = formData.email.trim();
      const trimmedPhone = formData.phone.trim();

      if (!trimmedName || !trimmedEmail || !trimmedPhone || !formData.password) {
        setErrorMessage("Please fill in all required fields.");
        return;
      }
      if (formData.password.length < 6) {
        setErrorMessage("Password must be at least 6 characters.");
        return;
      }

      const response = await registerUser({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        password: formData.password,
        role: "tutor",
      });

      if (!response?.success) {
        setErrorMessage(
          response?.message || "Unable to send OTP right now. Please try again."
        );
        return;
      }

      const resolvedEmail = response?.data?.email || trimmedEmail;
      setEmail(resolvedEmail);
      setStep("verify-otp");
    } catch (error) {
      const msg =
        typeof error === "string"
          ? error
          : error?.message || "Unable to create account right now. Please try again.";
      setErrorMessage(msg);
    }
  };

  return (
    <div className="w-full">
      {/* Clean Form Header */}
      <header className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
          JOIN FASTTUTORS
        </p>

        <h1 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#192B3A] sm:text-[1.75rem]">
          Create your tutor account
        </h1>

        <p className="mt-1.5 text-sm leading-relaxed text-[#65717C]">
          A few details to get your teaching journey started.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {errorMessage && <AuthAlert type="error" message={errorMessage} />}

        {/* Group 1: Personal Information */}
        <fieldset className="space-y-4">
          <legend className="mb-1 w-full border-b border-[#E6E2DA] pb-2 text-xs font-semibold tracking-wide text-[#65717C]">
            Personal Information
          </legend>

          <AuthInput
            id="tutor-register-name"
            label="Full name"
            required
            placeholder="e.g. Aarav Sharma"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <AuthInput
              id="tutor-register-email"
              label="Email address"
              required
              placeholder="name@example.com"
              type="email"
              name="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
            />

            <AuthInput
              id="tutor-register-phone"
              label="Phone number"
              required
              placeholder="+91 98765 43210"
              type="tel"
              inputMode="tel"
              name="phone"
              autoComplete="tel"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
        </fieldset>

        {/* Group 2: Account Security */}
        <fieldset className="space-y-4">
          <legend className="mb-1 w-full border-b border-[#E6E2DA] pb-2 text-xs font-semibold tracking-wide text-[#65717C]">
            Account Security
          </legend>

          <AuthInput
            id="tutor-register-password"
            label="Password"
            required
            type={showPassword ? "text" : "password"}
            name="password"
            autoComplete="new-password"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={handleChange}
            helperText="Use a strong password with at least 6 characters."
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="flex h-9 w-9 items-center justify-center rounded-md text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#192B3A] cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff size={16} aria-hidden="true" />
                ) : (
                  <Eye size={16} aria-hidden="true" />
                )}
              </button>
            }
          />
        </fieldset>

        {/* Terms & Privacy Consent */}
        <div className="flex items-start gap-2.5 pt-0.5">
          <input
            type="checkbox"
            required
            id="tutor-register-terms"
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#E6E2DA] accent-[#192B3A]"
          />
          <label
            htmlFor="tutor-register-terms"
            className="text-xs leading-relaxed text-[#65717C] sm:text-[13px]"
          >
            I agree to the FastTutors{" "}
            <Link
              to="/terms-and-conditions"
              className="font-medium text-[#192B3A] underline underline-offset-4 hover:text-[#B9684D]"
            >
              Terms
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy-policy"
              className="font-medium text-[#192B3A] underline underline-offset-4 hover:text-[#B9684D]"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#192B3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#101D28] disabled:cursor-not-allowed disabled:opacity-65 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              <span>Sending Verification Code...</span>
            </>
          ) : (
            <span>Create Tutor Account</span>
          )}
        </button>
      </form>

      <p className="mt-6 text-center text-xs sm:text-sm text-[#65717C]">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-semibold text-[#192B3A] underline-offset-4 hover:text-[#B9684D] hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
