import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import PostTuitionHero from "../components/postTuition/PostTuitionHero";
import StepProgress from "../components/postTuition/StepProgress";
import StepNavigation from "../components/postTuition/StepNavigation";

import ParentDetailsStep from "../components/postTuition/ParentDetailsStep";
import StudentDetailsStep from "../components/postTuition/StudentDetailsStep";
import TutorPreferenceStep from "../components/postTuition/TutorPreferenceStep";
// import ScheduleStep from "../components/postTuition/ScheduleStep";
import AddressStep from "../components/postTuition/AddressStep";
import BudgetStep from "../components/postTuition/BudgetStep";
import OtpVerificationStep from "../components/postTuition/OtpVerificationStep";

import { GraduationCap, BookOpen, UserCheck,  MapPin, Wallet, ShieldCheck } from "lucide-react";
import { sendParentOtp, verifyParentOtp } from "../services/parentApi";
import { useAuth } from "../../../context/AuthContext";

export default function PostTuitionPage() {
 const { loginParent } = useAuth();

 const validateCurrentStep = () => {
  const newErrors = {};

  const requiredFields = {
    1: ["parentName", "phone", "email"],
    2: ["classLevel", "board", "subject", "numberOfStudents"],
    3: ["preferredTutorGender", "teachingMode", "experienceRequired"],
    //4: ["classesPerWeek", "preferredTime", "startDate"],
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

  // Email validation
  if (
    formData.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
  ) {
    newErrors.email = "Enter a valid email address";
  }

  // Phone validation
  if (
    formData.phone &&
    !/^[6-9]\d{9}$/.test(formData.phone)
  ) {
    newErrors.phone = "Enter a valid 10-digit phone number";
  }

  // Pincode validation
  if (
    formData.pincode &&
    !/^\d{6}$/.test(formData.pincode)
  ) {
    newErrors.pincode = "Enter a valid 6-digit pincode";
  }

  // OTP validation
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



  const navigate = useNavigate();
  const formTopRef = useRef(null);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const totalSteps = 6;

 const [formData, setFormData] = useState({
  parentName: "", phone: "", email: "",

  classLevel: "",
  board: "",
  subject: "",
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
});

  const stepTitles = [
    { title: "Parent Details", icon: UserCheck },
    { title: "Student Details", icon: GraduationCap },
    { title: "Tutor Preference", icon: BookOpen },
    //{ title: "Schedule", icon: CalendarDays },
    { title: "Address", icon: MapPin },
    { title: "Budget", icon: Wallet },
    { title: "Verify OTP", icon: ShieldCheck },
  ];

  const updateFormData = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const nextStep = async () => {
  if (!validateCurrentStep()) {
    return;
  }

  if (currentStep === 5) {
    try {
      setIsLoading(true);
      await sendParentOtp(formData);

      toast.success("OTP sent successfully");

      setCurrentStep(6);
    } catch (error) {
      toast.error( error?.response?.data?.message ||  error?.message || "Failed to send OTP");
    } finally {
      setIsLoading(false);
    }

    return;
  }

  if (currentStep === 6) {
    await handleVerifyOtp();
    return;
  }

  if (currentStep < totalSteps) {
    setCurrentStep((prev) => prev + 1);
  }
};

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      setIsLoading(true);
      const response = await verifyParentOtp({email:formData.email,otp:formData.otp});
      if (response?.parent) {
        loginParent(response.parent);
      }
      toast.success(response.message || "Tuition requirements posted successfully");
      navigate("/parent/mytuition");
    } catch (error) {
      toast.error( error?.response?.data?.message || error?.message 
        || "Invalid validation token provided");
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1: return <ParentDetailsStep formData={formData} updateFormData={updateFormData}  errors={errors}/>;
      case 2: return <StudentDetailsStep formData={formData} updateFormData={updateFormData}  errors={errors}/>;
      case 3: return <TutorPreferenceStep formData={formData} updateFormData={updateFormData} errors={errors} />;
      // case 4: return <ScheduleStep formData={formData} updateFormData={updateFormData}  errors={errors}/>;
      case 4: return <AddressStep formData={formData} updateFormData={updateFormData}  errors={errors}/>;
      case 5: return <BudgetStep formData={formData} updateFormData={updateFormData}  errors={errors} />;
      case 6: return <OtpVerificationStep formData={formData} updateFormData={updateFormData} errors={errors} />;
      default: return null;
    }
  };

  useEffect(() => {
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [currentStep]);

  const CurrentIcon = stepTitles[currentStep - 1].icon;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <PostTuitionHero />

      <div className="mx-auto max-w-[1440px] px-4 py-4 sm:py-8 md:px-6 lg:px-8">
        
        {/* STEPPER METRIC PROGRESS BAR */}
        <StepProgress
          currentStep={currentStep}
          totalSteps={totalSteps}
          stepTitles={stepTitles}
        />

        <div ref={formTopRef} className="mt-4 sm:mt-8 grid gap-4 xl:grid-cols-[1fr_340px] items-start">
          
          {/* PRIMARY STEP INTERACTION PANEL */}
          <motion.div layout className="overflow-hidden rounded-2xl sm:rounded-[28px] border border-slate-200 bg-white shadow-sm">
            
            {/* CONTAINER DENSE HEADER */}
            <div className="border-b border-slate-100 p-4 sm:p-6 md:p-8">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <CurrentIcon size={18} className="sm:size-[22px]" />
                </div>
                <div>
                  <p className="text-[12px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Step {currentStep} of {totalSteps}
                  </p>
                  <h2 className="text-base sm:text-xl font-black text-slate-900 tracking-tight">
                    {stepTitles[currentStep - 1].title}
                  </h2>
                </div>
              </div>
            </div>

            {/* DYNAMIC COMPONENT TRANSITION FRAME */}
            <div className="p-4 sm:p-6 md:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                >
                  {renderStep()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ACTION TRIGGERS BAR */}
            <StepNavigation
              currentStep={currentStep}
              totalSteps={totalSteps}
              nextStep={nextStep}
              prevStep={prevStep}
              isLoading={isLoading}
            />
          </motion.div>

          {/* SIDEBAR PREVIEW DASHBOARD */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:sticky xl:top-6"
          >
            <div className="overflow-hidden rounded-2xl sm:rounded-[24px] border border-slate-200 bg-white shadow-sm">
              <div className="bg-slate-900 p-4 sm:p-5 text-white">
                <h3 className="text-[17px] sm:text-[21px] sm:text-base font-black tracking-tight">Tuition Summary</h3>
                <p className="text-[15px] sm:text-[17px] text-slate-400 mt-0.5">Live confirmation parameter preview</p>
              </div>

              <div className="divide-y divide-slate-100 px-4 sm:px-5">
                <SummaryItem label="Class" value={formData.classLevel} />
                <SummaryItem label="Board" value={formData.board} />
                <SummaryItem label="Subject" value={formData.subject} />
                <SummaryItem label="Preferred Gender" value={formData.preferredTutorGender} />
                <SummaryItem label="Teaching Mode" value={formData.teachingMode} />
                {/* <SummaryItem label="Classes / Week" value={formData.classesPerWeek} /> */}
                <SummaryItem label="Proposed Budget" value={formData.fee ? `₹${formData.fee}` : ""} />
                <SummaryItem 
                  label="Target Area" 
                  value={formData.city || formData.state ? `${formData.city}${formData.city && formData.state ? ", " : ""}${formData.state}` : ""} 
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }) {
  return (
    <div className="flex items-center justify-between py-3 text-[11px] sm:text-xs">
      <span className="font-medium text-[14px] sm:text-[15px] text-slate-500">{label}</span>
      <span className="max-w-[180px] text-[14px] sm:text-[15px] text-right font-bold text-slate-800 truncate capitalize">
        {value || "Not selected"}
      </span>
    </div>
  );
}