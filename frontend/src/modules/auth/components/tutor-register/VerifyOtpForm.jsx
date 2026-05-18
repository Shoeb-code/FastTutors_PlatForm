// src/modules/auth/components/VerifyOtpForm.jsx

import {
  useEffect,
  useRef,
  useState,
} from "react";

import toast from "react-hot-toast";

import {
  ShieldCheck,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../../context/AuthContext.jsx";
import {verifyForgotOtpApi,} from "../../api/authApi";

const VerifyOtpForm = ({ email,setStep,type = "register",}) => {
  const navigate = useNavigate();

  const {verifyOtp,resendOtp,loading,} = useAuth();

  /* ---------------- STATE ---------------- */
  const [otp, setOtp] =useState(["","","","","","",]);
  const [timer, setTimer] = useState(60);
  const inputRefs =useRef([]);

  /* ---------------- TIMER ---------------- */

  useEffect(() => {
 if (timer <= 0) return;

    const interval =setInterval(() => {
        setTimer((prev) => prev - 1);
       }, 1000);

    return () =>clearInterval(interval);
  }, [timer]);

  /* ---------------- OTP CHANGE ---------------- */

  const handleOtpChange = (value,index) => {
      if (!/^\d?$/.test(value))
        return;
      const updatedOtp =[...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
      // focus next
      if (value &&index < 5) {
        inputRefs.current[index +1]?.focus();
      }
    };

  /* ---------------- BACKSPACE ---------------- */

  const handleKeyDown =(e,index) => {
      if (e.key ==="Backspace" &&!otp[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    };

  /* ---------------- VERIFY OTP ---------------- */

  const handleVerifyOtp = async (e) => {
      e.preventDefault();
      try {
        const finalOtp = otp.join("");
        if (finalOtp.length !== 6) {
          return toast.error("Enter valid OTP");
        }

        // REGISTER FLOW
        if ( type ==="register" ) {
          await verifyOtp({email,otp:finalOtp,});
          toast.success("Account verified successfully");
          navigate("/login" );
        } else {
          // FORGOT PASSWORD FLOW
          const response =await verifyForgotOtpApi({email,otp:finalOtp, });
          toast.success(response.message || "OTP verified");
          setStep("create-password");
        }
      } catch (error) {
          toast.error(error.response?.data?.message ||
            error.message || "Invalid OTP");
      }
    };

  /* ---------------- RESEND OTP ---------------- */

  const handleResendOtp = async () => {
      try {
        await resendOtp( email);
        toast.success("OTP resent successfully");
        setTimer(60);

      } catch ( error ) {
        toast.error(error.message ||"Failed to resend OTP");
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
        duration:
          0.4,
      }}
    >

      {/* HEADER */}
      <div className="mb-10 text-center">

        <motion.div
          initial={{
            scale: 0.8,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-black text-white shadow-lg"
        >
          <ShieldCheck
            size={34}
          />
        </motion.div>

        <h2 className="text-4xl font-bold text-slate-900">
          Verify OTP
        </h2>

        <p className="mt-3 leading-relaxed text-slate-500">
          Enter the
          6-digit code
          sent to

          <br />

          <span className="font-semibold text-black">
            {email}
          </span>
        </p>
      </div>

      {/* FORM */}
      <form onSubmit={handleVerifyOtp}
        className="space-y-8"
      >
        {/* OTP BOXES */}
        <div className="flex items-center justify-center gap-3 text-black">
          {otp.map((digit,index) => (
              <motion.input
                whileFocus={{scale:1.05, }}
                key={index}
                ref={(el) =>(inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value,index)}
                onKeyDown={(e) => handleKeyDown(e,index)}
                className="h-16 w-14 rounded-2xl border border-slate-200 text-center text-2xl font-bold outline-none transition-all focus:border-black focus:shadow-md"
              />
            )
          )}
        </div>

        {/* BUTTON */}
        <motion.button
          whileHover={{scale:1.01,}}
          whileTap={{scale:0.98,}}
          type="submit"
          disabled={loading}
          className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </motion.button>

        {/* RESEND */}
        <div className="flex items-center justify-between text-sm">

          <p className="text-slate-500">
            {timer >0 ? `Resend OTP in ${timer}s`: "Didn't receive OTP?"}
          </p>

          <button
            type="button"
            disabled={timer >0}
            onClick={handleResendOtp}
            className="flex items-center gap-2 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw
              size={16}
            />
            Resend
          </button>
        </div>

        {/* BACK */}
        <button
          type="button"
          onClick={() =>setStep(type ==="register"? "register":"forgot-password")}

          className="flex w-full items-center justify-center gap-2 pt-2 text-sm text-slate-500"
        >
          <ArrowLeft
            size={16}
          />
          Back
        </button>
      </form>
    </motion.div>
  );
};

export default VerifyOtpForm;