// src/modules/auth/pages/TutorLoginPage.jsx

import { useState } from "react";
import LoginLayout from "../layouts/LoginLayout";
import CreateNewPassword from "../components/login/CreateNewPassword";
import LoginForm from "../components/login/LoginForm.jsx";
import ForgotPasswordForm from "../components/login/ForgotPasswordForm.jsx";
import VerifyOtpForm from "../components/tutor-register/VerifyOtpForm.jsx";


export default function TutorLoginPage() {
  const [step, setStep] =useState("login");
  const [email, setEmail] = useState("");

  return (
    <LoginLayout>
      {step === "login" && ( <LoginForm setStep={setStep} /> )}

      {step === "forgot-password" && ( <ForgotPasswordForm setStep={setStep} setEmail={setEmail} /> )}

      {step === "verify-otp" &&
       ( <VerifyOtpForm 
        email={email}
        setStep={setStep}
        type="forgot-password"  /> )}

      {step === "create-password" && (
        <CreateNewPassword email={email} setStep={setStep} /> )}
    </LoginLayout>
  );
}