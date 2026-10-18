// src/modules/parent/pages/ParentLoginPage.jsx

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import ParentLoginLayout from "../layouts/ParentLoginLayout";
import ParentLoginForm from "../components/login/ParentLoginForm";
import ParentVerifyOtpForm from "../components/login/ParentVerifyOtpForm";

export default function ParentLoginPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useAuth();
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!loading && isAuthenticated) {
      if (user?.role === "parent") {
        navigate("/parent/dashboard", { replace: true });
      } else if (user?.role === "tutor") {
        navigate("/tutor/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [loading, isAuthenticated, user, navigate]);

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