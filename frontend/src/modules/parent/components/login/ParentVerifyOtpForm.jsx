import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  ArrowLeft,
  RefreshCcw,
} from "lucide-react";

import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { verifyParentLoginOtp,sendParentLoginOtp,} from "../../services/parentApi.js";
import { useAuth } from "../../../../context/AuthContext.jsx";

export default function ParentVerifyOtpForm({email,setStep,
}) {
  const navigate =useNavigate();
  const { loginParent, } = useAuth();
  const [otp, setOtp] =useState("");
  const [loading, setLoading] =useState(false);
  const [resendLoading,setResendLoading,] = useState(false);

  const handleVerify =
    async (e) => { e.preventDefault();

      if ( otp.length < 6) {
        return toast.error("Enter valid OTP");
      }

      try {
        setLoading(true);
        const response =await verifyParentLoginOtp(email,otp);
        loginParent(response.parent);
        toast.success(response.message ||"Login successful");
        navigate("/parent/dashboard");
      } catch (error) {
        toast.error(error.message ||"Invalid OTP");
      } finally {
        setLoading(false);
      }
    };

  const handleResendOtp =async () => {
     try {
        setResendLoading(true);
        const response =await sendParentLoginOtp(email);
        toast.success(response.message ||"OTP resent");
      } catch (error) {
        toast.error(error.message ||"Failed to resend OTP");
      } finally {
        setResendLoading(
          false
        );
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
        duration: 0.3,
      }}
      className="w-full"
    >
      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]">

        {/* HEADER */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-6 py-8 text-center sm:px-8 sm:py-10">

          {/* Glow */}
          <div className="absolute left-[-40px] top-[-40px] h-[120px] w-[120px] rounded-full bg-blue-500/20 blur-[70px]" />

          <div className="absolute bottom-[-30px] right-[-30px] h-[120px] w-[120px] rounded-full bg-emerald-500/20 blur-[70px]" />

          {/* Icon */}
          <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-[22px] bg-white/10 backdrop-blur-xl sm:h-20 sm:w-20">

            <ShieldCheck
              size={30}
              className="text-white"
            />
          </div>

          {/* Title */}
          <h1 className="relative z-10 mt-5 text-2xl font-black text-white sm:text-4xl">
            Verify OTP
          </h1>

          <p className="relative z-10 mt-3 text-sm leading-6 text-slate-300">
            OTP sent to
          </p>

          <p className="relative z-10 mt-1 truncate px-4 text-sm font-semibold text-white sm:text-base">
            {email}
          </p>
        </div>

        {/* BODY */}
        <form
          onSubmit={handleVerify}
          className="space-y-6 p-5 sm:p-8"
        >

          {/* TRUST CARD */}
          <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4 text-center">

            <p className="text-sm font-semibold text-slate-800">
              Check your inbox
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500">
              We sent a secure
              6-digit verification
              code to your email.
            </p>
          </div>

          {/* OTP INPUT */}
          <div>

            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Enter OTP
            </label>

            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g,""))
              }
              placeholder="000000"
              className="h-14 w-full text-black rounded-2xl border border-slate-200 bg-slate-50 px-5 text-center text-2xl font-bold tracking-[10px] outline-none transition-all duration-300 placeholder:tracking-[4px] focus:border-slate-900 focus:bg-white focus:ring-4 focus:ring-slate-200"
            />
          </div>

          {/* VERIFY BUTTON */}
          <motion.button
            whileTap={{
              scale: 0.98,
            }}
            whileHover={{
              y: -1,
            }}
            disabled={loading}
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-slate-900 font-semibold text-white shadow-lg transition-all duration-300 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading
              ? "Verifying..."
              : "Verify & Login"}
          </motion.button>

          {/* ACTIONS */}
          <div className="flex items-center justify-between gap-4">

            {/* BACK */}
            <button
              type="button"
              onClick={() =>setStep("login")}
              className="flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-slate-900"
            >
              <ArrowLeft
                size={16}
              />

              Change Email
            </button>

            {/* RESEND */}
            <button
              type="button"
              disabled={
                resendLoading
              }
              onClick={
                handleResendOtp
              }
              className="flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-slate-900 disabled:opacity-50"
            >
              <RefreshCcw
                size={15}
                className={
                  resendLoading
                    ? "animate-spin"
                    : ""
                }
              />

              {resendLoading
                ? "Sending..."
                : "Resend OTP"}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}