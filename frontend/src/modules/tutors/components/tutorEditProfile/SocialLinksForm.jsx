import { useState } from "react";
import { Globe, ExternalLink, Link2 } from "lucide-react";
import { FaLinkedin, FaYoutube } from "react-icons/fa";

// Standardized UI Classes
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-14 pr-4 text-sm lg:text-base text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const labelClass = "mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

export default function SocialLinksForm() {
  const [socialLinks, setSocialLinks] = useState({ linkedin: "", youtube: "", website: "" });

  const handleChange = (field, value) => {
    setSocialLinks((prev) => ({ ...prev, [field]: value }));
  };

  const socialFields = [
    { key: "linkedin", label: "LinkedIn Profile", placeholder: "https://linkedin.com/in/...", icon: FaLinkedin, bg: "bg-blue-50", color: "text-blue-600" },
    { key: "youtube", label: "YouTube Channel", placeholder: "https://youtube.com/@...", icon: FaYoutube, bg: "bg-red-50", color: "text-red-600" },
    { key: "website", label: "Personal Website", placeholder: "https://yourwebsite.com", icon: Globe, bg: "bg-emerald-50", color: "text-emerald-600" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900">Social Links</h2>
        <p className="text-sm text-slate-500 mt-1">Add professional links to boost your profile credibility.</p>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-violet-50 text-violet-600 rounded-xl"><Link2 size={20} /></div>
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Professional Links</h3>
            <p className="text-xs text-slate-500">Showcase your online presence</p>
          </div>
        </div>

        <div className="space-y-4">
          {socialFields.map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.key}>
                <label className={labelClass}>{field.label}</label>
                <div className="relative">
                  <div className={`absolute left-2 top-2 flex items-center justify-center rounded-lg p-2 ${field.bg}`}>
                    <Icon size={16} className={field.color} />
                  </div>
                  <input
                    type="url"
                    placeholder={field.placeholder}
                    value={socialLinks[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Preview Section */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white">
        <h3 className="font-bold text-lg">Social Preview</h3>
        <p className="text-sm text-slate-400 mb-6">How students view your links.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {socialFields.map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.key} className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <Icon className={`${field.color.replace('600', '400')}`} size={20} />
                  <ExternalLink size={14} className="text-slate-500" />
                </div>
                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">{field.key}</p>
                <p className="text-sm font-medium truncate">
                  {socialLinks[field.key] || "Not Added"}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}