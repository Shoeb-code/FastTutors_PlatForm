// src/modules/auth/components/RegisterForm.jsx

import { useState } from "react";
import { useAuth } from "../../../../context/AuthContext";
import AuthInput from "./AuthInput";
import AuthAlert from "./AuthAlert";
import {User,Mail,Phone,Lock,ArrowRight, Eye,EyeOff,} from "lucide-react";

const RegisterForm = ({setStep,setEmail,}) => {
const { registerUser, loading } = useAuth();
  /* ---------------- STATE ---------------- */
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] =useState("");
  const [formData, setFormData] =useState({
      name: "",
      email: "",
      phone: "",
      password: "",
    });

  /* ---------------- HANDLE CHANGE ---------------- */

  const handleChange = (e) => { 
    setFormData({ ...formData,[e.target.name]: e.target.value,});
  };

  /* ---------------- HANDLE SUBMIT ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setErrorMessage("");
      /* ---------------- VALIDATION ---------------- */
      if ( !formData.name || !formData.email || !formData.phone || !formData.password) {
        return setErrorMessage( "All fields are required");
      }

      if (formData.password.length < 6) {
        return setErrorMessage(
          "Password must be at least 6 characters"
        );
      }

      /* ---------------- REGISTER USER ---------------- */

      await registerUser({...formData,role: "tutor",});

      /* ---------------- NEXT STEP ---------------- */
      setEmail(formData.email);
      setStep("otp");
    } catch (error) {

      setErrorMessage( error.message ||"Something went wrong");
    }
  };

  return (
    <>
      {/* HEADER */}
      <div className="mb-8">

        <h2 className="text-4xl font-bold text-slate-900">
          Create Tutor Account
        </h2>
        <p className=" text-slate-500 mt-2 ">
          Start your teaching journey today
        </p>
      </div>

      {/* FORM */}

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* ERROR */}

        {
          errorMessage && (
            <AuthAlert
              type="error"
              message={errorMessage}
            />
          )
        }

        {/* NAME */}

        <AuthInput
          icon={<User size={20} />}
          placeholder="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        {/* EMAIL */}

        <AuthInput
          icon={<Mail size={20} />}
          placeholder="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        {/* PHONE */}

        <AuthInput
          icon={<Phone size={20} />}
          placeholder="Phone Number"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        {/* PASSWORD */}

        <div className="
          flex
          items-center
          border
          border-slate-200
          rounded-2xl
          px-4
          py-4
        ">

          <div className="
            text-slate-400
            mr-3
          ">
            <Lock size={20} />
          </div>

          <input
            type={
              showPassword
                ? "text"
                : "password"
            }
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            autoComplete="off"
            className=" w-full  outline-none text-black bg-transparent "
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(
                !showPassword
              )
            }
          >
            {
              showPassword
                ? <EyeOff size={20} />
                : <Eye size={20} />
            }
          </button>
        </div>

        {/* TERMS */}

        <div className="flex  items-start  gap-3 ">

          <input
            type="checkbox"
            required
            className="mt-1 accent-black"
          />

          <p className="
            text-sm
            text-slate-500
          ">
            I agree to Terms &
            Conditions and Privacy Policy
          </p>
        </div>

        {/* BUTTON */}

        <button
          type="submit"
          disabled={loading}
          className=" w-full bg-black text-white  py-4 rounded-2xl font-semibold text-lg  flex items-center  justify-center  gap-2 hover:opacity-90 transition-all  disabled:opacity-70 disabled:cursor-not-allowed "
        >

          {
            loading
              ? "Sending OTP..."
              : (
                <>
                  Continue with OTP
                  <ArrowRight size={20} />
                </>
              )
          }

        </button>
      </form>

      {/* LOGIN */}

      <p className=" text-center text-slate-500 mt-8">
        Already have an account?

        <span className=" text-black font-semibold ml-2 cursor-pointer ">
          Login
        </span>
      </p>
    </>
  );
};

export default RegisterForm;