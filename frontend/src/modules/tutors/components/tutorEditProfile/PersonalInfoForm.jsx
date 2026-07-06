// src/modules/tutors/components/edit-profile/PersonalInfoForm.jsx

import { useState } from "react";
import {
  User2,
  MapPin,
  Languages,
  Plus,
  X,
} from "lucide-react";

export default function PersonalInfoForm({
  tutor,
  setTutor,
}) {
  const [languageInput, setLanguageInput] = useState("");

  const handleChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLocationChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        [field]: value,
      },
    }));
  };

  const addLanguage = () => {
    const trimmed = languageInput.trim();

    if (!trimmed) return;
    if (tutor?.languages?.includes(trimmed)) return;

    setTutor((prev) => ({
      ...prev,
      languages: [...(prev.languages || []), trimmed],
    }));

    setLanguageInput("");
  };

  const removeLanguage = (language) => {
    setTutor((prev) => ({
      ...prev,
      languages: (prev.languages || []).filter(
        (item) => item !== language
      ),
    }));
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-blue-600">
          Personal Details
        </p>

        <h2 className="mt-2 text-2xl lg:text-3xl font-bold text-slate-900">
          Personal Information
        </h2>

        <p className="mt-2 text-sm lg:text-base text-slate-500">
          Tell students about yourself and make your profile stand out.
        </p>
      </div>

      <div className="space-y-5 lg:space-y-8">

        {/* Basic Info */}
        <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6">

          <div className="mb-5 lg:mb-6 flex items-center gap-3">

            <div className="rounded-xl lg:rounded-2xl bg-blue-100 p-2.5 lg:p-3">
              <User2
                className="text-blue-600"
                size={20}
              />
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-slate-900">
                Basic Information
              </h3>

              <p className="text-xs lg:text-sm text-slate-500">
                Your personal profile
              </p>
            </div>

          </div>

          <div className="grid gap-4 lg:gap-5">

            {/* Headline */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Professional Headline
              </label>

              <input
                type="text"
                placeholder="Expert Mathematics Tutor"
                value={tutor?.headline || ""}
                onChange={(e) =>
                  handleChange("headline", e.target.value)
                }
                className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                About You
              </label>

              <textarea
                rows={5}
                placeholder="Tell students about yourself..."
                value={tutor?.bio || ""}
                onChange={(e) =>
                  handleChange("bio", e.target.value)
                }
                className="w-full resize-none rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* Gender + DOB */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Gender
                </label>

                <select
                  value={tutor?.gender || "other"}
                  onChange={(e) =>
                    handleChange("gender", e.target.value)
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none focus:border-blue-500"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Date of Birth
                </label>

                <input
                  type="date"
                  value={tutor?.dateOfBirth || ""}
                  onChange={(e) =>
                    handleChange("dateOfBirth", e.target.value)
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none focus:border-blue-500"
                />
              </div>

            </div>

          </div>
        </div>

        {/* Languages */}
        <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6">

          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-xl lg:rounded-2xl bg-violet-100 p-2.5 lg:p-3">
              <Languages
                className="text-violet-600"
                size={20}
              />
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-slate-900">
                Languages
              </h3>

              <p className="text-xs lg:text-sm text-slate-500">
                Languages you speak
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row gap-3">

            <input
              type="text"
              placeholder="Hindi"
              value={languageInput}
              onChange={(e) =>
                setLanguageInput(e.target.value)
              }
              className="flex-1 rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none focus:border-blue-500"
            />

            <button
              onClick={addLanguage}
              className="flex items-center justify-center rounded-xl lg:rounded-[22px] bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700"
            >
              <Plus size={20} />
            </button>

          </div>

          <div className="mt-5 flex flex-wrap gap-2 lg:gap-3">

            {tutor?.languages?.map((language) => (
              <div
                key={language}
                className="flex items-center gap-2 rounded-full bg-white px-3 lg:px-4 py-2 shadow-sm"
              >
                <span className="text-sm">{language}</span>

                <button
                  onClick={() => removeLanguage(language)}
                >
                  <X
                    size={15}
                    className="text-red-500"
                  />
                </button>
              </div>
            ))}

          </div>

        </div>

                {/* Location */}
        <div className="rounded-2xl lg:rounded-[36px] border border-slate-200 bg-slate-50 p-4 sm:p-5 lg:p-6">

          <div className="mb-5 flex items-center gap-3">

            <div className="rounded-xl lg:rounded-2xl bg-emerald-100 p-2.5 lg:p-3">
              <MapPin
                className="text-emerald-600"
                size={20}
              />
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-slate-900">
                Location
              </h3>

              <p className="text-xs lg:text-sm text-slate-500">
                Your city and area
              </p>
            </div>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">

            {["city", "state", "country", "pincode"].map((field) => (
              <div key={field}>
                <label className="mb-2 block text-sm font-medium capitalize text-slate-700">
                  {field}
                </label>

                <input
                  type="text"
                  placeholder={`Enter ${field}`}
                  value={tutor?.location?.[field] || ""}
                  onChange={(e) =>
                    handleLocationChange(field, e.target.value)
                  }
                  className="w-full rounded-xl lg:rounded-[22px] border border-slate-200 bg-white px-4 lg:px-5 py-3 lg:py-4 outline-none transition focus:border-blue-500"
                />
              </div>
            ))}

          </div>

        </div>

      </div>
    </div>
  );
}