// src/modules/auth/components/login/LoginForm.jsx

import { useState } from "react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm({setStep,}) {
  const navigate = useNavigate();
  const { loginUser, loading } = useAuth();
  const [showPassword, setShowPassword] =useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name,value,type,checked,} = e.target;
    setFormData((prev) => ({...prev,[name]:type === "checkbox"? checked : value,}));
  };

  const handleSubmit = async (e) => {
     e.preventDefault();
    const response = await loginUser(formData);
    console.log(response);

    if (response?.success) {

       navigate("/tutor/dashboard")
    } else {
      console.log("R -->",response?.message);
    }
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
      }}
      className="w-full max-w-md"
    >
      {/* Mobile Logo */}
      <div className="flex lg:hidden justify-center items-center gap-3 mb-10">
        <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
          <GraduationCap
            className="text-white"
            size={24}
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            FastTutors
          </h1>

          <p className="text-xs text-slate-500">
            Learn Faster
          </p>
        </div>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700 mb-5">
          <ShieldCheck size={16} />
          Secure Login
        </div>

        <h2 className="text-[38px] font-bold tracking-tight text-slate-900 leading-tight">
          Welcome back
        </h2>

        <p className="text-slate-500 mt-2 text-[15px] leading-relaxed">
          Sign in to continue learning,
          connect with tutors and manage
          your academic progress.
        </p>
      </div>

      {/* Card */}
      <div className="rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="group relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-600"
              />

              <input
                type="email"
                name="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleChange}
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700">
                Password
              </label>

              
            </div>

            <div className="group relative">
              <Lock
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition group-focus-within:text-blue-600"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-12 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>
          </div>

          {/* Remember */}
          <div className="flex items-center justify-between">

          <button
                type="button"
                onClick={() =>
                  setStep(
                    "forgot-password"
                  )
                }
                className="text-sm font-semibold hover:cursor-pointer text-blue-400 transition hover:text-blue-700"
              >
                Forgot Password?
              </button>
            <label className="flex cursor-pointer items-center gap-3 text-sm text-slate-600">
              <input
                type="checkbox"
                name="remember"
                checked={
                  formData.remember
                }
                onChange={handleChange}
                className="h-4 w-4 rounded border-slate-300 accent-blue-600"
              />

              Remember me
            </label>
          </div>


          

          {/* Button */}
          <button
            type="submit"
            className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 font-semibold text-white transition-all hover:-translate-y-[1px] hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200"
          >
            Sign In

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </form>
      </div>
     
      
      {/* Footer */}
      <p className="mt-8 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <button className="font-semibold text-blue-600 transition hover:text-blue-700">
          Create account
        </button>
      </p>
    </motion.div>
  );
}