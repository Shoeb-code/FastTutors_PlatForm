// src/modules/tutors/components/edit-profile/PricingForm.jsx

import { useState } from "react";
import {
  Wallet,
  IndianRupee,
  BadgeCheck,
} from "lucide-react";

export default function PricingForm() {
  const [pricing, setPricing] = useState({
    hourlyRate: "",
    monthlyRate: "",
    freeDemoClass: false,
  });

  const handleChange = (field, value) => {
    setPricing((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600">
          Pricing Settings
        </p>

        <h2 className="mt-2 text-2xl lg:text-3xl font-bold text-slate-900">
          Tuition Pricing
        </h2>

        <p className="mt-2 text-sm lg:text-base text-slate-500">
          Set your tuition fees to attract students and grow faster.
        </p>
      </div>

      <div className="space-y-5 lg:space-y-8">

        {/* Pricing Card */}
        <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6">

          <div className="mb-5 lg:mb-6 flex items-center gap-3">

            <div className="rounded-xl lg:rounded-2xl bg-emerald-100 p-2.5 lg:p-3">
              <Wallet
                className="text-emerald-600"
                size={20}
              />
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-slate-900">
                Pricing Details
              </h3>

              <p className="text-xs lg:text-sm text-slate-500">
                Set your tuition charges
              </p>
            </div>

          </div>

          {/* Hourly + Monthly in Same Row */}
          <div className="grid grid-cols-2 gap-3 lg:gap-5">

            {/* Hourly */}
            <div className="rounded-xl lg:rounded-[28px] border border-slate-200 bg-white p-3 lg:p-5">

              <div className="mb-3 lg:mb-4 flex items-center gap-2">
                <IndianRupee
                  className="text-blue-600"
                  size={18}
                />

                <span className="text-sm lg:text-base font-semibold text-slate-800">
                  Hourly
                </span>
              </div>

              <input
                type="number"
                placeholder="500"
                value={pricing.hourlyRate}
                onChange={(e) =>
                  handleChange(
                    "hourlyRate",
                    e.target.value
                  )
                }
                className="w-full rounded-xl lg:rounded-[20px] border border-slate-200 px-3 lg:px-5 py-2.5 lg:py-4 text-base lg:text-lg font-semibold outline-none transition focus:border-blue-500"
              />

              <p className="mt-2 text-xs lg:text-sm text-slate-500">
                Per hour
              </p>

            </div>

            {/* Monthly */}
            <div className="rounded-xl lg:rounded-[28px] border border-slate-200 bg-white p-3 lg:p-5">

              <div className="mb-3 lg:mb-4 flex items-center gap-2">
                <IndianRupee
                  className="text-emerald-600"
                  size={18}
                />

                <span className="text-sm lg:text-base font-semibold text-slate-800">
                  Monthly
                </span>
              </div>

              <input
                type="number"
                placeholder="4000"
                value={pricing.monthlyRate}
                onChange={(e) =>
                  handleChange(
                    "monthlyRate",
                    e.target.value
                  )
                }
                className="w-full rounded-xl lg:rounded-[20px] border border-slate-200 px-3 lg:px-5 py-2.5 lg:py-4 text-base lg:text-lg font-semibold outline-none transition focus:border-blue-500"
              />

              <p className="mt-2 text-xs lg:text-sm text-slate-500">
                Per month
              </p>

            </div>

          </div>

        </div>

        {/* Free Demo */}
        <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-gradient-to-br from-emerald-50 to-green-50 p-4 sm:p-5 lg:p-6">

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">

            <div className="flex gap-4">

              <div className="rounded-xl lg:rounded-2xl bg-white p-2.5 lg:p-3 shadow-sm">
                <BadgeCheck
                  className="text-emerald-600"
                  size={20}
                />
              </div>

              <div>

                <h3 className="text-base lg:text-lg font-bold text-slate-900">
                  Free Demo Class
                </h3>

                <p className="mt-1 text-sm lg:text-base text-slate-600">
                  Offer a free demo session to gain more student trust and improve conversions.
                </p>

              </div>

            </div>

            {/* Toggle */}
            <button
              onClick={() =>
                handleChange(
                  "freeDemoClass",
                  !pricing.freeDemoClass
                )
              }
              className={`relative h-8 w-16 rounded-full transition ${
                pricing.freeDemoClass
                  ? "bg-emerald-500"
                  : "bg-slate-300"
              }`}
            >
              <span
                className={`absolute top-1 h-6 w-6 rounded-full bg-white transition ${
                  pricing.freeDemoClass
                    ? "left-9"
                    : "left-1"
                }`}
              />
            </button>

          </div>

                    {pricing.freeDemoClass && (
            <div className="mt-5 rounded-xl lg:rounded-[24px] bg-white p-4 text-sm lg:text-base font-medium text-emerald-700 shadow-sm">
              🎉 Students will see
              <span className="font-semibold">
                {" "}Free Demo Available{" "}
              </span>
              on your profile.
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="rounded-2xl lg:rounded-[36px] bg-slate-900 p-4 sm:p-5 lg:p-6 text-white">

          <h3 className="text-base lg:text-lg font-bold">
            Pricing Preview
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:gap-4">

            {/* Hourly Preview */}
            <div className="rounded-xl lg:rounded-[24px] bg-white/10 p-3 lg:p-5">

              <p className="text-xs lg:text-sm text-slate-300">
                Hourly Fee
              </p>

              <h4 className="mt-2 text-xl lg:text-3xl font-bold">
                ₹{pricing.hourlyRate || 0}
              </h4>

            </div>

            {/* Monthly Preview */}
            <div className="rounded-xl lg:rounded-[24px] bg-white/10 p-3 lg:p-5">

              <p className="text-xs lg:text-sm text-slate-300">
                Monthly Fee
              </p>

              <h4 className="mt-2 text-xl lg:text-3xl font-bold">
                ₹{pricing.monthlyRate || 0}
              </h4>

            </div>

          </div>

          <div className="mt-5 rounded-xl lg:rounded-[24px] border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm lg:text-base text-slate-300">
                Free Demo
              </span>

              <span
                className={`rounded-full px-3 py-1 text-xs lg:text-sm font-semibold ${
                  pricing.freeDemoClass
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-slate-700 text-slate-300"
                }`}
              >
                {pricing.freeDemoClass
                  ? "Enabled"
                  : "Disabled"}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}