// src/modules/auth/components/login/ForgotPasswordForm.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import {ArrowLeft,ArrowRight,Mail,ShieldCheck,} from "lucide-react";
import toast from "react-hot-toast";

import { forgotPasswordApi } from "../../api/authApi";

export default function ForgotPasswordForm({setStep,setEmail,}) {

  const [loading, setLoading] =useState(false);
  const [email, setEmailValue] = useState("");
  const [errorMessage,setErrorMessage,] = useState("");

  const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        setLoading(true);
        setErrorMessage("");

        if (!email.trim()) {
          return setErrorMessage("Email is required");
        }
        const response = await forgotPasswordApi({email,});
        toast.success(response.message ||"OTP sent successfully");
        // save email globally
        setEmail(email);
        // move to otp screen
        setStep("verify-otp");

      } catch (
        error
      ) {
        const message =error.response?.data?.message || error.message ||"Something went wrong";
        setErrorMessage(message);
        toast.error(message);
      } finally {
        setLoading(false);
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

      {/* Header */}
      <div className="mb-8">

        <motion.button
          whileHover={{
            x: -4,
          }}
          type="button"
          onClick={() =>
            setStep(
              "login"
            )
          }
          className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-800"
        >
          <ArrowLeft
            size={16}
          />

          Back to Login
        </motion.button>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">

          <ShieldCheck
            size={16}
          />

          Secure Recovery
        </div>

        <h2 className="text-[38px] font-bold leading-tight tracking-tight text-slate-900">
          Forgot Password?
        </h2>

        <p className="mt-2 text-[15px] leading-relaxed text-slate-500">
          Enter your registered email
          and we’ll send you a
          verification OTP to reset
          your password.
        </p>
      </div>

      {/* Card */}
      <div className="rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-5"
        >

          {/* Error */}
          {errorMessage && (
            <motion.div
              initial={{
                opacity: 0,
                y: -10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
            >
              {
                errorMessage
              }
            </motion.div>
          )}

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
                placeholder="john@example.com"
                value={email}
                onChange={(
                  e
                ) =>
                  setEmailValue(
                    e.target
                      .value
                  )
                }
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Submit */}
          <motion.button
            whileHover={{
              scale: 1.01,
            }}
            whileTap={{
              scale: 0.98,
            }}
            disabled={loading}
            type="submit"
            className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 disabled:cursor-not-allowed disabled:opacity-70"
          >

            {loading ? (
              "Sending OTP..."
            ) : (
              <>
                Send OTP

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}