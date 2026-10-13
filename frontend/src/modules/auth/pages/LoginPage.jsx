// src/modules/auth/pages/LoginPage.jsx

import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import LoginLayout from "../layouts/LoginLayout";
import CreateNewPassword from "../components/login/CreateNewPassword";
import LoginForm from "../components/login/LoginForm.jsx";
import ForgotPasswordForm from "../components/login/ForgotPasswordForm.jsx";
import VerifyOtpForm from "../components/tutor-register/VerifyOtpForm.jsx";

export default function LoginPage({ initialStep }) {
  const location = useLocation();
  const getInitialStep = () => {
    if (initialStep) return initialStep;
    if (location.pathname === "/forgot-password") return "forgot-password";
    return "login";
  };

  const [step, setStep] = useState(getInitialStep);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (location.pathname === "/forgot-password") {
      setStep("forgot-password");
    } else if (location.pathname === "/login" && !initialStep) {
      setStep("login");
    }
  }, [location.pathname, initialStep]);

  return (
    <LoginLayout>
      {step === "login" && <LoginForm setStep={setStep} />}

      {step === "forgot-password" && (
        <ForgotPasswordForm setStep={setStep} setEmail={setEmail} />
      )}

      {step === "verify-otp" && (
        <VerifyOtpForm
          email={email}
          setStep={setStep}
          type="forgot-password"
        />
      )}

      {step === "create-password" && (
        <CreateNewPassword email={email} setStep={setStep} />
      )}
    </LoginLayout>
  );
}