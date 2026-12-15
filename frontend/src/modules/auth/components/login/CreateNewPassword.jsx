// src/modules/auth/components/login/CreateNewPassword.jsx

import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Loader2, Lock } from "lucide-react";
import toast from "react-hot-toast";

import { resetPasswordApi } from "../../api/authApi";
import AuthAlert from "../tutor-register/AuthAlert";

const CreateNewPassword = ({ email, setStep }) => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (errorMessage) setErrorMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!formData.password || !formData.confirmPassword) {
      setErrorMessage("Please enter and confirm your new password.");
      return;
    }

    if (formData.password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      setErrorMessage("");

      const response = await resetPasswordApi({
        email,
        password: formData.password,
      });

      toast.success(response.message || "Password updated successfully");
      setStep("login");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Unable to update password. Please try again.";
      setErrorMessage(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <header className="mb-8 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
          SET NEW PASSWORD
        </p>

        <h1 className="mt-2.5 text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-[#192B3A] sm:text-[36px]">
          Create new password.
        </h1>

        <p className="mx-auto mt-2.5 max-w-[380px] text-[15px] leading-[1.6] text-[#65717C]">
          Choose a strong password for your tutor account.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {errorMessage && <AuthAlert type="error" message={errorMessage} />}

        <div>
          <label
            htmlFor="tutor-new-password"
            className="mb-1.5 block text-[13.5px] font-medium text-[#192B3A]"
          >
            New password
          </label>
          <div className="group relative flex h-[54px] items-center rounded-[11px] border border-[#E6E2DA] bg-white pl-3.5 pr-1.5 transition-all focus-within:border-[#192B3A] focus-within:ring-[3px] focus-within:ring-[#192B3A]/8">
            <Lock
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mr-2.5 shrink-0 text-[#65717C] transition-colors group-focus-within:text-[#192B3A]"
            />
            <input
              id="tutor-new-password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="new-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter new password"
              className="h-full w-full bg-transparent text-[15px] text-[#192B3A] outline-none placeholder:text-[#65717C]/70"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide new password" : "Show new password"}
              aria-pressed={showPassword}
              className="ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#192B3A] cursor-pointer"
            >
              {showPassword ? (
                <EyeOff size={17} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Eye size={17} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="tutor-confirm-password"
            className="mb-1.5 block text-[13.5px] font-medium text-[#192B3A]"
          >
            Confirm password
          </label>
          <div className="group relative flex h-[54px] items-center rounded-[11px] border border-[#E6E2DA] bg-white pl-3.5 pr-1.5 transition-all focus-within:border-[#192B3A] focus-within:ring-[3px] focus-within:ring-[#192B3A]/8">
            <Lock
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="mr-2.5 shrink-0 text-[#65717C] transition-colors group-focus-within:text-[#192B3A]"
            />
            <input
              id="tutor-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              autoComplete="new-password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="h-full w-full bg-transparent text-[15px] text-[#192B3A] outline-none placeholder:text-[#65717C]/70"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              aria-pressed={showConfirmPassword}
              className="ml-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#192B3A] cursor-pointer"
            >
              {showConfirmPassword ? (
                <EyeOff size={17} strokeWidth={1.8} aria-hidden="true" />
              ) : (
                <Eye size={17} strokeWidth={1.8} aria-hidden="true" />
              )}
            </button>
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
              <span>Updating password...</span>
            </>
          ) : (
            <>
              <span>Update Password</span>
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
    </div>
  );
};

export default CreateNewPassword;
