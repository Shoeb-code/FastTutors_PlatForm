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
      <div className="w-full max-w-lg mx-auto">
        {step === "login" && (
          <ParentLoginForm 
            setStep={setStep} 
            setEmail={setEmail} 
          />
        )}
        {step === "verify-otp" && (
          <ParentVerifyOtpForm 
            email={email} 
            setStep={setStep} 
          />
        )}
      </div>
    </ParentLoginLayout>
  );
}