import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap, ShieldCheck, Lock } from "lucide-react";
import toast from "react-hot-toast";
import { sendParentLoginOtp } from "../../services/parentApi.js";

export default function ParentLoginForm({ setStep, setEmail }) {
  const [email, setEmailInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Please enter email");
    try {
      setLoading(true);
      await sendParentLoginOtp(email);
      setEmail(email);
      setStep("verify-otp");
    } catch (error) {
      toast.error(error.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="w-full max-w-[600px]  p-0" // Removed padding to let children fill space
    >
      {/* HEADER */}
      <div className="text-center mb-8 px-4">
        <h1 className="text-3xl font-black text-indigo-900 tracking-tight">Parent Access</h1>
        <p className="text-slate-600 mt-2">Sign in to your private dashboard.</p>
      </div>

      {/* FEATURE ROW */}
      <div className="grid grid-cols-3 gap-3 mb-8 px-3">
        {[
          { icon: <Zap size={20} className="text-amber-700" />, label: "Fast" },
          { icon: <Lock size={20} className="text-pink-600" />, label: "Secure" },
          { icon: <ShieldCheck size={20} className="text-indigo-700" />, label: "Verified" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col transition-transform duration-300 ease-in-out hover:-translate-y-2 items-center justify-center gap-2 py-3 bg-slate-100 rounded-2xl border border-slate-200">
            <div className="text-slate-600 ">{item.icon}</div>
            <span className="text-[12px] font-bold text-slate-600 uppercase tracking-widest">{item.label}</span>
          </div>
        ))}
      </div>

      {/* FORM: Input width is now explicitly stretched to match the card edges */}
      <form onSubmit={handleSubmit} className="space-y-4  sm:px-5">
        
        <input
          type="email"
          placeholder="your.email@example.com"
          value={email}
          onChange={(e) => setEmailInput(e.target.value)}
          className="h-14 w-full px-2 rounded-2xl border border-slate-200 bg-white shadow-sm outline-none  focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 transition-all text-black text-base font-medium placeholder:text-slate-400"
        />

        <button 
          disabled={loading}
          className="h-16 w-full bg-slate-950 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-[0.99] shadow-lg shadow-slate-900/10 text-lg"
        >
          {loading ? "Verifying..." : <>Continue <ArrowRight size={20} /></>}
        </button>
      </form>
      
      <p className="text-center text-[12px] sm:text-[14px] text-slate-500 mt-8 px-4 leading-relaxed">
        By continuing, you agree to our Terms of Service <br /> and Privacy Policy.
      </p>
    </motion.div>
  );
}