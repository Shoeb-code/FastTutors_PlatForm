// src/modules/auth/components/VerifyOtpForm.jsx

import { useEffect, useRef, useState } from "react";

import { useAuth } from "../../../../context/AuthContext.jsx";

import toast from "react-hot-toast";

import { ShieldCheck, RotateCcw,} from "lucide-react";

const LoginVerifyOtpForm = ({email,setStep,}) => {

  const { verifyOtp,resendOtp, loading,} = useAuth();

  /* ---------------- STATES ---------------- */

  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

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

  const handleOtpChange = (
    value,
    index
  ) => {

    if (!/^\d?$/.test(value)) return;

    const updatedOtp = [...otp];

    updatedOtp[index] = value;

    setOtp(updatedOtp);

    /* ---------------- AUTO FOCUS NEXT ---------------- */

    if (
      value &&
      index < 5
    ) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  /* ---------------- HANDLE BACKSPACE ---------------- */

  const handleKeyDown = (
    e,
    index
  ) => {

    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  /* ---------------- VERIFY OTP ---------------- */

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    try {

      const finalOtp = otp.join("");

      if (finalOtp.length !== 6) {
        return toast.error(
          "Enter valid OTP"
        );
      }

      const response = await verifyOtp({
        email,
        otp: finalOtp,
      });

      toast.success(
        "Account verified successfully"
      );

      console.log(response);

    } catch (error) {

      toast.error(
        error.message ||
        "Invalid OTP"
      );
    }
  };

  /* ---------------- RESEND OTP ---------------- */

  const handleResendOtp = async () => {
    try {

      await resendOtp(email);

      toast.success(
        "OTP resent successfully"
      );

      setTimer(60);

    } catch (error) {

      toast.error(
        error.message ||
        "Failed to resend OTP"
      );
    }
  };

  return (
    <>
      {/* HEADER */}

      <div className="
        text-center
        mb-10
      ">

        <div className="
          w-20
          h-20
          bg-black
          text-white
          rounded-3xl
          flex
          items-center
          justify-center
          mx-auto
          mb-6
          shadow-lg
        ">
          <ShieldCheck size={34} />
        </div>

        <h2 className="
          text-4xl
          font-bold
          text-slate-900
        ">
          Verify OTP
        </h2>

        <p className="
          text-slate-500
          mt-3
          leading-relaxed
        ">
          Enter the 6-digit code sent to

          <br />

          <span className="
            text-black
            font-semibold
          ">
            {email}
          </span>
        </p>
      </div>

      {/* FORM */}

      <form
        onSubmit={handleVerifyOtp}
        className="space-y-8"
      >

        {/* OTP BOXES */}

        <div className="
          flex
          items-center
          justify-center
          gap-3 text-black
        ">

          {
            otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) =>
                  (inputRefs.current[index] = el)
                }
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) =>
                  handleOtpChange(
                    e.target.value,
                    index
                  )
                }
                onKeyDown={(e) =>
                  handleKeyDown(
                    e,
                    index
                  )
                }
                className="
                  w-14
                  h-16
                  border
                  border-slate-200
                  rounded-2xl
                  text-center
                  text-2xl
                  font-bold
                  outline-none
                  focus:border-black
                  focus:shadow-md
                  transition-all
                "
              />
            ))
          }

        </div>

        {/* VERIFY BUTTON */}

        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            bg-black
            text-white
            py-4
            rounded-2xl
            font-semibold
            text-lg
            hover:opacity-90
            transition-all
            disabled:opacity-70
            disabled:cursor-not-allowed
          "
        >

          {
            loading
              ? "Verifying..."
              : "Verify OTP"
          }

        </button>

        {/* TIMER + RESEND */}

        <div className="
          flex
          items-center
          justify-between
          text-sm
        ">

          <p className="text-slate-500">

            {
              timer > 0
                ? `Resend OTP in ${timer}s`
                : "Didn't receive OTP?"
            }

          </p>

          <button
            type="button"
            disabled={timer > 0}
            onClick={handleResendOtp}
            className="
              flex
              items-center
              gap-2
              text-black
              font-semibold
              disabled:opacity-40
              disabled:cursor-not-allowed
            "
          >

            <RotateCcw size={16} />

            Resend

          </button>
        </div>

        {/* BACK BUTTON */}

        <button
          type="button"
          onClick={() =>
            setStep("register")
          }
          className="
            w-full
            text-slate-500
            text-sm
            pt-2
          "
        >
          Back to Registration
        </button>
      </form>
    </>
  );
};

export default LoginVerifyOtpForm;