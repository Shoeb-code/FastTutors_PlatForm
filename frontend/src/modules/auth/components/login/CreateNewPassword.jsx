// src/modules/auth/components/login/CreateNewPassword.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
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

  /* ---------------- FORM CHANGE INTERACTION ---------------- */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ---------------- ASYNC UPDATE RUNNER ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setErrorMessage("");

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
      setStep("login");
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Something went wrong";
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
      className="w-full max-w-md mx-auto px-1"
    >
      {/* BRAND & ACTION HEADER */}
      <div className="mb-6 sm:mb-8 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="mx-auto mb-4 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-indigo-600 text-white shadow-md shadow-emerald-500/10"
        >
          <ShieldCheck size={26} />
        </motion.div>

        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
          Create New Password
        </h2>

        <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-xs mx-auto">
          Ensure your account stays secure by choosing a strong credential.
        </p>
      </div>

      {/* CORE DATA INTERACTION FORM */}
      <form onSubmit={handleSubmit} className="space-y-3.5 text-slate-900">
        
        {/* COMPONENT ALIGNED ERROR SYSTEM */}
        {errorMessage && (
          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>
            <AuthAlert type="error" message={errorMessage} />
          </motion.div>
        )}

        {/* NEW PASSWORD CONTROLLER */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
            New Password
          </label>
          <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3 h-11 sm:h-13 transition-all focus-within:border-black focus-within:shadow-xs">
            <Lock size={18} className="text-slate-400 shrink-0 mr-2.5" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter new password"
              className="w-full bg-transparent text-xs sm:text-sm outline-none text-black placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="text-slate-400 hover:text-slate-600 transition active:scale-95 ml-1 shrink-0"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* CONFIRM PASSWORD CONTROLLER */}
        <div className="space-y-1">
          <label className="block text-xs font-bold text-slate-700 tracking-wide uppercase">
            Confirm Password
          </label>
          <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3 h-11 sm:h-13 transition-all focus-within:border-black focus-within:shadow-xs">
            <Lock size={18} className="text-slate-400 shrink-0 mr-2.5" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              className="w-full bg-transparent text-xs sm:text-sm outline-none text-black placeholder:text-slate-400"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="text-slate-400 hover:text-slate-600 transition active:scale-95 ml-1 shrink-0"
            >
              {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* SUBMIT TRANSACTION ACTION ENGINE */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          disabled={loading}
          type="submit"
          className="flex h-11 sm:h-13 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm sm:text-base font-semibold text-white transition hover:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-70 shadow-xs"
        >
          {loading ? (
            "Updating credentials..."
          ) : (
            <>
              Update Password
              <ArrowRight size={18} />
            </>
          )}
        </motion.button>
      </form>
    </motion.div>
  );
};

export default CreateNewPassword;