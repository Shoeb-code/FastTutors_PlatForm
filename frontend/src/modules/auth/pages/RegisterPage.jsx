import { useState } from "react";

import AuthLayout from "../layouts/AuthLayout";

import RegisterForm from "../components/tutor-register/RegisterForm.jsx";

import VerifyOtpForm from "../components/tutor-register/VerifyOtpForm.jsx";

export default function TutorRegisterPage() {
  const [step, setStep] = useState("register");
  const [email, setEmail] =useState("");
  return (
    <AuthLayout>
      {
        step === "register" ? (
          <RegisterForm
            setStep={setStep}
            setEmail={setEmail}
          />
        ) : (
          <VerifyOtpForm
            email={email}
          />
        )
      }
    </AuthLayout >
  );
}