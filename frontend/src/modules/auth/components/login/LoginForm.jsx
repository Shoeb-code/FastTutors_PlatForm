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

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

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

      className=""
    >
      {/* Mobile Logo */}
      <div className="mb-4 flex items-center justify-center gap-3 lg:hidden">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-md shadow-blue-100">
          <GraduationCap className="text-white" size={20} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900 leading-none">FastTutors</h1>
          <p className="text-[11px] text-slate-500 mt-0.5">Learn Faster</p>
        </div>
      </div>
         

      {/* Header */}
      <div className="mb-4 text-center sm:text-left">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-100 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-700">
          <ShieldCheck size={14} />
          Secure Login
        </div>

        

        <p className="mt-1 text-[15px] sm:text-[15px] leading-6 text-slate-500">
          Sign in to continue learning and manage your academic progress.
        </p>
      </div>

      {/* Card Wrapper */}
      <div >
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
          
          {/* EMAIL */}
          <div>
            <label className="mb-1 block text-xs sm:text-sm font-semibold text-slate-700">
              Email Address
            </label>
            <div className="group relative">
              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-600"
              />
              <input
                type="email"
                name="email"
                required
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                className="h-12 sm:h-14 w-full rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/50 pl-11 pr-4 text-sm sm:text-base text-slate-900 outline-none transition-all text-base placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label className="mb-1.5 block text-xs sm:text-sm font-semibold text-slate-700">
              Password
            </label>
            <div className="group relative">
              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-600"
              />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="h-10 sm:h-14 w-full rounded-xl sm:rounded-2xl border border-slate-200 bg-slate-50/50 pl-11 pr-11 text-sm sm:text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700 active:scale-95"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* FORGOT + REMEMBER */}
          <div className="flex items-center justify-between pt-0.5">
            <label className="flex cursor-pointer items-center gap-2 text-xs sm:text-sm text-slate-600 select-none">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 accent-blue-600"
              />
              Remember me
            </label>

            <button
              type="button"
              onClick={() => setStep("forgot-password")}
              className="text-xs sm:text-sm font-semibold text-blue-600 hover:text-blue-700 active:scale-95 transition-all"
            >
              Forgot Password?
            </button>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="group flex h-10 sm:h-14 w-full items-center justify-center gap-2 rounded-xl sm:rounded-2xl bg-blue-600 text-sm sm:text-base font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Signing In..." : "Sign In"}
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </form>
      </div>

      {/* FOOTER */}
      <p className="mt-4 text-center text-xs sm:text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <button
          onClick={() => navigate("/tutor-register")}
          className="font-semibold text-blue-600 transition hover:text-blue-700 underline-offset-4 hover:underline"
        >
          Create account
        </button>
      </p>
    </motion.div>
  );
}