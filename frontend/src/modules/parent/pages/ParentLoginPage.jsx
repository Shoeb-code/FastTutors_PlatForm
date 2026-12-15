import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { usePageContent } from "../../../hooks/usePageContent";
import ParentLoginLayout from "../layouts/ParentLoginLayout";
import ParentLoginForm from "../components/login/ParentLoginForm";
import ParentVerifyOtpForm from "../components/login/ParentVerifyOtpForm";

export default function ParentLoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, authChecking } = useAuth();
  const { content: cms } = usePageContent("parent-login");

  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!authChecking && isAuthenticated) {
      const redirectTo = location.state?.redirectTo;
      if (redirectTo) {
        navigate(redirectTo, { replace: true });
      } else if (user?.role === "parent") {
        navigate("/parent/dashboard", { replace: true });
      } else if (user?.role === "tutor") {
        navigate("/tutor/dashboard", { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  }, [authChecking, isAuthenticated, user, navigate, location.state]);

  return (
    <ParentLoginLayout brandCopy={cms?.brand}>
      {step === "login" && (
        <ParentLoginForm
          formCopy={cms?.form}
          initialEmail={email}
          setStep={setStep}
          setEmail={setEmail}
        />
      )}
      {step === "verify-otp" && (
        <ParentVerifyOtpForm email={email} setStep={setStep} />
      )}
    </ParentLoginLayout>
  );
}
