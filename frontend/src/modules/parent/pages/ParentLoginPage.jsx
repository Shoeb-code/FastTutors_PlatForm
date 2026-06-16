import { useState } from "react";

import LoginLayout from "../../auth/layouts/LoginLayout";

import ParentLoginForm from "../components/login/ParentLoginForm";
import ParentVerifyOtpForm from "../components/login/ParentVerifyOtpForm";
import ParentLoginLayout from "../layouts/ParentLoginLayout";

export default function ParentLoginPage() {

  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");

  return (
    <ParentLoginLayout >
      {/* STEP 1 */}
      {step === "login" && (
        <ParentLoginForm
          setStep={setStep }
          setEmail={ setEmail}
        />
      )}

      {/* STEP 2 */}
      {step === "verify-otp" && (
        <ParentVerifyOtpForm
          email={email}
          setStep={ setStep }
        />
      )}
    </ParentLoginLayout>
  );
}