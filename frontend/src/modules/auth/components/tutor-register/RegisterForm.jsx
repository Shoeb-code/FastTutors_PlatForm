// src/modules/auth/components/RegisterForm.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext";
import AuthInput from "./AuthInput";
import AuthAlert from "./AuthAlert";

const RegisterForm = ({ setStep, setEmail }) => {
  const { registerUser, loading } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", password: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErrorMessage("");
      if (!formData.name || !formData.email || !formData.phone || !formData.password) return setErrorMessage("All fields are required");
      if (formData.password.length < 6) return setErrorMessage("Password must be at least 6 characters");
      await registerUser({ ...formData, role: "tutor" });
      setEmail(formData.email);
      setStep("verify-otp");
    } catch (error) {
      setErrorMessage(error.message || "Something went wrong");
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md mx-auto px-1">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900 mb-1.5">Create Tutor Account</h2>
        <p className="text-sm font-normal text-slate-600">Start your teaching journey today</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && 
        <AuthAlert
         type="error"
          message={errorMessage} />}
        
        <AuthInput
         icon={<User size={18} className="text-blue-500" />} 
         placeholder="Full Name" 
         name="name" 
         value={formData.name} 
         onChange={handleChange} />

        <AuthInput
         icon={<Mail size={18} className="text-red-600" />} 
         placeholder="Email Address"
         type="email"
         name="email"
         value={formData.email}
         onChange={handleChange} />

        <AuthInput 
        icon={<Phone size={18} className="text-green-700" />} 
        placeholder="Phone Number" 
        name="phone" 
        value={formData.phone} 
        onChange={handleChange} />

        <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-black transition-all">

          <Lock size={18} 
          className="mr-3 text-violet-600 shrink-0" />

          <input 
          type={showPassword ? "text" : "password"} 
          name="password" 
          value={formData.password} 
          onChange={handleChange} 
          placeholder="Password" 
          className="w-full bg-transparent text-sm text-black outline-none" />

          <button 
          type="button" 
          onClick={() => setShowPassword(!showPassword)} className="text-slate-400 hover:text-black shrink-0 ml-2">
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <input 
          type="checkbox" 
          required id="terms" 
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-black" />
          <label 
          htmlFor="terms" 
          className="text-[14px] sm:text-[16px] leading-6 text-slate-600">
            I agree to 
            <a href="/terms-and-conditions" 
            className="font-semibold text-black underline underline-offset-4">   Terms </a> and 
            <a href="/privacy-policy" 
            className="font-semibold text-black underline underline-offset-4"> Privacy</a>
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group flex h-11 sm:h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 text-base font-semibold text-white transition-all hover:bg-slate-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70 shadow-sm"
        >
          {loading ? "Sending OTP..." : (
            <>
              Continue with OTP
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </form>

      <p className="mt-5 text-center text-sm font-normal text-slate-500">
        Already have an account?{" "}
        <button
          onClick={() => navigate("/login")}
          className="font-medium text-blue-600 transition hover:underline underline-offset-4 ml-0.5"
        >
          Login
        </button>
      </p>
    </motion.div>
  );
};

export default RegisterForm;