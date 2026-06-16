import { useState } from "react";
import { motion } from "framer-motion";

import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  IndianRupee,
  GraduationCap,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";

export default function ParentQuickTuitionPage() {

  const navigate =
    useNavigate();

  const [
    loading,
    setLoading,
  ] = useState(false);

  const [
    formData,
    setFormData,
  ] = useState({
    subject: "",
    studentClass: "",
    board: "CBSE",
    teachingMode:
      "Offline",
    preferredTutorGender:
      "Any",
    fee: "",
    classesPerWeek: "",
    startDate: "",
    description: "",
  });

  const handleChange =
    (e) => {

      setFormData(
        (prev) => ({
          ...prev,
          [
            e.target.name
          ]:
            e.target.value,
        })
      );
    };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        await api.post(
          "/parents/quick-tuition",
          formData
        );

        toast.success(
          "Tuition posted successfully"
        );

        navigate(
          "/parent/dashboard/posts"
        );

      } catch (
        error
      ) {

        toast.error(
          error.response
            ?.data
            ?.message ||
            "Failed to post tuition"
        );

      } finally {

        setLoading(
          false
        );
      }
    };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-5">

      <div className="mx-auto max-w-3xl">

        {/* BACK */}
        <button
          onClick={() =>
            navigate(-1)
          }
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-slate-900"
        >
          <ArrowLeft
            size={18}
          />

          Back
        </button>

        <motion.div
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm"
        >

          {/* HEADER */}
          <div className="border-b border-slate-100 bg-gradient-to-r from-slate-950 to-slate-800 px-5 py-5 sm:px-7">

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">

                <GraduationCap
                  size={24}
                  className="text-white"
                />
              </div>

              <div>

                <h1 className="text-xl font-black text-white sm:text-2xl">
                  Post Tuition
                </h1>

                <p className="text-sm text-slate-300">
                  Add tuition details in
                  under a minute
                </p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <form
            onSubmit={
              handleSubmit
            }
            className="space-y-5 p-5 sm:p-6"
          >

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <Input
                icon={BookOpen}
                label="Subject"
                name="subject"
                value={
                  formData.subject
                }
                onChange={
                  handleChange
                }
                placeholder="Maths"
              />

              <Input
                label="Class"
                name="studentClass"
                value={
                  formData.studentClass
                }
                onChange={
                  handleChange
                }
                placeholder="Class 10"
              />

              <Select
                label="Board"
                name="board"
                value={
                  formData.board
                }
                onChange={
                  handleChange
                }
                options={[
                  "CBSE",
                  "ICSE",
                  "State Board",
                  "IB",
                ]}
              />

              <Select
                label="Mode"
                name="teachingMode"
                value={
                  formData.teachingMode
                }
                onChange={
                  handleChange
                }
                options={[
                  "Online",
                  "Offline",
                  "Hybrid",
                ]}
              />

              <Select
                label="Tutor Gender"
                name="preferredTutorGender"
                value={
                  formData
                    .preferredTutorGender
                }
                onChange={
                  handleChange
                }
                options={[
                  "Any",
                  "Male",
                  "Female",
                ]}
              />

              <Input
                icon={
                  IndianRupee
                }
                label="Monthly Fee"
                name="fee"
                type="number"
                value={
                  formData.fee
                }
                onChange={
                  handleChange
                }
                placeholder="5000"
              />

              <Input
                label="Classes / Week"
                name="classesPerWeek"
                type="number"
                value={
                  formData.classesPerWeek
                }
                onChange={
                  handleChange
                }
                placeholder="4"
              />

              <Input
                icon={
                  CalendarDays
                }
                label="Start Date"
                name="startDate"
                type="date"
                value={
                  formData.startDate
                }
                onChange={
                  handleChange
                }
              />
            </div>

            {/* DESCRIPTION */}
            <div>

              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description
              </label>

              <textarea
                rows={4}
                name="description"
                value={
                  formData.description
                }
                onChange={
                  handleChange
                }
                placeholder="Extra requirements..."
                className="w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-900 focus:bg-white"
              />
            </div>

            {/* BUTTON */}
            <div className="sticky bottom-0 bg-white pt-2">

              <button
                disabled={
                  loading
                }
                className="flex h-12 w-full items-center justify-center rounded-[20px] bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-70"
              >
                {loading
                  ? "Posting..."
                  : "Post Tuition"}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}

function Input({
  label,
  icon: Icon,
  ...props
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">

        {Icon && (
          <Icon
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}

        <input
          {...props}
          className={`h-12 w-full rounded-[20px] border border-slate-200 bg-slate-50 text-sm outline-none transition focus:border-slate-900 focus:bg-white ${
            Icon
              ? "pl-11 pr-4"
              : "px-4"
          }`}
        />
      </div>
    </div>
  );
}

function Select({
  label,
  options,
  ...props
}) {
  return (
    <div>

      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <select
        {...props}
        className="h-12 w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-slate-900 focus:bg-white"
      >
        {options.map(
          (option) => (
            <option
              key={option}
              value={option}
            >
              {option}
            </option>
          )
        )}
      </select>
    </div>
  );
}