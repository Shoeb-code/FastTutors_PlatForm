// src/modules/parent/pages/ParentLoginPage.jsx

import { useState } from "react";
import ParentLoginLayout from "../layouts/ParentLoginLayout";
import ParentLoginForm from "../components/login/ParentLoginForm";
import ParentVerifyOtpForm from "../components/login/ParentVerifyOtpForm";

export default function ParentLoginPage() {
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");

  return (
    <ParentLoginLayout>
      
      {/* STEP 1: INITIAL PARENT IDENTIFICATION CONSOLE */}
      {step === "login" && (
        <ParentLoginForm 
          setStep={setStep} 
          setEmail={setEmail} 
        />
      )}

      {/* STEP 2: MULTI-FACTOR ONE-TIME PASSWORD VERIFICATION */}
      {step === "verify-otp" && (
        <ParentVerifyOtpForm 
          email={email} 
          setStep={setStep} 
        />
      )}
      
    </ParentLoginLayout>
  );
}