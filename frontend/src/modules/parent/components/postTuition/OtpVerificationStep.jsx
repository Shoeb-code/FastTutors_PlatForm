import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { ShieldCheck,Smartphone,RefreshCw,CheckCircle2,} from "lucide-react";

export default function OtpVerificationStep({ formData,updateFormData,}) {
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] =useState(false);

  useEffect(() => {
    if (timer > 0) {
      const interval =setInterval(() => { setTimer( (prev) =>prev - 1 ); },1000 );
      return () => clearInterval( interval );
    }
    setCanResend(true );
   }, [timer]);

  const handleOtpChange = (index,value) => {

      const otpArray =formData.otp.split("");
      otpArray[ index] = value;
      const newOtp = otpArray.join("");

      updateFormData("otp",newOtp);
      // Auto focus next
      if ( value && index < 5) {
        const nextInput = document.getElementById( `otp-${index + 1}` );
        nextInput?.focus();
      }
    };

  const resendOtp = () => {
      setTimer(30);
      setCanResend( false);
      // API CALL
      console.log("Resend OTP");
    };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15,}}
      animate={{opacity: 1,y: 0,}}
      transition={{ duration: 0.3, }}
      className="space-y-10"
    >
      {/* HEADER */}
      <div>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">

          <ShieldCheck
            size={16}
            className="text-emerald-600"
          />

          <span className="text-sm font-semibold text-emerald-700">
            Phone Verification
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-black text-slate-900">
          Verify your phone number
        </h2>

        <p className="mt-3 max-w-2xl leading-7 text-slate-500">
          We've sent a verification code to
          your registered phone number.
        </p>
      </div>

      {/* PHONE CARD */}
      <motion.div
        whileHover={{y: -3,}}
        className="rounded-[30px] border border-slate-200 bg-slate-50 p-6"
      >

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-slate-900 text-white">

            <Smartphone
              size={24}
            />
          </div>

          <div>

            <p className="text-sm text-slate-500">
              OTP sent to
            </p>

            <h3 className="text-lg font-bold text-slate-900">
              +91{" "} {formData.phone}
            </h3>
          </div>
        </div>
      </motion.div>

      {/* OTP BOXES */}
      <div>

        <label className="mb-4 block text-center text-sm font-semibold text-slate-700">
          Enter 6-digit OTP
        </label>

        <div className="flex justify-center gap-2 md:gap-4">

          {[ 0, 1, 2, 3, 4, 5,].map( (index) => (
              <motion.input key={ index }
                id={`otp-${index}`}
                whileFocus={{ scale: 1.05, }}

                type="text"
                maxLength={1}
                value={formData.otp[ index ] || "" }
                onChange={( e ) =>  handleOtpChange( index, e.target.value )
                }
                className="h-16 w-14 rounded-[20px] border border-slate-200 bg-slate-50 text-center text-xl font-bold text-slate-900 outline-none transition duration-300 focus:border-slate-900 focus:bg-white md:h-20 md:w-16"
              />
            )
          )}
        </div>
      </div>

      {/* RESEND */}
      <div className="text-center">

        {canResend ? (
          <motion.button
            whileHover={{ y: -2, }}
            whileTap={{ scale: 0.98, }}
            onClick={ resendOtp }

            className="inline-flex items-center gap-2 rounded-[20px] border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
          >

            <RefreshCw size={16} />
            Resend OTP
          </motion.button>
        ) : (
          <p className="font-medium text-slate-500">
            Resend OTP in{" "}
            <span className="font-bold text-slate-900">
              {timer}s
            </span>
          </p>
        )}
      </div>

      {/* SUCCESS CARD */}
      <motion.div whileHover={{y: -3,}}
        className="rounded-[30px] border border-emerald-100 bg-emerald-50 p-5"
      >

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-white">

            <CheckCircle2
              size={22}
              className="text-emerald-600"
            />
          </div>

          <div>

            <h3 className="font-bold text-slate-900">
              Final step
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              After verification, your tuition request will go live and
              matched tutors will  start responding.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}