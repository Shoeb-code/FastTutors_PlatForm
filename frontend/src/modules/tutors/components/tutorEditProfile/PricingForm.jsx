// src/modules/tutors/components/edit-profile/PricingForm.jsx

import { useState } from "react";
import {
  Wallet,
  IndianRupee,
  BadgeCheck,
} from "lucide-react";

export default function PricingForm() {
  const [pricing,
    setPricing,
  ] = useState({
    hourlyRate: "",
    monthlyRate:
      "",
    freeDemoClass:
      false,
  });

  const handleChange = (
    field,
    value
  ) => {
    setPricing(
      (
        prev
      ) => ({
        ...prev,
        [field]:
          value,
      })
    );
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Pricing Settings
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Tuition Pricing
        </h2>

        <p className="mt-2 text-slate-500">
          Set your tuition
          fees to attract
          students and grow
          faster.
        </p>
      </div>

      <div className="space-y-8">

        {/* Pricing Card */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 p-3">
              <Wallet
                className="text-emerald-600"
                size={22}
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Pricing Details
              </h3>

              <p className="text-sm text-slate-500">
                Set your tuition
                charges
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* Hourly Rate */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-5">

              <div className="mb-4 flex items-center gap-2">
                <IndianRupee
                  className="text-blue-600"
                  size={18}
                />

                <span className="font-semibold text-slate-800">
                  Hourly Rate
                </span>
              </div>

              <input
                type="number"
                placeholder="e.g. 500"
                value={
                  pricing.hourlyRate
                }
                onChange={(
                  e
                ) =>
                  handleChange(
                    "hourlyRate",
                    e
                      .target
                      .value
                  )
                }
                className="w-full rounded-[20px] border border-slate-200 px-5 py-4 text-lg font-semibold outline-none transition focus:border-blue-500"
              />

              <p className="mt-3 text-sm text-slate-500">
                Charge per hour
              </p>
            </div>

            {/* Monthly Rate */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-5">

              <div className="mb-4 flex items-center gap-2">
                <IndianRupee
                  className="text-emerald-600"
                  size={18}
                />

                <span className="font-semibold text-slate-800">
                  Monthly Rate
                </span>
              </div>

              <input
                type="number"
                placeholder="e.g. 4000"
                value={
                  pricing.monthlyRate
                }
                onChange={(
                  e
                ) =>
                  handleChange(
                    "monthlyRate",
                    e
                      .target
                      .value
                  )
                }
                className="w-full rounded-[20px] border border-slate-200 px-5 py-4 text-lg font-semibold outline-none transition focus:border-blue-500"
              />

              <p className="mt-3 text-sm text-slate-500">
                Monthly tuition
                package
              </p>
            </div>
          </div>
        </div>

        {/* Free Demo */}
        <div className="rounded-[36px] border border-slate-200 bg-gradient-to-br from-emerald-50 to-green-50 p-6">

          <div className="flex items-start justify-between gap-5">

            <div className="flex gap-4">
              <div className="rounded-2xl bg-white p-3 shadow-sm">
                <BadgeCheck
                  className="text-emerald-600"
                  size={22}
                />
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Free Demo Class
                </h3>

                <p className="mt-1 text-slate-600">
                  Offer a free demo
                  session to gain
                  more student
                  trust and improve
                  conversion.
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
            <div className="mt-5 rounded-[24px] bg-white p-4 text-sm font-medium text-emerald-700 shadow-sm">
              🎉 Students will see
              "Free Demo Available"
              on your profile.
            </div>
          )}
        </div>

        {/* Preview */}
        <div className="rounded-[36px] bg-slate-900 p-6 text-white">

          <h3 className="text-lg font-bold">
            Pricing Preview
          </h3>

          <div className="mt-5 grid gap-4 md:grid-cols-2">

            <div className="rounded-[24px] bg-white/10 p-5">
              <p className="text-slate-300">
                Hourly Fee
              </p>

              <h4 className="mt-2 text-3xl font-bold">
                ₹
                {pricing.hourlyRate ||
                  0}
              </h4>
            </div>

            <div className="rounded-[24px] bg-white/10 p-5">
              <p className="text-slate-300">
                Monthly Fee
              </p>

              <h4 className="mt-2 text-3xl font-bold">
                ₹
                {pricing.monthlyRate ||
                  0}
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}