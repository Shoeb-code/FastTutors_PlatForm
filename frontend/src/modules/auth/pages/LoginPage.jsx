// src/modules/auth/pages/LoginPage.jsx

import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import LoginLayout from "../layouts/LoginLayout";
import CreateNewPassword from "../components/login/CreateNewPassword";
import LoginForm from "../components/login/LoginForm.jsx";
import ForgotPasswordForm from "../components/login/ForgotPasswordForm.jsx";
import VerifyOtpForm from "../components/tutor-register/VerifyOtpForm.jsx";

export default function LoginPage({ initialStep }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, authChecking } = useAuth();

  useEffect(() => {
    if (!authChecking && isAuthenticated) {
      const redirectTo = location.state?.redirectTo;
      const tuitionId = location.state?.tuitionId;

      if (redirectTo) {
        navigate(redirectTo, { state: { tuitionId }, replace: true });
      } else if (user?.role === "admin") {
        navigate("/admin/cms", { replace: true });
      } else if (user?.role === "parent") {
        navigate("/parent/dashboard", { replace: true });
      } else if (user?.role === "tutor") {
        navigate("/tutor/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [authChecking, isAuthenticated, user, navigate, location.state]);

  const routeDefaultStep =
    initialStep ||
    (location.pathname === "/forgot-password" ? "forgot-password" : "login");

  const [step, setStep] = useState(routeDefaultStep);
  const [prevRouteStep, setPrevRouteStep] = useState(routeDefaultStep);
  const [email, setEmail] = useState("");

  if (routeDefaultStep !== prevRouteStep) {
    setPrevRouteStep(routeDefaultStep);
    setStep(routeDefaultStep);
  }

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
