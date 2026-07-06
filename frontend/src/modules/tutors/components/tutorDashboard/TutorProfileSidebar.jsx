// src/modules/tutors/components/TutorProfileSidebar.jsx

import {
  BadgeCheck,
  Pencil,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
  Clock3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TutorProfileSidebar({ tutor = {} }) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-[24px] lg:rounded-[36px] border border-slate-200 bg-white shadow-[0_10px_40px_rgba(15,23,42,0.06)]">
      {/* TOP COVER */}
      <div className="relative h-20 sm:h-24 lg:h-32 overflow-hidden bg-gradient-to-br from-gray-700 via-gray-950 to-gray-900">
        {/* Glow */}
        <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-cyan-300/10 blur-3xl" />
      </div>

      <div className="relative px-4 sm:px-5 lg:px-6 pb-5 lg:pb-6">
        {/* AVATAR */}
        <div className="-mt-12 lg:-mt-16 flex flex-col items-center">
          <div className="relative">
            <img
              src={tutor.profilePhoto}
              alt={tutor.name}
              className="h-24 w-24 sm:h-28 sm:w-28 lg:h-32 lg:w-32 rounded-full border-[5px] lg:border-[6px] border-white object-cover shadow-xl"
            />

            {/* Online Status */}
            <span className="absolute bottom-2 right-2 h-4 w-4 lg:h-5 lg:w-5 rounded-full border-2 lg:border-[3px] border-white bg-emerald-500" />
          </div>

          {/* NAME */}
          <div className="mt-4 lg:mt-5 text-center">
            <div className="flex items-center justify-center gap-2">
              <h2 className="text-xl lg:text-2xl font-bold text-slate-900">
                {tutor.name}
              </h2>

              <BadgeCheck
                size={20}
                className="fill-blue-600 text-white"
              />
            </div>

            <p className="mt-1 text-sm lg:text-base font-medium text-blue-600">
              {tutor.role}
            </p>

            {/* Verified */}
            <div className="mt-3 lg:mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 lg:px-4 py-2 text-xs lg:text-sm font-medium text-emerald-700">
              <ShieldCheck size={15} />
              Verified Tutor
            </div>
          </div>
        </div>

        {/* PROFILE COMPLETION */}
        <div className="mt-5 lg:mt-7 rounded-2xl lg:rounded-[28px] border border-slate-200 bg-slate-50 p-4 lg:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm lg:text-base font-medium text-slate-700">
              Profile Completion
            </span>

            <span className="text-sm lg:text-base font-bold text-blue-600">
              {tutor.profileCompletion}%
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
              style={{
                width: `${tutor.profileCompletion}%`,
              }}
            />
          </div>

          <p className="mt-3 text-xs lg:text-sm text-slate-500">
            Complete your profile to attract more students.
          </p>
        </div>

        {/* CONTACT INFO */}
        <div className="mt-5 lg:mt-7 rounded-2xl lg:rounded-[30px] border border-slate-200 p-4 lg:p-5">
          <h3 className="mb-4 lg:mb-5 text-base lg:text-lg font-bold text-slate-900">
            Contact Info
          </h3>

          <div className="space-y-4 lg:space-y-5">
            {/* Email */}
            <div className="flex items-start gap-4">
  <div className="rounded-2xl bg-blue-50 p-3">
    <Mail size={18} className="text-blue-600" />
  </div>

  <div className="flex-1 min-w-0">
    <p className="text-sm text-slate-500">
      Email
    </p>

    <p className="font-medium text-slate-900 break-words">
      {tutor.email}
    </p>
  </div>
</div>

            {/* Phone */}
            <div className="flex items-start gap-3 lg:gap-4">
              <div className="rounded-2xl bg-emerald-50 p-2.5 lg:p-3">
                <Phone
                  size={18}
                  className="text-emerald-600"
                />
              </div>

              <div>
                <p className="text-xs lg:text-sm text-slate-500">
                  Phone
                </p>

                <p className="text-sm lg:text-base font-medium text-slate-900">
                  {tutor.phone}
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 lg:gap-4">
              <div className="rounded-2xl bg-orange-50 p-2.5 lg:p-3">
                <MapPin
                  size={18}
                  className="text-orange-600"
                />
              </div>

              <div>
                <p className="text-xs lg:text-sm text-slate-500">
                  Address
                </p>

                <p className="text-sm lg:text-base font-medium text-slate-900">
                  {tutor.address}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* STATUS */}
        <div className="mt-5 lg:mt-7 rounded-2xl lg:rounded-[30px] bg-slate-900 p-4 lg:p-5 text-white">
          <div className="flex items-center gap-3">
            <Clock3 size={20} />

            <div>
              <p className="text-xs lg:text-sm text-slate-400">
                Status
              </p>

              <h4 className="text-sm lg:text-base font-semibold">
                Available for Students
              </h4>
            </div>
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={() => navigate("/tutor/edit-profile")}
          className="mt-5 lg:mt-7 flex w-full items-center justify-center gap-2 rounded-2xl lg:rounded-[22px] bg-blue-600 py-3 lg:py-4 text-sm lg:text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200"
        >
          <Pencil size={18} />
          Edit Profile
        </button>
      </div>
    </div>
  );
}