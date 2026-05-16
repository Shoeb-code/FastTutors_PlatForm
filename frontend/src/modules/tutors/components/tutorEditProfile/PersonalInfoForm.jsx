// src/modules/tutors/components/edit-profile/PersonalInfoForm.jsx

import { useState } from "react";
import {User2, MapPin,Languages,Plus,X,} from "lucide-react";

export default function PersonalInfoForm() {

  const [formData,setFormData,] = useState({
    headline:"", bio:"",gender:"other",
    dateOfBirth:"",languages:[],
    location: { city: "",state: "",country:"India", pincode:"", },
  });
  const [languageInput,setLanguageInput,] = useState("");
  
  const handleChange = (field,value) => {
    setFormData((prev) => ({...prev,[field]:value,}));
  };
  const handleLocationChange =(field,value) => {
      setFormData((prev) => ({ ...prev,location:{ ...prev.location,[field]:value,},}));
    };

  const addLanguage =() => {
      if (!languageInput.trim())
        return;
      if (formData.languages.includes(languageInput))
        return;
      setFormData((prev) => ({...prev,languages:[...prev.languages,languageInput,],}));

      setLanguageInput("");
    };

  const removeLanguage =(language) => {
      setFormData((prev) => ({...prev,languages:
            prev.languages.filter((item) =>item !== language),}));
    };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Personal Details
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Personal Information
        </h2>

        <p className="mt-2 text-slate-500">
          Tell students about yourself and make your profile stand out.
        </p>
      </div>

      <div className="space-y-8">

        {/* Basic Info */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">

          <div className="mb-6 flex items-center gap-3">

            <div className="rounded-2xl bg-blue-100 p-3">
              <User2 className="text-blue-600" size={22} />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Basic Information
              </h3>
              <p className="text-sm text-slate-500">
                Your personal profile
              </p>
            </div>

          </div>

          <div className="grid gap-5">
            {/* Headline */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Professional Headline
              </label>

              <input
                type="text"
                placeholder="e.g. Expert Mathematics Tutor"
                value={ formData.headline }
                onChange={(e) =>handleChange("headline",e.target.value)}

                className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* Bio */}
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                About You
              </label>

              <textarea
                rows="5"
                placeholder="Tell students about yourself..."
                value={formData.bio}
                onChange={(e) => handleChange("bio",e.target.value)}
                className="w-full resize-none rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* Gender + DOB */}
            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Gender
                </label>

                <select
                  value={formData.gender}
                  onChange={(e) =>handleChange("gender",e.target.value)}
                  className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none focus:border-blue-500"
                >
                  <option value="male">
                    Male
                  </option>

                  <option value="female">
                    Female
                  </option>

                  <option value="other">
                    Other
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Date of Birth
                </label>

                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) =>handleChange("dateOfBirth", e.target.value)
                  }
                  className="w-full rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Languages */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">

          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-violet-100 p-3">
              <Languages
                className="text-violet-600"
                size={22}
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Languages
              </h3>

              <p className="text-sm text-slate-500">
                Languages you speak
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              placeholder="e.g. Hindi"
              value={languageInput}
              onChange={(e) =>setLanguageInput(e.target.value)}
              className="flex-1 rounded-[22px] border border-slate-200 bg-white px-5 py-4 outline-none focus:border-blue-500"
            />

            <button
              onClick={
                addLanguage
              }
              className="rounded-[22px] bg-blue-600 px-5 text-white hover:bg-blue-700"
            >
              <Plus />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {formData.languages.map( ( language) => (
                <div key={language}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm"
                >
                  {language}
                  <button onClick={() =>removeLanguage(language)} >
                    <X size={16} className="text-red-500" />
                  </button>
                </div>
              )
            )}
          </div>
        </div>

        {/* Location */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">

          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-100 p-3">
              <MapPin
                className="text-emerald-600"
                size={22}
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Location
              </h3>

              <p className="text-sm text-slate-500">
                Your city and area
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {[
              "city",
              "state",
              "country",
              "pincode",
            ].map((field) => (<input key={field}
                  type="text"
                  placeholder={field}
                  value={formData.location[field] }
                  onChange={(e) => handleLocationChange(field,e.target.value) }

                  className="rounded-[22px] border border-slate-200 bg-white px-5 py-4 capitalize outline-none focus:border-blue-500"
                />
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}