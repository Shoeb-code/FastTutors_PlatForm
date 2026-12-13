import { User, Mail, Phone } from "lucide-react";
import PostTuition3DIcon from "./PostTuition3DIcons";

function GrowingJourney3DIcon() {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      className="h-11 w-11 shrink-0"
    >
      <defs>
        <linearGradient
          id="pd-book-l"
          x1="10"
          y1="30"
          x2="28"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EAE4D8" />
        </linearGradient>
        <linearGradient
          id="pd-book-r"
          x1="28"
          y1="30"
          x2="46"
          y2="46"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FAF8F4" />
          <stop offset="1" stopColor="#DDD6C8" />
        </linearGradient>
        <linearGradient
          id="pd-leaf-l"
          x1="14"
          y1="14"
          x2="28"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#77AD8E" />
          <stop offset="1" stopColor="#3B7457" />
        </linearGradient>
        <linearGradient
          id="pd-leaf-r"
          x1="28"
          y1="11"
          x2="42"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DF8C6E" />
          <stop offset="1" stopColor="#B9684D" />
        </linearGradient>
      </defs>

      <rect
        x="4"
        y="4"
        width="48"
        height="48"
        rx="14"
        fill="#FFFFFF"
        stroke="#E6E2DA"
      />
      {/* Open Book Base */}
      <path d="M11 33L28 30V44L11 46V33Z" fill="#192B3A" />
      <path d="M45 33L28 30V44L45 46V33Z" fill="#2A4358" />
      <path d="M13 31.5L28 29V42L13 43.8V31.5Z" fill="url(#pd-book-l)" />
      <path d="M43 31.5L28 29V42L43 43.8V31.5Z" fill="url(#pd-book-r)" />
      {/* Growing Sprout Stem & Leaves */}
      <path
        d="M28 32V20"
        stroke="#192B3A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M28 25C22.5 25 18 21.5 18 16.2C23.5 16.2 28 19.6 28 25Z"
        fill="url(#pd-leaf-l)"
      />
      <path
        d="M28 22.5C28 17 32.5 13 38.5 13C38.5 18.8 33.8 22.5 28 22.5Z"
        fill="url(#pd-leaf-r)"
      />
    </svg>
  );
}

export default function ParentDetailsStep({
  formData,
  updateFormData,
  errors = {},
}) {
  return (
    <div className="space-y-6">
      {/* Enhanced Section Header */}
      <div className="flex flex-col gap-4 border-b border-[#E6E2DA] pb-5 sm:flex-row sm:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-1 shadow-[0_10px_22px_-12px_rgba(25,43,58,0.16)] sm:h-16 sm:w-16">
          <PostTuition3DIcon
            iconKey="parent"
            className="h-11 w-11 sm:h-12 sm:w-12"
          />
        </div>

        <div className="min-w-0">
          <h3 className="text-lg font-semibold tracking-tight text-[#192B3A] sm:text-xl">
            Parent Details
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-[#65717C]">
            A few details to help us connect your learning requirements with the
            right tutors.
          </p>
        </div>
      </div>

      {/* Grouped Parent Form Container */}
      <div className="overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-[0_10px_28px_-20px_rgba(25,43,58,0.12)]">
        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div className="sm:col-span-2">
              <label
                htmlFor="parent-name-input"
                className="mb-1.5 block text-sm font-medium text-[#192B3A]"
              >
                Full Name <span className="text-[#B9684D]">*</span>
              </label>
              <div className="relative">
                <User
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
                />
                <input
                  id="parent-name-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter parent or guardian full name"
                  aria-invalid={Boolean(errors.parentName)}
                  aria-describedby="parent-name-helper"
                  value={formData.parentName || ""}
                  onChange={(e) => updateFormData("parentName", e.target.value)}
                  className={`min-h-[48px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors placeholder:text-[#65717C]/65 sm:text-sm ${
                    errors.parentName
                      ? "border-rose-500 ring-2 ring-rose-500/10"
                      : "border-[#E6E2DA] hover:border-[#192B3A]/35 focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
                  }`}
                />
              </div>
              {errors.parentName ? (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.parentName}
                </p>
              ) : (
                <p
                  id="parent-name-helper"
                  className="mt-1.5 text-xs text-[#65717C]"
                >
                  Enter the name of the parent or guardian.
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="parent-email-input"
                className="mb-1.5 block text-sm font-medium text-[#192B3A]"
              >
                Email Address <span className="text-[#B9684D]">*</span>
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
                />
                <input
                  id="parent-email-input"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby="parent-email-helper"
                  value={formData.email || ""}
                  onChange={(e) => updateFormData("email", e.target.value)}
                  className={`min-h-[48px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors placeholder:text-[#65717C]/65 sm:text-sm ${
                    errors.email
                      ? "border-rose-500 ring-2 ring-rose-500/10"
                      : "border-[#E6E2DA] hover:border-[#192B3A]/35 focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
                  }`}
                />
              </div>
              {errors.email ? (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.email}
                </p>
              ) : (
                <p
                  id="parent-email-helper"
                  className="mt-1.5 text-xs text-[#65717C]"
                >
                  Enter a valid email address.
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="parent-phone-input"
                className="mb-1.5 block text-sm font-medium text-[#192B3A]"
              >
                Phone Number <span className="text-[#B9684D]">*</span>
              </label>
              <div className="relative">
                <Phone
                  size={16}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
                />
                <input
                  id="parent-phone-input"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby="parent-phone-helper"
                  value={formData.phone || ""}
                  onChange={(e) =>
                    updateFormData(
                      "phone",
                      e.target.value.replace(/\D/g, "").slice(0, 10)
                    )
                  }
                  className={`min-h-[48px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors tabular-nums placeholder:text-[#65717C]/65 sm:text-sm ${
                    errors.phone
                      ? "border-rose-500 ring-2 ring-rose-500/10"
                      : "border-[#E6E2DA] hover:border-[#192B3A]/35 focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
                  }`}
                />
              </div>
              {errors.phone ? (
                <p className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.phone}
                </p>
              ) : (
                <p
                  id="parent-phone-helper"
                  className="mt-1.5 text-xs text-[#65717C]"
                >
                  Enter your contact number.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Motivational Footer inside Parent Details Box */}
        <div className="flex flex-col gap-3.5 border-t border-[#E6E2DA] bg-[#F7F5F0] px-4 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5">
          <GrowingJourney3DIcon />

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-3.5 w-[2.5px] shrink-0 rounded-full bg-[#B9684D]"
              />
              <p className="text-sm font-semibold text-[#192B3A] sm:text-[15px]">
                Every great learning journey begins with a caring first step.
              </p>
            </div>
            <p className="mt-1 pl-[10.5px] text-xs leading-relaxed text-[#65717C] sm:text-[13px]">
              Your effort today can open doors to a brighter tomorrow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
