// src/modules/auth/components/login/LoginForm.jsx

import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, GraduationCap, ArrowRight, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

export default function LoginForm({ setStep }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser, loading } = useAuth();

  /* ---------------- STATE MANAGEMENT ---------------- */
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  /* ---------------- CHANGE INTERACTION HANDLER ---------------- */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  /* ---------------- ASYNC FORM SUBMISSION ---------------- */
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser(formData);
      if (response?.success) {
        toast.success("Login successful");

        const redirectTo = location.state?.redirectTo;
        const tuitionId = location.state?.tuitionId;

        if (redirectTo) {
          navigate(redirectTo, { state: { tuitionId }, replace: true });
          return;
        }

        navigate("/tutor/dashboard", { replace: true });
      } else {
        toast.error(response?.message || "Login failed");
      }
    } catch (error) {
      toast.error(error?.message || "Login failed");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-md mx-auto px-1"
    >
      {/* MOBILE HEADER IDENTITY PROJECTION */}
      <div className="mb-5 flex items-center justify-center gap-2.5 lg:hidden">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-black text-white shadow-xs">
          <GraduationCap size={18} />
        </div>
        <div className="text-left">
          <h1 className="text-lg font-bold text-slate-900 leading-none tracking-tight">FastTutors</h1>
          <p className="text-[10px] text-slate-500 font-medium tracking-wider mt-0.5 uppercase">Learn Faster</p>
        </div>
      </div>

      {/* BRAND & SECURITY META HEADER */}
      <div className="mb-6 text-center sm:text-left">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 tracking-wide uppercase">
          <ShieldCheck size={14} className="text-emerald-500" />
          Secure Access
        </div>

        <h2 className="hidden sm:block text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 mb-1.5">
          Welcome Back
        </h2>

        <p className="text-sm font-normal leading-relaxed text-slate-600 max-w-sm mx-auto sm:mx-0">
          Sign in to continue learning and manage your academic progress seamlessly.
        </p>
      </div>

      {/* ACTION TRANSACTION FORM INPUT CONTAINER */}
      <div>
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* EMAIL CONTROLLER CARD */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3.5 h-11 sm:h-12 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
              <Mail size={18} className="text-slate-400 shrink-0 mr-2.5" />
              <input
                type="email"
                name="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent text-base font-normal outline-none text-slate-900 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* PASSWORD CONTROLLER CARD */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3.5 h-11 sm:h-12 transition-all focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/10">
              <Lock size={18} className="text-slate-400 shrink-0 mr-2.5" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-transparent text-base font-normal outline-none text-slate-900 placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 hover:text-slate-600 transition active:scale-95 ml-1 shrink-0"
              >
                {showPassword ? <EyeOff size={18}  /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* SECONDARY ATTRIBUTE INTERACTIONS */}
          <div className="flex items-center justify-between pt-0.5">
            <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 select-none">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-300 focus:ring-black accent-black cursor-pointer"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => setStep("forgot-password")}
              className="text-sm font-medium text-blue-600 hover:underline underline-offset-4 active:scale-95 transition-all cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          {/* SUBMIT ENGINE CTA BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="group flex h-11 sm:h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-base font-semibold text-white transition-all hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 shadow-sm"
          >
            {loading ? "Signing In..." : "Sign In"}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </form>
      </div>

      {/* CORE FOOTER NAVIGATION COMPLEMENT */}
      <p className="mt-5 text-center text-sm font-normal text-slate-500">
        Don&apos;t have an account?{" "}
        <button
          onClick={() => navigate("/tutor-register")}
          className="font-medium text-blue-600 transition hover:underline underline-offset-4 ml-0.5"
        >
          Create account
        </button>
      </p>
    </motion.div>
  );
}