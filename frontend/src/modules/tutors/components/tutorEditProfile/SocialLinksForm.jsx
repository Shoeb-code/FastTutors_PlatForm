import { useState } from "react";
import { Globe, ExternalLink, Link2 } from "lucide-react";
import { FaLinkedin, FaYoutube } from "react-icons/fa";

// Standard input & label classes (16px text size, balanced borders)
const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-14 pr-4 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5";

const labelClass =
  "mb-2 block text-base font-medium text-slate-700 tracking-tight";

export default function SocialLinksForm() {
  const [socialLinks, setSocialLinks] = useState({
    linkedin: "",
    youtube: "",
    website: "",
  });

  const handleChange = (field, value) => {
    setSocialLinks((prev) => ({ ...prev, [field]: value }));
  };

  const socialFields = [
    {
      key: "linkedin",
      label: "LinkedIn Profile",
      placeholder: "https://linkedin.com/in/username",
      icon: FaLinkedin,
      bg: "bg-blue-50 border border-blue-100",
      color: "text-blue-600",
    },
    {
      key: "youtube",
      label: "YouTube Channel",
      placeholder: "https://youtube.com/@channelname",
      icon: FaYoutube,
      bg: "bg-red-50 border border-red-100",
      color: "text-red-600",
    },
    {
      key: "website",
      label: "Personal Website / Portfolio",
      placeholder: "https://yourwebsite.com",
      icon: Globe,
      bg: "bg-emerald-50 border border-emerald-100",
      color: "text-emerald-600",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Social & Professional Links
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Add external links to build profile credibility and showcase your work
        </p>
      </div>

      {/* FORM CARD */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
            <Link2 size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Online Presence
            </h3>
            <p className="text-sm font-normal text-slate-500">
              Share your professional profiles and personal portfolio
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {socialFields.map((field) => {
            const Icon = field.icon;
            return (
              <div key={field.key}>
                <label className={labelClass}>{field.label}</label>
                <div className="relative flex items-center">
                  <div
                    className={`absolute left-2.5 flex items-center justify-center rounded-lg p-2 ${field.bg}`}
                  >
                    <Icon size={18} className={field.color} />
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

      {/* PREVIEW SECTION (Dark Slate Card) */}
      <div className="rounded-2xl border border-slate-100 bg-slate-900 p-6 text-white shadow-xs">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-white/10 text-violet-300 border border-white/10">
            <Link2 size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Social Links Preview
            </h3>
            <p className="text-sm font-normal text-slate-400">
              How students and parents will see your external links
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {socialFields.map((field) => {
            const Icon = field.icon;
            const hasLink = Boolean(socialLinks[field.key]);

            return (
              <div
                key={field.key}
                className="rounded-xl bg-white/5 p-4 border border-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="flex justify-between items-start mb-3">
                  <Icon
                    className={field.color.replace("600", "400")}
                    size={20}
                  />
                  <ExternalLink size={16} className="text-slate-500" />
                </div>
                <p className="text-sm font-medium text-slate-400 capitalize mb-1">
                  {field.key}
                </p>
                <p
                  className={`text-sm font-normal truncate ${
                    hasLink ? "text-slate-200" : "text-slate-500 italic"
                  }`}
                >
                  {socialLinks[field.key] || "Not added"}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}