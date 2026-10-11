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
        <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-slate-900">Parent Access</h1>
        <p className="text-sm font-normal text-slate-600 mt-2">Sign in to your private dashboard.</p>
      </div>

      {/* FEATURE ROW */}
      <div className="grid grid-cols-3 gap-3 mb-8 px-3">
        {[
          { icon: <Zap size={18} className="text-amber-600" />, label: "Fast" },
          { icon: <Lock size={18} className="text-indigo-600" />, label: "Secure" },
          { icon: <ShieldCheck size={18} className="text-emerald-600" />, label: "Verified" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col transition-transform duration-300 ease-in-out hover:-translate-y-1 items-center justify-center gap-1.5 py-3 bg-slate-50 rounded-2xl border border-slate-200/80">
            <div>{item.icon}</div>
            <span className="text-xs font-medium text-slate-600 uppercase tracking-wider">{item.label}</span>
          </div>
        ))}
      </div>

      {/* FORM: Input width is now explicitly stretched to match the card edges */}
      <form onSubmit={handleSubmit} className="space-y-4 sm:px-5">
        
        <input
          type="email"
          placeholder="your.email@example.com"
          value={email}
          onChange={(e) => setEmailInput(e.target.value)}
          className="h-12 w-full px-4 rounded-xl border border-slate-200 bg-white shadow-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10 transition-all text-slate-900 text-base font-normal placeholder:text-slate-400"
        />

        <button 
          disabled={loading}
          className="h-12 w-full bg-slate-900 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-[0.99] shadow-sm text-base"
        >
          {loading ? "Verifying..." : <>Continue <ArrowRight size={18} /></>}
        </button>
      </form>
      
      <p className="text-center text-xs font-normal text-slate-500 mt-8 px-4 leading-relaxed">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </motion.div>
  );
}