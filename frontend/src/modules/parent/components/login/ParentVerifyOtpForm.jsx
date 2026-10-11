import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowLeft, RefreshCcw } from "lucide-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { verifyParentLoginOtp, sendParentLoginOtp } from "../../services/parentApi.js";
import { useAuth } from "../../../../context/AuthContext.jsx";

export default function ParentVerifyOtpForm({ email, setStep }) {
  const navigate = useNavigate();
  const { loginParent } = useAuth();
  
  // Use array state for 6 digits
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);
  
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const handleVerify = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return toast.error("Please enter the complete OTP");

    try {
      setLoading(true);
      const response = await verifyParentLoginOtp(email, fullOtp);
      loginParent(response.parent);
      toast.success(response.message || "Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  // Logic: Auto-focus and navigation
  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1); // Take only the last character
    setOtp(newOtp);

    // Auto-forward
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Auto-backward on backspace
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const data = e.clipboardData.getData("text").slice(0, 6).split("");
    if (data.length === 6) {
      setOtp(data);
      inputRefs.current[5].focus();
    }
  };

  const handleResendOtp = async () => {
    try {
      setResendLoading(true);
      const response = await sendParentLoginOtp(email);
      toast.success(response.message || "OTP resent");
      setOtp(["", "", "", "", "", ""]); // Clear inputs on resend
    } catch (error) {
      toast.error(error.message || "Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-[420px]   p-2">
      
      <div className="bg-gray-100 rounded-[2rem] border border-slate-100 shadow-xl overflow-hidden">
        {/* HEADER: Soft & clean */}
        <div className="p-8 pb-4 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-5">
            <ShieldCheck size={28} />
          </div>
          <h1 className="text-2xl font-bold tracking-[-0.02em] text-slate-900">Verify Identity</h1>
          <p className="text-slate-600 text-sm font-normal mt-2">We sent a 6-digit code to</p>
          <p className="text-blue-600 font-semibold mt-1 text-sm">{email}</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleVerify} className="px-4 pb-8 pt-4">
          
          {/* OTP INPUT GRID */}
          <div className="flex justify-center gap-1.5 sm:gap-2.5 mb-8" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-full max-w-[45px] h-12 sm:h-14 text-center text-xl font-bold text-slate-900 bg-white rounded-xl border border-slate-200 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all"
              />
            ))}
          </div>

          <button 
            disabled={loading || otp.join("").length < 6}
            className="h-12 w-full bg-slate-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all disabled:opacity-50 mb-6 text-base"
          >
            {loading ? "Verifying..." : "Verify & Login"}
          </button>

          {/* ACTIONS */}
          <div className="flex flex-col gap-3 text-center">
            <button
              type="button"
              disabled={resendLoading}
              onClick={handleResendOtp}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors flex items-center justify-center gap-2"
            >
              <RefreshCcw size={16} className={resendLoading ? "animate-spin" : ""} />
              {resendLoading ? "Sending..." : "Resend Code"}
            </button>
            
            <button
              type="button"
              onClick={() => setStep("login")}
              className="text-sm font-normal text-slate-600 hover:text-slate-800 transition-colors flex items-center justify-center gap-1"
            >
              <ArrowLeft size={15} className="text-slate-500" />
              Back to email entry
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}