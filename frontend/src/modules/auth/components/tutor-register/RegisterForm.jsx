// src/modules/auth/components/RegisterForm.jsx

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
} from "lucide-react";

import { useAuth } from "../../../../context/AuthContext";
import AuthInput from "./AuthInput";
import AuthAlert from "./AuthAlert";
import { Navigate, useNavigate } from "react-router-dom";

const RegisterForm = ({

  setStep,
  setEmail,
}) => {

  const {
    registerUser,
    loading,
  } = useAuth();
 
  const navigate =useNavigate();
  /* ---------------- STATE ---------------- */

  const [
    showPassword,
    setShowPassword,
  ] = useState(false);

  const [
    errorMessage,
    setErrorMessage,
  ] = useState("");

  const [
    formData,
    setFormData,
  ] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  /* ---------------- HANDLE CHANGE ---------------- */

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
        setErrorMessage("");

        if (
          !formData.name ||
          !formData.email ||
          !formData.phone ||
          !formData.password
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

        await registerUser({
          ...formData,
          role: "tutor",
        });

        setEmail(
          formData.email
        );

        setStep("otp");

      } catch (
        error
      ) {
        setErrorMessage(
          error.message ||
            "Something went wrong"
        );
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
        duration: 0.5,
      }}
    >

      {/* HEADER */}
      <motion.div
        initial={{
          opacity: 0,
          y: 10,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="mb-8"
      >

        <h2 className="text-4xl font-black tracking-tight text-slate-900">
          Create Tutor Account
        </h2>

        <p className="mt-2 text-slate-500">
          Start your teaching
          journey today
        </p>
      </motion.div>

      {/* FORM */}
      <form
        onSubmit={
          handleSubmit
        }
        className="space-y-5"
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
          >
            <AuthAlert
              type="error"
              message={
                errorMessage
              }
            />
          </motion.div>
        )}

        {/* INPUTS */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.1,
          }}
        >
          <AuthInput
            icon={
              <User
                size={20}
              />
            }
            placeholder="Full Name"
            name="name"
            value={
              formData.name
            }
            onChange={
              handleChange
            }
          />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.15,
          }}
        >
          <AuthInput
            icon={
              <Mail
                size={20}
              />
            }
            placeholder="Email Address"
            type="email"
            name="email"
            value={
              formData.email
            }
            onChange={
              handleChange
            }
          />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
        >
          <AuthInput
            icon={
              <Phone
                size={20}
              />
            }
            placeholder="Phone Number"
            name="phone"
            value={
              formData.phone
            }
            onChange={
              handleChange
            }
          />
        </motion.div>

        {/* PASSWORD */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.25,
          }}
          className="
            flex
            items-center
            rounded-2xl
            border
            border-slate-200
            bg-white
            px-4
            py-4
            shadow-sm
            transition-all
            focus-within:border-black
            focus-within:shadow-md
          "
        >

          <div className="mr-3 text-slate-400">
            <Lock
              size={20}
            />
          </div>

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
            placeholder="Password"
            autoComplete="off"
            className="w-full bg-transparent text-black outline-none"
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
            className="text-slate-500 transition hover:text-black"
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
        </motion.div>

        {/* TERMS */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.3,
          }}
          className="
            flex
            items-start
            gap-3
            rounded-2xl
            border
            border-slate-200
            bg-slate-50
            p-4
            transition
            hover:border-slate-300
          "
        >

          <input
            type="checkbox"
            required
            id="terms"
            className="
              mt-1
              h-5
              w-5
              cursor-pointer
              accent-black
            "
          />

          <label
            htmlFor="terms"
            className="
              text-sm
              leading-6
              text-slate-600
            "
          >
            I agree to{" "}

            <a
              href="/terms-and-conditions"
              className="font-semibold text-black underline underline-offset-4"
            >
              Terms &
              Conditions
            </a>{" "}

            and{" "}

            <a
              href="/privacy-policy"
              className="font-semibold text-black underline underline-offset-4"
            >
              Privacy
              Policy
            </a>
          </label>
        </motion.div>

        {/* BUTTON */}
        <motion.button
          whileHover={{
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.98,
          }}
          type="submit"
          disabled={loading}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-2
            rounded-2xl
            bg-black
            py-4
            text-lg
            font-semibold
            text-white
            transition-all
            hover:bg-slate-900
            disabled:cursor-not-allowed
            disabled:opacity-70
          "
        >

          {loading ? (
            "Sending OTP..."
          ) : (
            <>
              Continue with OTP

              <ArrowRight
                size={20}
              />
            </>
          )}
        </motion.button>
      </form>

      {/* LOGIN */}
      <motion.p
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 0.5,
        }}
        className="mt-8 text-center text-slate-500"
      >
        Already have an
        account?

        <span onClick={()=> navigate('/login')}
         className="ml-2 cursor-pointer font-semibold text-black transition hover:underline">
          Login
        </span>
      </motion.p>
    </motion.div>
  );
};

export default RegisterForm;