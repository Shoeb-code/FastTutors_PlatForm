// src/modules/auth/components/login/CreateNewPassword.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import toast from "react-hot-toast";

import {resetPasswordApi,} from "../../api/authApi";

const CreateNewPassword = ({
  email,
  setStep,
}) => {

  const [loading, setLoading] =
    useState(false);

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [
    formData,
    setFormData,
  ] = useState({
    password: "",
    confirmPassword:
      "",
  });

  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");

  /* ---------------- CHANGE ---------------- */

  const handleChange = (
    e
  ) => {

    setFormData({
      ...formData,

      [e.target.name]:
        e.target.value,
    });
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);
        setErrorMessage(
          ""
        );

        // validation
        if (
          !formData.password ||
          !formData.confirmPassword
        ) {
          return setErrorMessage(
            "All fields are required"
          );
        }

        if (
          formData.password
            .length < 6
        ) {
          return setErrorMessage(
            "Password must be at least 6 characters"
          );
        }

        if (
          formData.password !==
          formData.confirmPassword
        ) {
          return setErrorMessage(
            "Passwords do not match"
          );
        }

        const response =
          await resetPasswordApi(
            {
              email,
              password:
                formData.password,
            }
          );

        toast.success(
          response.message ||
            "Password updated successfully"
        );

        // back to login
        setStep(
          "login"
        );

      } catch (
        error
      ) {

        const message =
          error.response
            ?.data
            ?.message ||
          error.message ||
          "Something went wrong";

        setErrorMessage(
          message
        );

        toast.error(
          message
        );

      } finally {
        setLoading(false);
      }
    };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration:
          0.4,
      }}
      className="w-full max-w-md"
    >

      {/* HEADER */}
      <div className="mb-8 text-center">

        <motion.div
          initial={{
            scale: 0.8,
            opacity: 0,
          }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-black text-white shadow-lg"
        >
          <ShieldCheck
            size={34}
          />
        </motion.div>

        <h2 className="text-4xl font-bold text-slate-900">
          Create New Password
        </h2>

        <p className="mt-3 text-slate-500">
          Set a strong password
          for your account
        </p>
      </div>

      {/* CARD */}
      <div className="rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.06)]">

        <form
          onSubmit={
            handleSubmit
          }
          className="space-y-5 text-black"
        >

          {/* ERROR */}
          {errorMessage && (
            <motion.div
              initial={{
                opacity: 0,
                y: -10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
            >
              {
                errorMessage
              }
            </motion.div>
          )}

          {/* PASSWORD */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              New Password
            </label>

            <div className="relative">

              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
                placeholder="Enter new password"
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-12 outline-none transition focus:border-black focus:bg-white"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? (
                  <EyeOff
                    size={20}
                  />
                ) : (
                  <Eye
                    size={20}
                  />
                )}
              </button>
            </div>
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Confirm Password
            </label>

            <div className="relative">

              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                name="confirmPassword"
                value={
                  formData.confirmPassword
                }
                onChange={
                  handleChange
                }
                placeholder="Confirm password"
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-12 outline-none transition focus:border-black focus:bg-white"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showConfirmPassword ? (
                  <EyeOff
                    size={20}
                  />
                ) : (
                  <Eye
                    size={20}
                  />
                )}
              </button>
            </div>
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{
              scale:
                1.01,
            }}
            whileTap={{
              scale:
                0.98,
            }}
            disabled={loading}
            type="submit"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-black font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >

            {loading ? (
              "Updating..."
            ) : (
              <>
                Update Password

                <ArrowRight
                  size={18}
                />
              </>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
}
export default CreateNewPassword;