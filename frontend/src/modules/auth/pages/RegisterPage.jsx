// src/modules/tutor/pages/TutorRegisterPage.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import AuthLayout from "../layouts/AuthLayout";
import RegisterForm from "../components/tutor-register/RegisterForm.jsx";
import VerifyOtpForm from "../components/tutor-register/VerifyOtpForm.jsx";

export default function TutorRegisterPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useAuth();
  const [step, setStep] = useState("register");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!loading && isAuthenticated) {
      if (user?.role === "tutor") {
        navigate("/tutor/dashboard", { replace: true });
      } else if (user?.role === "parent") {
        navigate("/parent/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [loading, isAuthenticated, user, navigate]);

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