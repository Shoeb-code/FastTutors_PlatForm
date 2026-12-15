import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, ShieldCheck, UserCheck } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import AuthLayout from "../layouts/AuthLayout";
import RegisterForm from "../components/tutor-register/RegisterForm.jsx";
import VerifyOtpForm from "../components/tutor-register/VerifyOtpForm.jsx";
import TutorRegisterVisualPanel from "../components/tutor-register/TutorRegisterVisualPanel.jsx";

function RegistrationProgress({ currentStep }) {
  const isOtpStep = currentStep === "verify-otp";

  const steps = [
    {
      id: "register",
      label: "Account Details",
      icon: UserCheck,
      state: isOtpStep ? "done" : "current",
    },
    {
      id: "verify-otp",
      label: "Verify Email OTP",
      icon: ShieldCheck,
      state: isOtpStep ? "current" : "upcoming",
    },
  ];

  return (
    <nav aria-label="Registration progress" className="border-b border-[#E6E2DA] pb-5">
      <ol className="flex items-center gap-3 sm:gap-4">
        {steps.map((item, idx) => {
          const IconComp = item.icon;
          const isDone = item.state === "done";
          const isCurrent = item.state === "current";

          return (
            <li
              key={item.id}
              aria-current={isCurrent ? "step" : undefined}
              className="flex min-w-0 flex-1 items-center gap-2.5 last:flex-none"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                    isDone
                      ? "border-[#DDE5DC] bg-[#DDE5DC] text-[#192B3A]"
                      : isCurrent
                      ? "border-[#192B3A] bg-[#192B3A] text-white"
                      : "border-[#E6E2DA] bg-[#F7F5F0] text-[#65717C]"
                  }`}
                >
                  {isDone ? (
                    <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                  ) : (
                    <IconComp size={14} strokeWidth={2} aria-hidden="true" />
                  )}
                </span>

                <span
                  className={`truncate text-xs font-semibold sm:text-[13px] ${
                    isCurrent || isDone ? "text-[#192B3A]" : "text-[#65717C]"
                  }`}
                >
                  {item.label}
                </span>
              </div>

              {idx < steps.length - 1 && (
                <div
                  className={`h-[1.5px] flex-1 transition-colors ${
                    isOtpStep ? "bg-[#B9684D]" : "bg-[#E6E2DA]"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default function TutorRegisterPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, authChecking } = useAuth();
  const [step, setStep] = useState("register");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!authChecking && isAuthenticated) {
      if (user?.role === "tutor") {
        navigate("/tutor/dashboard", { replace: true });
      } else if (user?.role === "parent") {
        navigate("/parent/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [authChecking, isAuthenticated, user, navigate]);

  return (
    <AuthLayout
      topBar={<RegistrationProgress currentStep={step} />}
      aside={<TutorRegisterVisualPanel />}
    >
      {step === "register" && (
        <RegisterForm setStep={setStep} setEmail={setEmail} />
      )}

      {step === "verify-otp" && (
        <VerifyOtpForm email={email} setStep={setStep} />
      )}
    </AuthLayout>
  );
}
