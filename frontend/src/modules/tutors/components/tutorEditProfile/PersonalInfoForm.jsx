import { useState } from "react";
import { User2, MapPin, Languages, Plus, X, Check } from "lucide-react";
import { FaArrowRight } from "react-icons/fa";

// Optimized for mobile: tighter padding and clear text contrast
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-[14px] sm:text-[15px] lg:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const labelClass = "mb-1 block text-[11px] sm:text-[15px] font-bold uppercase tracking-wider text-slate-600";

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
    setTutor((prev) => ({ ...prev, languages: [...(prev.languages || []), trimmed] }));
    setLanguageInput("");
  };

  const removeLanguage = (language) => {
    setTutor((prev) => ({ ...prev, languages: (prev.languages || []).filter((item) => item !== language) }));
  };

  return (
    <div className="space-y-4 lg:space-y-8">
      {/* Header */}
      <div className="mb-2">
        <h2 className="text-[23px] sm:text-[30px] font-black text-indigo-900">Personal Info</h2>
        <p className="text-[14px] sm:text-[17px] text-slate-600">Manage your public profile details.</p>
      </div>

      {/* Basic Details Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><User2 size={20} /></div>
          <h3 className="font-bold text-[15px] sm:text-[19px] text-blue-700">Basic Details</h3>
        </div>

        <div className="grid gap-4">
          <div>
            <label className={labelClass}>Professional Headline</label>
            <input type="text" value={tutor?.headline || ""} onChange={(e) => handleChange("headline", e.target.value)} className={inputClass} placeholder="e.g. Expert Math Tutor" />
          </div>
          <div>
            <label className={labelClass}>About You</label>
            <textarea rows={3} value={tutor?.bio || ""} onChange={(e) => handleChange("bio", e.target.value)} className={inputClass} placeholder="Short bio..." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} >Gender</label>
              <select value={tutor?.gender || "other"} onChange={(e) => handleChange("gender", e.target.value)} className={inputClass}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Date of Birth</label>
              <input type="date" value={tutor?.dateOfBirth || ""} onChange={(e) => handleChange("dateOfBirth", e.target.value)} className={inputClass} />
            </div>
          </div>
        </div>
      </div>

      {/* Languages */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-violet-50 text-violet-600 rounded-xl"><Languages size={20} /></div>
          <h3 className="font-bold text-[15px] sm:text-[19px]  text-violet-700">Languages</h3>
        </div>
        <div className="flex gap-2">
          <input type="text" value={languageInput} onChange={(e) => setLanguageInput(e.target.value)} className={inputClass} placeholder="Add language..." />
          <button onClick={addLanguage} className="bg-pink-600 text-white px-4 rounded-xl font-bold hover:bg-pink-700"><Plus size={20} /></button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {tutor?.languages?.map((lang) => (
            <span key={lang} className="flex items-center gap-2 bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full text-xs font-semibold">
              {lang}
              <button onClick={() => removeLanguage(lang)}><X size={20} className="text-red-600 text-bold" /></button>
            </span>
          ))}
        </div>
      </div>

      {/* Location */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl"><MapPin size={20} /></div>
          <h3 className="font-bold text-[15px] sm:text-[19px]  text-green-700">Location</h3>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["city", "state", "country", "pincode"].map((field) => (
            <div key={field} className={field === "pincode" ? "col-span-2" : ""}>
              <label className={labelClass}>{field}</label>
              <input type="text" value={tutor?.location?.[field] || ""} onChange={(e) => handleLocationChange(field, e.target.value)} className={inputClass} placeholder={field} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}