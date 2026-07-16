// src/modules/auth/components/login/CreateNewPassword.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

import { resetPasswordApi } from "../../api/authApi";

const CreateNewPassword = ({ email, setStep }) => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  /* ---------------- CHANGE ---------------- */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrorMessage("");

      // validation
      if (!formData.password || !formData.confirmPassword) {
        return setErrorMessage("All fields are required");
      }

      if (formData.password.length < 6) {
        return setErrorMessage("Password must be at least 6 characters");
      }

      if (formData.password !== formData.confirmPassword) {
        return setErrorMessage("Passwords do not match");
      }

      const response = await resetPasswordApi({
        email,
        password: formData.password,
      });

      toast.success(response.message || "Password updated successfully");
      
      // back to login
      setStep("login");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      setErrorMessage(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md px-4 sm:px-0 mx-auto"
    >
      {/* HEADER */}
      <div className="mb-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto mb-4 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl sm:rounded-3xl bg-slate-900 text-white shadow-md"
        >
          <ShieldCheck className="w-7 h-7 sm:w-[34px] sm:h-[34px]" />
        </motion.div>

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">
          Create New Password
        </h2>

        <p className="mt-1.5 text-sm sm:text-base text-slate-500">
          Set a strong password for your account
        </p>
      </div>

      {/* CARD */}
      <div className="rounded-2xl sm:rounded-[32px] border border-slate-100 sm:border-slate-200 bg-white p-5 sm:p-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 text-slate-900">
          
          {/* ERROR */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-600"
            >
              {errorMessage}
            </motion.div>
          )}

          {/* PASSWORD */}
          <div>
            <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-slate-700">
              New Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter new password"
                className="h-12 sm:h-14 w-full rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/50 pl-11 pr-11 text-sm sm:text-base outline-none transition-all placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-100"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition active:scale-95"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-slate-700">
              Confirm Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="h-12 sm:h-14 w-full rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/50 pl-11 pr-11 text-sm sm:text-base outline-none transition-all placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-100"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition active:scale-95"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="flex h-12 sm:h-14 w-full items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-slate-950 text-sm sm:text-base font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-70 shadow-sm"
          >
            {loading ? (
              "Updating..."
            ) : (
              <>
                Update Password
                <ArrowRight size={16} />
              </>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default CreateNewPassword;