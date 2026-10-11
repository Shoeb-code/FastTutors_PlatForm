import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, ShieldCheck, ArrowRight, ArrowLeft, 
  RefreshCcw, Sparkles, Lock, Zap, CheckCircle2 
} from "lucide-react";
import toast from "react-hot-toast";
import { sendParentLoginOtp, verifyParentLoginOtp } from "../../modules/parent/services/parentApi.js";
import { useAuth } from "../../context/AuthContext.jsx";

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
      toast.success("OTP sent to your email!");
      setStep("otp");
    } catch (error) {
      toast.error(error.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP Verification
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const fullOtp = otp.join("");
    if (fullOtp.length < 6) return toast.error("Please enter the complete 6-digit OTP");

    try {
      setLoading(true);
      const response = await verifyParentLoginOtp(email, fullOtp);
      loginParent(response.parent);
      toast.success("Signed in successfully!");
      if (onSuccess) {
        onSuccess(response.parent);
      }
      onClose();
    } catch (error) {
      toast.error(error.message || "Invalid OTP code");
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
    const data = e.clipboardData.getData("text").slice(0, 6).split("");
    if (data.length === 6) {
      setOtp(data);
      inputRefs.current[5]?.focus();
    }
  };

  const handleResendOtp = async () => {
    try {
      setResendLoading(true);
      await sendParentLoginOtp(email);
      toast.success("New OTP code sent to your email!");
      setOtp(["", "", "", "", "", ""]);
    } catch (error) {
      toast.error(error.message || "Failed to resend OTP");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 15 }}
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-2xl"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors"
        >
          <X size={18} />
        </button>

        {/* STEP 1: EMAIL ENTRY */}
        {step === "email" && (
          <div>
            <div className="text-center mb-6">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-inner">
                <Sparkles size={26} />
              </div>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-slate-900">
                Parent Sign In
              </h3>
              <p className="mt-1.5 text-sm font-normal text-slate-500 leading-relaxed">
                Sign in or register with your email to add <strong className="text-slate-800 font-semibold">{tutorName}</strong> to your shortlisted cart.
              </p>
            </div>

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                  Your Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-base font-normal text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10"
                />
              </div>

              <button
                type="submit"
                disabled={loading || !email}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-slate-900 font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-50 text-base"
              >
                {loading ? "Sending OTP..." : (
                  <>
                    <span>Continue with OTP</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-4 text-center text-xs font-normal text-slate-400">
              <span className="flex items-center gap-1">
                <Lock size={12} className="text-emerald-500" /> Passwordless OTP
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <CheckCircle2 size={12} className="text-blue-500" /> 100% Secure
              </span>
            </div>
          </div>
        )}

        {/* STEP 2: OTP VERIFICATION */}
        {step === "otp" && (
          <div>
            <div className="text-center mb-6">
              <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 shadow-inner">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-2xl font-bold tracking-[-0.02em] text-slate-900">
                Verify Identity
              </h3>
              <p className="mt-1 text-sm font-normal text-slate-500">
                Enter the 6-digit code sent to
              </p>
              <p className="text-sm font-semibold text-indigo-600 truncate mt-0.5">
                {email}
              </p>
            </div>

            <form onSubmit={handleVerifyOtp} className="space-y-5">
              {/* 6-digit inputs */}
              <div className="flex justify-center gap-1.5 sm:gap-2.5" onPaste={handlePaste}>
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="h-12 w-10 sm:h-14 sm:w-12 rounded-xl border border-slate-200 bg-white text-center text-xl font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/10"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={loading || otp.join("").length < 6}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50 text-base"
              >
                {loading ? "Verifying..." : "Verify & Add to Cart"}
              </button>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  type="button"
                  onClick={() => setStep("email")}
                  className="flex items-center gap-1 font-medium text-slate-500 hover:text-slate-800"
                >
                  <ArrowLeft size={13} />
                  <span>Change Email</span>
                </button>

                <button
                  type="button"
                  disabled={resendLoading}
                  onClick={handleResendOtp}
                  className="flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-700 disabled:opacity-50"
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
