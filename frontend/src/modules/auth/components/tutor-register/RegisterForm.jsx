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
    // UPDATED: Used w-[95%] and px-4 for mobile to maximize width
    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="w-[95%] sm:w-full max-w-lg  px-1 sm:px-6">
      <div className="mb-6">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Create Tutor Account</h2>
        <p className="mt-1.5 text-sm sm:text-base text-slate-600">Start your teaching journey today</p>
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

        <div className="flex items-center rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm focus-within:border-black transition-all">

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

        <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-black py-4 text-base font-semibold text-white hover:bg-slate-900 disabled:opacity-70 transition-all">
          {loading ? "Sending OTP..." : <>Continue with OTP <ArrowRight size={18} /></>}
        </button>
      </form>

      <p className="mt-6 text-center  text-slate-500">
        Already have an account? 
        <span onClick={() => navigate("/login")} 
        className="cursor-pointer text-[15px] sm:text-[17px]  font-semibold text-blue-500 hover:underline"> Login</span>
      </p>
    </motion.div>
  );
};

export default RegisterForm;