// src/modules/tutor/pages/TutorRegisterPage.jsx

import { useState } from "react";
import AuthLayout from "../layouts/AuthLayout";
import RegisterForm from "../components/tutor-register/RegisterForm.jsx";
import VerifyOtpForm from "../components/tutor-register/VerifyOtpForm.jsx";

export default function TutorRegisterPage() {
  const [step, setStep] = useState("register");
  const [email, setEmail] = useState("");

  return (
    <AuthLayout>
      
      {/* STEP 1: COMPREHENSIVE EDUCATOR REGISTRATION DATA FORM */}
      {step === "register" && (
        <RegisterForm 
          setStep={setStep} 
          setEmail={setEmail} 
        />
      )}

      {/* STEP 2: CREDENTIAL VALIDATION & OTP VERIFICATION */}
      {step === "verify-otp" && (
        <VerifyOtpForm 
          email={email} 
          setStep={setStep} 
        />
      )}
      
    </AuthLayout>
  );
}