// src/modules/auth/components/VerifyOtpForm.jsx

import { useEffect, useRef, useState } from "react";

import { useAuth } from "../../../../context/AuthContext.jsx";
import toast from "react-hot-toast";
import { ShieldCheck, RotateCcw,} from "lucide-react";

const LoginVerifyOtpForm = ({email,setStep,}) => {

  const { verifyOtp,resendOtp, loading,} = useAuth();

  /* ---------------- STATES ---------------- */
  const [otp, setOtp] = useState(["","","","","","",]);
  const [timer, setTimer] = useState(60);
  const inputRefs = useRef([]);

  /* ---------------- TIMER ---------------- */

  useEffect(() => {

    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);

  }, [timer]);

  /* ---------------- HANDLE OTP CHANGE ---------------- */

  const handleOtpChange = (value,index) => {

    if (!/^\d?$/.test(value)) return;
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);
    /* ---------------- AUTO FOCUS NEXT ---------------- */
    if ( value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  /* ---------------- HANDLE BACKSPACE ---------------- */

  const handleKeyDown = (e,index) => {
    if ( e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  /* ---------------- VERIFY OTP ---------------- */

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {
      const finalOtp = otp.join("");
      if (finalOtp.length !== 6) {
        return toast.error( "Enter valid OTP");
      }
      const response = await verifyOtp({ email, otp: finalOtp,});
      toast.success("Account verified successfully");
      console.log(response);
    } catch (error) {
      toast.error(error.message ||"Invalid OTP");
    }
  };

  /* ---------------- RESEND OTP ---------------- */

  const handleResendOtp = async () => {
    try {

      await resendOtp(email);
      toast.success("OTP resent successfully");
      setTimer(60);

    } catch (error) {
      toast.error( error.message || "Failed to resend OTP");
    }
  };

return (
  <div className="w-full max-w-md mx-auto px-4 sm:px-0">
    {/* HEADER */}
    <div className="text-center mb-6 sm:mb-8">
      <div
        className="
          w-14 h-14
          sm:w-20 sm:h-20
          rounded-2xl sm:rounded-3xl
          bg-blue-600
          text-white
          flex items-center
          justify-center
          mx-auto
          mb-4
          shadow-lg
        "
      >
        <ShieldCheck size={22} className="sm:w-8 sm:h-8" />
      </div>

      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
        Verify OTP
      </h2>

      <p className="mt-3 text-sm sm:text-base text-slate-500 leading-6">
        Enter the 6-digit code sent to
      </p>

      <p className="mt-1 break-all text-sm sm:text-base font-semibold text-slate-900">
        {email}
      </p>
    </div>

    {/* FORM */}
    <form
      onSubmit={handleVerifyOtp}
      className="space-y-6 sm:space-y-8"
    >
      {/* OTP INPUTS */}
      <div className="flex justify-center gap-2 sm:gap-3">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) =>
              handleOtpChange(e.target.value, index)
            }
            onKeyDown={(e) =>
              handleKeyDown(e, index)
            }
            className="
              w-11 h-12
              sm:w-14 sm:h-16
              rounded-xl
              sm:rounded-2xl
              border
              border-slate-200
              text-center
              text-lg
              sm:text-2xl
              font-bold
              outline-none
              transition-all
              focus:border-blue-600
              focus:ring-4
              focus:ring-blue-100
            "
          />
        ))}
      </div>

      {/* VERIFY BUTTON */}
      <button
        type="submit"
        disabled={loading}
        className="
          w-full
          h-12
          sm:h-14
          rounded-xl
          sm:rounded-2xl
          bg-blue-600
          text-white
          text-base
          sm:text-lg
          font-semibold
          hover:bg-blue-700
          transition
          disabled:opacity-70
          disabled:cursor-not-allowed
        "
      >
        {loading ? "Verifying..." : "Verify OTP"}
      </button>

      {/* TIMER */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
        <p className="text-slate-500">
          {timer > 0
            ? `Resend OTP in ${timer}s`
            : "Didn't receive OTP?"}
        </p>

        <button
          type="button"
          disabled={timer > 0}
          onClick={handleResendOtp}
          className="
            flex
            items-center
            gap-2
            font-semibold
            text-blue-600
            hover:text-blue-700
            disabled:opacity-40
            disabled:cursor-not-allowed
          "
        >
          <RotateCcw size={16} />
          Resend OTP
        </button>
      </div>

      {/* BACK */}
      <button
        type="button"
        onClick={() => setStep("register")}
        className="
          w-full
          text-sm
          text-slate-500
          hover:text-slate-700
          transition
        "
      >
        Back to Registration
      </button>
    </form>
  </div>
);

};

export default LoginVerifyOtpForm;