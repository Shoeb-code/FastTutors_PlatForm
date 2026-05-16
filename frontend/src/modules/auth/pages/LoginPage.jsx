// src/modules/auth/pages/TutorLoginPage.jsx

import { useState } from "react";
import LoginLayout from "../layouts/LoginLayout";
import CreateNewPassword from "../components/login/CreateNewPassword";
import LoginVerifyOtpForm from "../components/login/verifyOtpForm";
import LoginForm from "../components/login/LoginForm.jsx";


export default function TutorLoginPage() {
  const [step, setStep] =
    useState("login");

  const [email, setEmail] =
    useState("");

  return (
    <LoginLayout>
      {step === "login" && (
        <LoginForm
          setStep={setStep}
        />
      )}

      {step === "forgot-password" && (
        <ForgotPasswordForm
          setStep={setStep}
          setEmail={setEmail}
        />
      )}

      {step === "verify-otp" && (
        <LoginVerifyOtpForm
          email={email}
          setStep={setStep}
        />
      )}

      {step ===
        "create-password" && (
        <CreateNewPassword
          email={email}
          setStep={setStep}
        />
      )}
    </LoginLayout>
  );
}