import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import PostTuitionHero from "../components/postTuition/PostTuitionHero";
import StepProgress from "../components/postTuition/StepProgress";
import StepNavigation from "../components/postTuition/StepNavigation";

import ParentDetailsStep from "../components/postTuition/ParentDetailsStep";
import StudentDetailsStep from "../components/postTuition/StudentDetailsStep";
import TutorPreferenceStep from "../components/postTuition/TutorPreferenceStep";
import ScheduleStep from "../components/postTuition/ScheduleStep";
import AddressStep from "../components/postTuition/AddressStep";
import BudgetStep from "../components/postTuition/BudgetStep";
import OtpVerificationStep from "../components/postTuition/OtpVerificationStep";

import {
  GraduationCap, BookOpen,UserCheck,CalendarDays,MapPin,
  Wallet,ShieldCheck, } from "lucide-react";
import { sendParentOtp, verifyParentOtp } from "../services/parentApi";
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

export default function PostTuitionPage() {

  const navigate = useNavigate();

    const formTopRef = useRef(null);
    const [currentStep, setCurrentStep] = useState(1);
    const [isSendingOtp,setIsSendingOtp] = useState(false);
    const [isVerifyingOtp,setIsVerifyingOtp] = useState(false);

    const totalSteps = 7;
    const [formData, setFormData] =useState({
      parentName: "", phone: "",email: "",
      classLevel: "", board: "", subject: "", numberOfStudents: 1,
      preferredTutorGender:"any", teachingMode:"offline",experienceRequired:"",
      classesPerWeek:"",preferredTime:"", startDate: "", country:"India",
      state: "",city: "",area: "",address: "",pincode: "",
      fee: "",isNegotiable:true,
      description:"",otp: "",
    });

  const stepTitles = [
    {
      title:"Parent Details",
      icon:UserCheck,
    },
    {
      title:"Student Details",
      icon:GraduationCap,
    },
    {
      title:"Tutor Preference",
      icon:BookOpen,
    },
    {
      title:"Schedule",
      icon:CalendarDays,
    },
    {
      title:"Address",
      icon:MapPin,
    },
    {
      title:"Budget",
      icon:Wallet,
    },
    {
      title:"Verify OTP",
      icon:ShieldCheck,
    },
  ];

  const updateFormData = (field, value) => {
      setFormData((prev) => ({...prev,[field]:value,}));

    };

  const nextStep = async () => {
    if( currentStep === 6){
      try {
           setIsSendingOtp(true);
           await sendParentOtp(formData);
           toast.success("OTP sent successfully");

      } catch (error) {
        toast.error(error.message ||"Failed to send OTP");
        return; 
      } finally {
        setIsSendingOtp(false);
      }
    }

    if ( currentStep === 7 ) {
      return await handleVerifyOtp();
    }

    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if ( currentStep > 1 ) {
      setCurrentStep((prev) => prev - 1);
    }
  };


  const handleVerifyOtp = async () => {
    try {
      setIsVerifyingOtp(true);
      const response = await verifyParentOtp(formData.email,formData.otp);
      toast.success( response.message ||"Tuition posted successfully");
      console.log(response);

         
      navigate("/parent/mytuition")

    } catch (error) {
      toast.error(error.message ||"Invalid OTP");

    } finally {
       setIsVerifyingOtp(false);
    }
  };

  const renderStep = () => {
      switch (currentStep) {
        case 1:
          return (
            <ParentDetailsStep
              formData={ formData }
              updateFormData={updateFormData}
            />
          );

        case 2:
          return (
            <StudentDetailsStep
              formData={formData}
              updateFormData={updateFormData}
            />
          );

        case 3:
          return (
            <TutorPreferenceStep
              formData={formData}
              updateFormData={updateFormData}
            />
          );

        case 4:
          return (
            <ScheduleStep
              formData={formData}
              updateFormData={updateFormData}
            />
          );

        case 5:
          return (
            <AddressStep
              formData={formData}
              updateFormData={ updateFormData }
            />
          );

        case 6:
          return (
            <BudgetStep
              formData={formData }
              updateFormData={updateFormData}
            />
          );

        case 7:
          return (
            <OtpVerificationStep 
             formData={formData}
              updateFormData={updateFormData}
            />
          );

        default:
          return null;
      }
    };

    useEffect(() => {
      formTopRef.current?.scrollIntoView({behavior:"smooth",block:"start",});
    }, [currentStep]);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* HERO */}
      <PostTuitionHero />

      <div className="mx-auto max-w-[1550px] px-4 py-8 md:px-8 lg:px-10">

        {/* STEP PROGRESS */}
        <StepProgress
         currentStep={ currentStep}
          totalSteps={totalSteps}
          stepTitles={ stepTitles }
        />

        <div
         ref={formTopRef}
         className="mt-8 grid gap-8 xl:grid-cols-[1fr_360px]">

          {/* LEFT FORM */}
          <motion.div
            layout
            className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
          >

            {/* HEADER */}
            <div className="border-b border-slate-100 p-6 md:p-8">

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-slate-900 text-white">

                  {(() => {
                    const Icon = stepTitles[currentStep -1].icon;
                    return ( <Icon size={ 24 }/> ); })()}
                </div>

                <div>

                  <p className="text-sm font-medium text-slate-500">
                    Step{" "} { currentStep }{" "} of{" "} { totalSteps }
                  </p>

                  <h2 className="text-2xl font-black text-slate-900">
                    { stepTitles[currentStep - 1].title }
                  </h2>
                </div>
              </div>
            </div>

            {/* STEP CONTENT */}
            <div className="p-5 md:p-8">

              <AnimatePresence mode="wait">

                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 30,}}
                  animate={{opacity: 1, x: 0,}}
                  exit={{ opacity: 0, x: -30, }}
                  transition={{duration:0.25, }}
                >
                  {renderStep()}
                </motion.div>

              </AnimatePresence>
            </div>

            {/* NAVIGATION */}
            <StepNavigation
              currentStep={currentStep}
              totalSteps={totalSteps}
              nextStep={ nextStep}
              prevStep={ prevStep }
              isLoading={isSendingOtp || isVerifyingOtp }
            />
          </motion.div>

          {/* RIGHT SUMMARY */}
          <motion.div
            initial={{ opacity: 0,x: 30,}}
            animate={{ opacity: 1,x: 0, }}
            className="xl:sticky xl:top-6 xl:h-fit"
          >

            <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]">

              {/* HEADER */}
              <div className="bg-slate-900 p-6 text-white">

                <h3 className="text-2xl font-black">
                  Tuition Summary
                </h3>

                <p className="mt-2 text-slate-300">
                  Your tuition requirement preview.
                </p>
              </div>

              {/* CONTENT */}
              <div className="space-y-5 p-6">

                <SummaryItem
                  label="Class"
                  value={formData.classLevel}
                  />
                <SummaryItem
                  label="Board"
                  value={formData.board }
                />
                <SummaryItem
                  label="Subject"
                  value={ formData.subject }
                />
                <SummaryItem
                  label="Tutor Gender"
                  value={ formData.preferredTutorGender}
                />
                <SummaryItem
                  label="Mode"
                  value={formData.teachingMode}
                />
                <SummaryItem
                  label="Classes / Week"
                  value={formData.classesPerWeek}
                />
                <SummaryItem
                  label="Fee"
                  value={formData.fee?`₹${formData.fee}`: ""}
                />

                <SummaryItem
                  label="Location"
                  value={`${formData.city} ${formData.state}`}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function SummaryItem({label,value,}) {

  return (
    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
      <span className="font-medium text-slate-500">{label}</span>
      <span className="max-w-[170px] text-right font-semibold text-slate-900">
        {value ||"Not selected"}
      </span>
    </div>
  );
}