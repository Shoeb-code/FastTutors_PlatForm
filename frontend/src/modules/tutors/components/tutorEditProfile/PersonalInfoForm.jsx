import { useState } from "react";
import { User2, MapPin, Languages, Plus, X, Bell, BellRing } from "lucide-react";

// Standard input & label classes (16px text size, balanced borders)
const inputClass = 
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

const labelClass = 
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

export default function PersonalInfoForm({ tutor, setTutor }) {
  const [languageInput, setLanguageInput] = useState("");
  const [areaInput, setAreaInput] = useState("");

  const handleChange = (field, value) => {
    setTutor((prev) => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      location: { ...prev.location, [field]: value },
    }));
  };

  const handleNotificationChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      notifications: {
        ...(prev.notifications || { emailAlerts: true, cityWideAlerts: false }),
        [field]: value,
      },
    }));
  };

  const addArea = () => {
    const trimmed = areaInput.trim();
    if (!trimmed) return;
    const currentAreas = tutor?.location?.areas || [];
    if (currentAreas.some((a) => a.toLowerCase() === trimmed.toLowerCase())) return;
    setTutor((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        areas: [...currentAreas, trimmed],
      },
    }));
    setAreaInput("");
  };

  const removeArea = (areaToRemove) => {
    setTutor((prev) => ({
      ...prev,
      location: {
        ...prev.location,
        areas: (prev.location?.areas || []).filter((a) => a !== areaToRemove),
      },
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
          <div>
            <h3 className="text-base font-semibold text-slate-900">Location & Serviced Areas</h3>
            <p className="text-sm text-slate-500">Used to match and send you alerts for nearby tuition postings</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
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

        {/* PREFERRED SERVICED AREAS */}
        <div className="pt-4 border-t border-slate-100">
          <label className={labelClass}>Preferred Areas / Localities</label>
          <p className="text-xs text-slate-500 mb-3">
            Add specific neighborhoods or sectors where you can take tuitions (e.g., Okhla, Jamia Nagar, Indirapuram).
          </p>
          <div className="flex gap-3">
            <input 
              type="text" 
              value={areaInput} 
              onChange={(e) => setAreaInput(e.target.value)} 
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addArea())}
              className={inputClass} 
              placeholder="Type an area or locality name..." 
            />
            <button 
              type="button"
              onClick={addArea} 
              className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {(tutor?.location?.areas || []).length > 0 ? (
              tutor.location.areas.map((area) => (
                <span 
                  key={area} 
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50/60 px-4 py-2 text-sm font-medium text-emerald-900"
                >
                  📍 {area}
                  <button 
                    type="button"
                    onClick={() => removeArea(area)}
                    className="text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <X size={15} />
                  </button>
                </span>
              ))
            ) : (
              <p className="text-xs text-slate-400">No specific areas added yet. Tuitions will match your city and PIN code.</p>
            )}
          </div>
        </div>
      </div>

      {/* EMAIL ALERTS & NOTIFICATIONS CARD */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
            <Bell size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">Email Notification Preferences</h3>
            <p className="text-sm text-slate-500">Manage how you receive alerts when new parents post tuitions</p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200/80 hover:bg-slate-50/50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={tutor?.notifications?.emailAlerts ?? true}
              onChange={(e) => handleNotificationChange("emailAlerts", e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <div>
              <span className="block text-sm font-semibold text-slate-900">
                Receive New Tuition Email Alerts
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                Automatically get notified when a tuition is posted matching your PIN code, preferred areas, or city.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200/80 hover:bg-slate-50/50 cursor-pointer transition-colors">
            <input
              type="checkbox"
              checked={Boolean(tutor?.notifications?.cityWideAlerts)}
              onChange={(e) => handleNotificationChange("cityWideAlerts", e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <div>
              <span className="block text-sm font-semibold text-slate-900">
                Receive All City-Wide Alerts
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                Notify me for any tuition posted across my entire city, even if it is outside my primary area or PIN code.
              </span>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}