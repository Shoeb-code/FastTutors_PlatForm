import { useState } from "react";
import { User2, MapPin, Languages, Plus, X } from "lucide-react";

// Standard input & label classes (16px text size, balanced borders)
const inputClass = 
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

const labelClass = 
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

export default function PersonalInfoForm({ tutor, setTutor }) {
  const [languageInput, setLanguageInput] = useState("");

  const handleChange = (field, value) => {
    setTutor((prev) => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      location: { ...prev.location, [field]: value },
    }));
  };

  const addLanguage = () => {
    const trimmed = languageInput.trim();
    if (!trimmed || tutor?.languages?.includes(trimmed)) return;
    setTutor((prev) => ({ 
      ...prev, 
      languages: [...(prev.languages || []), trimmed] 
    }));
    setLanguageInput("");
  };

  const removeLanguage = (language) => {
    setTutor((prev) => ({ 
      ...prev, 
      languages: (prev.languages || []).filter((item) => item !== language) 
    }));
  };

  return (
    <div className="space-y-8">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Personal Info
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Manage your public profile details and information
        </p>
      </div>

      {/* BASIC DETAILS CARD */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
            <User2 size={20} />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Basic Details
          </h3>
        </div>

        <div className="grid gap-5">
          <div>
            <label className={labelClass}>Professional Headline</label>
            <input 
              type="text" 
              value={tutor?.headline || ""} 
              onChange={(e) => handleChange("headline", e.target.value)} 
              className={inputClass} 
              placeholder="e.g. Senior Mathematics & Physics Educator" 
            />
          </div>

          <div>
            <label className={labelClass}>About You</label>
            <textarea 
              rows={4} 
              value={tutor?.bio || ""} 
              onChange={(e) => handleChange("bio", e.target.value)} 
              className={inputClass} 
              placeholder="Write a brief overview of your background, teaching philosophy, and experience..." 
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Gender</label>
              <select 
                value={tutor?.gender || "other"} 
                onChange={(e) => handleChange("gender", e.target.value)} 
                className={inputClass}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Date of Birth</label>
              <input 
                type="date" 
                value={tutor?.dateOfBirth || ""} 
                onChange={(e) => handleChange("dateOfBirth", e.target.value)} 
                className={inputClass} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* LANGUAGES CARD */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
            <Languages size={20} />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Languages Spoken
          </h3>
        </div>

        <div className="flex gap-3">
          <input 
            type="text" 
            value={languageInput} 
            onChange={(e) => setLanguageInput(e.target.value)} 
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addLanguage())}
            className={inputClass} 
            placeholder="Type a language (e.g. English, French)..." 
          />
          <button 
            type="button"
            onClick={addLanguage} 
            className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs"
          >
            <Plus size={20} />
          </button>
        </div>

        {/* LANGUAGE BADGES */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tutor?.languages?.length > 0 ? (
            tutor.languages.map((lang) => (
              <span 
                key={lang} 
                className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-2 text-base font-normal text-indigo-900"
              >
                {lang}
                <button 
                  type="button"
                  onClick={() => removeLanguage(lang)}
                  className="text-slate-400 hover:text-red-600 transition-colors"
                >
                  <X size={16} />
                </button>
              </span>
            ))
          ) : (
            <p className="text-base font-normal text-slate-400">No languages added yet.</p>
          )}
        </div>
      </div>

      {/* LOCATION CARD */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <MapPin size={20} />
          </div>
          <h3 className="text-base font-semibold text-slate-900">
            Location
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {["city", "state", "country", "pincode"].map((field) => (
            <div key={field} className={field === "pincode" ? "sm:col-span-2" : ""}>
              <label className={labelClass}>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input 
                type="text" 
                value={tutor?.location?.[field] || ""} 
                onChange={(e) => handleLocationChange(field, e.target.value)} 
                className={inputClass} 
                placeholder={`Enter ${field}...`} 
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}