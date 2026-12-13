import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  SlidersHorizontal,
  Wallet,
} from "lucide-react";

import PostTuitionHero from "../components/postTuition/PostTuitionHero";
import StepProgress from "../components/postTuition/StepProgress";
import StepNavigation from "../components/postTuition/StepNavigation";
import ParentDetailsStep from "../components/postTuition/ParentDetailsStep";
import StudentDetailsStep from "../components/postTuition/StudentDetailsStep";
import TutorPreferenceStep from "../components/postTuition/TutorPreferenceStep";
import AddressStep from "../components/postTuition/AddressStep";
import BudgetStep from "../components/postTuition/BudgetStep";
import OtpVerificationStep from "../components/postTuition/OtpVerificationStep";

import { sendParentOtp, verifyParentOtp } from "../services/parentApi";
import { useAuth } from "../../../context/AuthContext";

const STEP_TITLES = [
  { title: "Parent Details", shortTitle: "Parent", iconKey: "parent" },
  { title: "Student Details", shortTitle: "Student", iconKey: "student" },
  {
    title: "Tutor Preference",
    shortTitle: "Preferences",
    iconKey: "preferences",
  },
  { title: "Location & Address", shortTitle: "Location", iconKey: "location" },
  { title: "Budget & Notes", shortTitle: "Budget", iconKey: "budget" },
  { title: "Verify OTP", shortTitle: "Verify", iconKey: "verify" },
];

const TRACKED_SUMMARY_FIELDS = [
  "parentName",
  "email",
  "phone",
  "classLevel",
  "board",
  "subject",
  "experienceRequired",
  "city",
  "area",
  "pincode",
  "fee",
  "description",
];

export default function PostTuitionPage() {
  const { user, isAuthenticated, loginParent } = useAuth();
  const navigate = useNavigate();
  const formTopRef = useRef(null);

  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const totalSteps = STEP_TITLES.length;

  const isAuthParent = Boolean(isAuthenticated && user?.role === "parent");
  const activeParentKey = isAuthParent
    ? user._id || user.id || user.email || "parent"
    : null;
  const [syncedParentKey, setSyncedParentKey] = useState(activeParentKey);

  const [formData, setFormData] = useState(() => ({
    parentName: isAuthParent ? user?.name || "" : "",
    phone: isAuthParent ? user?.phone || "" : "",
    email: isAuthParent ? user?.email || "" : "",

    classLevel: "",
    board: "",
    subject: "",
    subjects: [],
    numberOfStudents: 1,

    preferredTutorGender: "any",
    teachingMode: "offline",
    experienceRequired: "",

    classesPerWeek: "",
    preferredTime: "",
    startDate: "",

    country: "India",
    state: "",
    city: "",
    area: "",
    address: "",
    pincode: "",

    latitude: null,
    longitude: null,

    fee: "",
    isNegotiable: true,
    description: "",

    otp: "",
  }));

  if (activeParentKey && activeParentKey !== syncedParentKey) {
    setSyncedParentKey(activeParentKey);
    setFormData((prev) => ({
      ...prev,
      parentName: prev.parentName || user?.name || "",
      phone: prev.phone || user?.phone || "",
      email: prev.email || user?.email || "",
    }));
  }

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateCurrentStep = () => {
    const newErrors = {};

    const requiredFields = {
      1: ["parentName", "phone", "email"],
      2: ["classLevel", "board", "subject", "numberOfStudents"],
      3: ["preferredTutorGender", "teachingMode", "experienceRequired"],
      4: ["country", "state", "city", "area", "address", "pincode"],
      5: ["fee", "description"],
      6: ["otp"],
    };

    const fields = requiredFields[currentStep] || [];

    fields.forEach((field) => {
      const value = formData[field];
      if (
        value === undefined ||
        value === null ||
        String(value).trim() === ""
      ) {
        newErrors[field] = "This field is required";
      }
    });

    if (
      currentStep === 1 &&
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (
      currentStep === 1 &&
      formData.phone &&
      !/^[6-9]\d{9}$/.test(formData.phone)
    ) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }

    if (
      currentStep === 4 &&
      formData.pincode &&
      !/^\d{6}$/.test(formData.pincode)
    ) {
      newErrors.pincode = "Enter a valid 6-digit pincode";
    }

    if (currentStep === 5 && formData.fee !== "" && Number(formData.fee) <= 0) {
      newErrors.fee = "Enter a valid monthly budget";
    }

    if (
      currentStep === 6 &&
      formData.otp &&
      !/^\d{6}$/.test(formData.otp)
    ) {
      newErrors.otp = "OTP must be 6 digits";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const scrollToFormTop = () => {
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSendOtp = async () => {
    try {
      setIsLoading(true);
      await sendParentOtp(formData);
      toast.success("OTP sent successfully");
      setCurrentStep(6);
      scrollToFormTop();
    } catch (error) {
      toast.error(
        error?.response?.data?.message || error?.message || "Failed to send OTP"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      setIsLoading(true);
      const response = await verifyParentOtp({
        email: formData.email,
        otp: formData.otp,
      });
      if (response?.parent) {
        loginParent(response.parent);
      }
      toast.success(
        response?.message || "Tuition requirements posted successfully"
      );
      navigate("/parent/mytuition");
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          error?.message ||
          "Invalid verification OTP"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = async () => {
    if (isLoading) return;
    if (!validateCurrentStep()) return;

    if (currentStep === 5) {
      await handleSendOtp();
      return;
    }

    if (currentStep === 6) {
      await handleVerifyOtp();
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      scrollToFormTop();
    }
  };

  const prevStep = () => {
    if (currentStep > 1 && !isLoading) {
      setCurrentStep((prev) => prev - 1);
      scrollToFormTop();
    }
  };

  const jumpToStep = (stepNumber) => {
    if (stepNumber < currentStep && !isLoading) {
      setErrors({});
      setCurrentStep(stepNumber);
      scrollToFormTop();
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <ParentDetailsStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 2:
        return (
          <StudentDetailsStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 3:
        return (
          <TutorPreferenceStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 4:
        return (
          <AddressStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 5:
        return (
          <BudgetStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
          />
        );
      case 6:
        return (
          <OtpVerificationStep
            formData={formData}
            updateFormData={updateFormData}
            errors={errors}
            onResendOtp={() => sendParentOtp(formData)}
          />
        );
      default:
        return null;
    }
  };

  // Compute actual field completion from current state
  const filledTrackedCount = TRACKED_SUMMARY_FIELDS.filter((key) => {
    const val = formData[key];
    return val !== undefined && val !== null && String(val).trim() !== "";
  }).length;
  const completionPct = Math.round(
    (filledTrackedCount / TRACKED_SUMMARY_FIELDS.length) * 100
  );

  return (
    <div className="min-h-screen bg-white text-[#192B3A]">
      <PostTuitionHero />

      <div className="mx-auto max-w-[1300px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div ref={formTopRef} className="space-y-6">
          {/* 3D Requirement Progress */}
          <StepProgress
            currentStep={currentStep}
            totalSteps={totalSteps}
            stepTitles={STEP_TITLES}
            onStepSelect={jumpToStep}
          />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] lg:gap-9">
            {/* MAIN FORM PANEL (~68%) */}
            <div className="min-w-0 overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-[0_14px_38px_-22px_rgba(25,43,58,0.12)]">
              <div className="border-b border-[#E6E2DA] bg-[#F7F5F0]/60 px-5 py-4 sm:px-7 sm:py-5">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#65717C] uppercase">
                  Step {currentStep} of {totalSteps}
                </p>
                <h2 className="mt-0.5 text-lg font-semibold tracking-tight text-[#192B3A] sm:text-xl">
                  {STEP_TITLES[currentStep - 1]?.title}
                </h2>
              </div>

              <div className="p-5 sm:p-7">{renderStep()}</div>

              <StepNavigation
                currentStep={currentStep}
                totalSteps={totalSteps}
                nextStep={nextStep}
                prevStep={prevStep}
                isLoading={isLoading}
              />
            </div>

            {/* SUPPORTING LIVE SUMMARY SIDEBAR (~32%) */}
            <aside className="lg:sticky lg:top-24">
              {/* Mobile Collapsible Live Summary */}
              <div className="overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] lg:hidden">
                <button
                  type="button"
                  aria-expanded={mobileSummaryOpen}
                  onClick={() => setMobileSummaryOpen((p) => !p)}
                  className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-5 py-3.5 text-left"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#192B3A]">
                      Live Summary
                    </p>
                    <p className="text-xs text-[#65717C] tabular-nums">
                      {completionPct}% of requirement details completed
                    </p>
                  </div>
                  <ChevronDown
                    size={17}
                    aria-hidden="true"
                    className={`shrink-0 text-[#65717C] transition-transform duration-150 ${
                      mobileSummaryOpen ? "rotate-180 text-[#192B3A]" : ""
                    }`}
                  />
                </button>

                {mobileSummaryOpen && (
                  <div className="border-t border-[#E6E2DA] bg-white p-5">
                    <LiveSummaryContent
                      formData={formData}
                      completionPct={completionPct}
                    />
                  </div>
                )}
              </div>

              {/* Desktop Live Summary */}
              <div className="hidden rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_14px_38px_-22px_rgba(25,43,58,0.12)] lg:block">
                <LiveSummaryContent
                  formData={formData}
                  completionPct={completionPct}
                />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function LiveSummaryContent({ formData, completionPct }) {
  const subjectsList =
    Array.isArray(formData.subjects) && formData.subjects.length > 0
      ? formData.subjects.join(", ")
      : formData.subject;

  const hasSchedule =
    Boolean(formData.classesPerWeek) ||
    Boolean(formData.preferredTime) ||
    Boolean(formData.startDate);

  const teachingModeLabel =
    formData.teachingMode === "offline"
      ? "Home / Offline"
      : formData.teachingMode === "online"
      ? "Online"
      : formData.teachingMode === "both"
      ? "Home & Online"
      : "";

  return (
    <div className="space-y-4">
      {/* Header + Real Progress Completion Indicator */}
      <div className="border-b border-[#E6E2DA] pb-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#B9684D] uppercase">
              Live Summary
            </p>
            <h3 className="mt-0.5 text-base font-semibold text-[#192B3A]">
              Requirement Overview
            </h3>
          </div>
          <span className="rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 py-1 text-xs font-semibold text-[#192B3A] tabular-nums">
            {completionPct}%
          </span>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#EFECE5]">
          <div
            style={{ width: `${completionPct}%` }}
            className="h-full rounded-full bg-[#B9684D] transition-all duration-300 motion-reduce:transition-none"
          />
        </div>
      </div>

      {/* Group 1: Learning Details */}
      <SummaryGroup
        icon={BookOpen}
        iconBg="bg-indigo-50 text-indigo-700 border-indigo-200/70"
        title="Learning Details"
        rows={[
          { label: "Subjects", value: subjectsList },
          { label: "Class / Level", value: formData.classLevel },
          { label: "Board", value: formData.board },
          {
            label: "Students",
            value: formData.numberOfStudents
              ? `${formData.numberOfStudents} Student${
                  formData.numberOfStudents > 1 ? "s" : ""
                }`
              : "",
          },
        ]}
      />

      {/* Group 2: Teaching Preferences */}
      <SummaryGroup
        icon={SlidersHorizontal}
        iconBg="bg-amber-50 text-amber-700 border-amber-200/70"
        title="Teaching Preferences"
        rows={[
          { label: "Mode", value: teachingModeLabel },
          { label: "City", value: formData.city },
          { label: "Locality", value: formData.area },
          { label: "Experience", value: formData.experienceRequired },
        ]}
      />

      {/* Group 3: Schedule (only if populated in state) */}
      {hasSchedule && (
        <SummaryGroup
          icon={CalendarDays}
          iconBg="bg-sky-50 text-sky-700 border-sky-200/70"
          title="Schedule"
          rows={[
            { label: "Classes / Week", value: formData.classesPerWeek },
            { label: "Preferred Time", value: formData.preferredTime },
            { label: "Start Date", value: formData.startDate },
          ]}
        />
      )}

      {/* Group 3: Budget */}
      <SummaryGroup
        icon={Wallet}
        iconBg="bg-emerald-50 text-emerald-700 border-emerald-200/70"
        title="Budget"
        rows={[
          {
            label: "Monthly Fee",
            value: formData.fee
              ? `₹${Number(formData.fee).toLocaleString("en-IN")} / month`
              : "",
          },
          {
            label: "Preference",
            value: formData.fee
              ? formData.isNegotiable !== false
                ? "Flexible / Negotiable"
                : "Fixed budget"
              : "",
          },
        ]}
      />
    </div>
  );
}

function SummaryGroup({ icon: Icon, iconBg, title, rows }) {
  return (
    <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/45 p-3.5">
      <div className="flex items-center gap-2 border-b border-[#E6E2DA]/70 pb-2.5">
        <span
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border ${iconBg}`}
        >
          <Icon size={13} aria-hidden="true" />
        </span>
        <h4 className="text-xs font-semibold text-[#192B3A]">{title}</h4>
      </div>

      <dl className="mt-2.5 space-y-2">
        {rows.map((row) => {
          const hasValue =
            row.value !== undefined &&
            row.value !== null &&
            String(row.value).trim() !== "";
          return (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-3 text-xs"
            >
              <dt className="shrink-0 text-[#65717C]">{row.label}</dt>
              <dd
                className={`min-w-0 truncate text-right transition-colors ${
                  hasValue
                    ? "font-semibold text-[#192B3A]"
                    : "font-normal text-[#65717C]/70"
                }`}
              >
                {hasValue ? row.value : "Not entered yet"}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
