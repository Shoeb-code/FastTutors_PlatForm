import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, ShieldCheck, ArrowRight, ArrowLeft, 
  RefreshCcw, Sparkles, Lock, Mail, CheckCircle2 
} from "lucide-react";
import toast from "react-hot-toast";
import { sendParentLoginOtp, verifyParentLoginOtp } from "../../modules/parent/services/parentApi.js";
import { useAuth } from "../../context/AuthContext.jsx";
import { syncCartWithBackend } from "../utils/cartManager.js";

export default function ParentLoginModal({ isOpen, onClose, onSuccess, tutorName = "this tutor" }) {
  const { loginParent } = useAuth();

  const [step, setStep] = useState("email"); // "email" | "otp"
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  if (!isOpen) return null;

  // Handle Email Submit
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      return toast.error("Please enter a valid email address");
    }
    try {
      setLoading(true);
      await sendParentLoginOtp(email);
      toast.success("Verification code sent to your email!");
      setStep("otp");
    } catch (error) {
      toast.error(error.message || "Failed to send verification code");
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP Verification
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return toast.error("Please enter the complete 6-digit code");

    try {
      setLoading(true);
      const response = await verifyParentLoginOtp(email, fullOtp);
      loginParent(response.parent);
      const parentId = response.parent?._id || response.parent?.id;
      try {
        await syncCartWithBackend(parentId);
      } catch (e) {
        console.warn("Cart sync after login skipped:", e);
      }
      toast.success("Welcome back! Signed in successfully.");
      if (onSuccess) {
        onSuccess(response.parent);
      }
      onClose();
    } catch (error) {
      toast.error(error.message || "Invalid or expired code");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const data = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6).split("");
    if (data.length > 0) {
      const newOtp = [...otp];
      data.forEach((char, i) => {
        newOtp[i] = char;
      });
      setOtp(newOtp);
      const nextIndex = Math.min(data.length, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleResendOtp = async () => {
    try {
      setResendLoading(true);
      await sendParentLoginOtp(email);
      toast.success("New code sent to your email!");
      setOtp(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } catch (error) {
      toast.error(error.message || "Failed to resend code");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-2xl shadow-slate-900/10"
      >
        {/* Top Decorative Subtle Glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-100/70 via-indigo-100/50 to-purple-100/40 blur-2xl" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {/* STEP 1: EMAIL ENTRY */}
        {step === "email" && (
          <div className="relative">
            <div className="text-center mb-6">
              <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-100/80 text-indigo-600 shadow-2xs">
                <Sparkles size={22} />
              </div>
              
              <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 border border-slate-200/80 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 tracking-wide mb-2">
                Parent & Student Portal
              </div>

              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                Welcome to FastTutors
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                Sign in with your email to contact tutors and save your shortlisted educators.
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  Your Email Address
                </label>
                <div className="relative">
                  <Mail size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-10 pr-4 text-sm font-semibold text-slate-900 placeholder:text-slate-400 placeholder:font-normal outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-600/10 shadow-2xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !email.trim()}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 text-sm font-bold text-white shadow-xs hover:bg-indigo-600 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Sending Code...</span>
                  </div>
                ) : (
                  <>
                    <span>Continue with One-Time Code</span>
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-3 text-center text-[11px] font-medium text-slate-400 border-t border-slate-100 pt-4">
              <span className="flex items-center gap-1.5">
                <Lock size={12} className="text-slate-400" /> Passwordless Sign In
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={13} className="text-indigo-600" /> Instant Access
              </span>
            </div>
          </div>
        )}

        {/* STEP 2: OTP VERIFICATION */}
        {step === "otp" && (
          <div className="relative">
            <div className="text-center mb-6">
              <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-100/80 text-indigo-600 shadow-2xs">
                <ShieldCheck size={24} />
              </div>

              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                Check Your Email
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                We sent a 6-digit verification code to
              </p>
              <div className="inline-block mt-1 px-3 py-1 rounded-lg bg-slate-100 text-xs font-bold text-slate-800 truncate max-w-xs">
                {email}
              </div>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-5">
              {/* 6-digit code inputs */}
              <div className="flex justify-center gap-2 sm:gap-2.5" onPaste={handlePaste}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="h-12 w-10 sm:h-13 sm:w-12 rounded-xl border border-slate-200 bg-slate-50/50 text-center text-lg sm:text-xl font-black text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-4 focus:ring-indigo-600/10 shadow-2xs"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading || otp.join("").length < 6}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span>Verifying...</span>
                  </div>
                ) : (
                  <span>Verify & Sign In</span>
                )}
              </button>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => setStep("email")}
                  className="flex items-center gap-1 font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <ArrowLeft size={13} />
                  <span>Change Email</span>
                </button>

                <button
                  type="button"
                  disabled={resendLoading}
                  onClick={handleResendOtp}
                  className="flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <RefreshCcw size={13} className={resendLoading ? "animate-spin" : ""} />
                  <span>{resendLoading ? "Sending..." : "Resend Code"}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
}
