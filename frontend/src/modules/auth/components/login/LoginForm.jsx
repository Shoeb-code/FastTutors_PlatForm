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
          <h1 className="text-lg font-black text-slate-900 leading-none tracking-tight">FastTutors</h1>
          <p className="text-[10px] text-slate-400 font-medium tracking-wide mt-0.5 uppercase">Learn Faster</p>
        </div>
      </div>

      {/* BRAND & SECURITY META HEADER */}
      <div className="mb-6 text-center sm:text-left">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-600 tracking-wide uppercase">
          <ShieldCheck size={14} className="text-emerald-500" />
          Secure Access
        </div>

        <h2 className="hidden sm:block text-2xl sm:text-3xl font-black tracking-tight text-slate-900 mb-1.5">
          Welcome Back
        </h2>

        <p className="text-xs sm:text-sm leading-relaxed text-slate-500 max-w-sm mx-auto sm:mx-0">
          Sign in to continue learning and manage your academic progress seamlessly.
        </p>
      </div>

      {/* ACTION TRANSACTION FORM INPUT CONTAINER */}
      <div>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          
          {/* EMAIL CONTROLLER CARD */}
          <div className="space-y-1">
            <label className="block text-[12px] sm:text-[16px] font-bold text-blue-700 tracking-wide uppercase">
              Email Address
            </label>
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3 h-11 sm:h-13 transition-all focus-within:border-blue-400 focus-within:shadow-xs">
              <Mail size={18} className="text-blue-500 shrink-0 mr-2.5" />
              <input
                type="email"
                name="email"
                required
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent text-[14px] sm:text-[16px] outline-none text-black placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* PASSWORD CONTROLLER CARD */}
          <div className="space-y-1">
            <label className="block text-[12px] sm:text-[16px] font-bold text-green-700 tracking-wide uppercase">
              Password
            </label>
            <div className="relative flex items-center rounded-xl border border-slate-200 bg-white px-3 h-11 sm:h-13 transition-all focus-within:border-green-500 focus-within:shadow-xs">
              <Lock size={18} className="text-green-600 shrink-0 mr-2.5" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-transparent text-[14px] sm:text-[16px] outline-none text-black placeholder:text-slate-400"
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
            <label className="flex cursor-pointer items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 select-none">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-300  focus:ring-black accent-black cursor-pointer"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => setStep("forgot-password")}
              className="text-xs sm:text-sm font-bold text-blue-500 hover:underline underline-offset-4 active:scale-95 transition-all cursor-pointer"
            >
              Forgot Password?
            </button>
          </div>

          {/* SUBMIT ENGINE CTA BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="group flex h-11 sm:h-13 w-full items-center justify-center gap-2 rounded-xl bg-black text-sm sm:text-base font-semibold text-white transition-all hover:bg-slate-900 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 shadow-xs"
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
      <p className="mt-5 text-center text-xs sm:text-sm text-slate-500 font-medium">
        Don&apos;t have an account?{" "}
        <button
          onClick={() => navigate("/tutor-register")}
          className="font-bold text-violet-600 transition hover:underline underline-offset-4 ml-0.5"
        >
          Create account
        </button>
      </p>
    </motion.div>
  );
}