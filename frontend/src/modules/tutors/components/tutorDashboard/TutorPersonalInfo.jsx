// src/modules/tutors/components/tutorDashboard/TutorPersonalInfo.jsx

import { Mail, Phone, MapPin, User, Briefcase, Laptop, Globe, ExternalLink, Copy, Check } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function TutorPersonalInfo({ tutor = {} }) {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, field) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    toast.success(`${field} copied`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const location = tutor?.location || {};
  const locationString = [location.city, location.state, location.country].filter(Boolean).join(", ") || "Not specified";
  const servicedAreas = location.servicedLocalities || [];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
      {/* HEADER */}
      <div className="border-b border-slate-100 px-6 py-5 bg-slate-50/40">
        <h2 className="text-lg font-bold text-slate-900 tracking-tight">
          Personal Information
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Contact information, biography and identity details
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* BIO / HEADLINE */}
        {(tutor.headline || tutor.bio) && (
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Professional Summary
            </span>
            <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
              {tutor.headline && (
                <p className="text-sm font-semibold text-slate-900 mb-1">
                  {tutor.headline}
                </p>
              )}
              {tutor.bio ? (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {tutor.bio}
                </p>
              ) : (
                <p className="text-xs text-slate-400 italic">No detailed summary provided.</p>
              )}
            </div>
          </div>
        )}

        {/* PRIMARY DETAILS GRID */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Contact & Identity
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {/* Email */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Email Address</span>
                <Mail size={14} className="text-blue-500" />
              </div>
              <div className="flex items-center justify-between gap-2 mt-1">
                <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate" title={tutor.email}>
                  {tutor.email || "N/A"}
                </p>
                {tutor.email && (
                  <button
                    onClick={() => handleCopy(tutor.email, "Email")}
                    className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors shrink-0"
                    title="Copy Email"
                  >
                    {copiedField === "Email" ? <Check size={12} className="text-blue-600" /> : <Copy size={12} />}
                  </button>
                )}
              </div>
            </div>

            {/* Phone */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Phone</span>
                <Phone size={14} className="text-sky-500" />
              </div>
              <div className="flex items-center justify-between gap-2 mt-1">
                <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                  {tutor.phone || "N/A"}
                </p>
                {tutor.phone && (
                  <button
                    onClick={() => handleCopy(tutor.phone, "Phone")}
                    className="p-1 rounded hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors shrink-0"
                    title="Copy Phone"
                  >
                    {copiedField === "Phone" ? <Check size={12} className="text-blue-600" /> : <Copy size={12} />}
                  </button>
                )}
              </div>
            </div>

            {/* City & State */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Location</span>
                <MapPin size={14} className="text-rose-500" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate mt-1">
                {locationString}
              </p>
            </div>

            {/* Gender */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Gender</span>
                <User size={14} className="text-indigo-500" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 capitalize mt-1">
                {tutor.gender || "Not specified"}
              </p>
            </div>

            {/* Experience */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Experience</span>
                <Briefcase size={14} className="text-amber-500" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                {tutor.experience ? `${tutor.experience} Years` : "Fresher"}
              </p>
            </div>

            {/* Teaching Mode */}
            <div className="p-3.5 rounded-xl border border-slate-200/80 bg-white hover:border-slate-300 transition-colors">
              <div className="flex items-center justify-between text-slate-400 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider">Teaching Modes</span>
                <Laptop size={14} className="text-purple-500" />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate mt-1">
                {tutor.teachingModes?.length > 0 ? tutor.teachingModes.join(", ") : "Online"}
              </p>
            </div>
          </div>
        </div>

        {/* SERVICED LOCALITIES */}
        {servicedAreas.length > 0 && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
              Serviced Localities ({servicedAreas.length})
            </span>
            <div className="flex flex-wrap gap-2">
              {servicedAreas.map((area, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-xs font-medium"
                >
                  <MapPin size={11} className="text-slate-400" />
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* LANGUAGES */}
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
            Spoken Languages
          </span>
          <div className="flex flex-wrap gap-2">
            {tutor.languages?.length > 0 ? (
              tutor.languages.map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-semibold"
                >
                  {lang}
                </span>
              ))
            ) : (
              <span className="text-xs text-slate-400 italic">No languages added</span>
            )}
          </div>
        </div>

        {/* SOCIAL LINKS */}
        {tutor.socialLinks && Object.values(tutor.socialLinks).some(Boolean) && (
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
              Online Presence
            </span>
            <div className="flex flex-wrap gap-2.5">
              {Object.entries(tutor.socialLinks)
                .filter(([_, url]) => Boolean(url))
                .map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url.startsWith("http") ? url : `https://${url}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:text-blue-600 hover:border-blue-300 transition-colors shadow-2xs"
                  >
                    <Globe size={12} className="text-slate-400" />
                    <span className="capitalize">{platform}</span>
                    <ExternalLink size={10} className="text-slate-400" />
                  </a>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}