import { Globe, ExternalLink, Link2, CheckCircle, Sparkles } from "lucide-react";
import { FaLinkedin, FaYoutube } from "react-icons/fa";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 py-3 pl-14 pr-4 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const labelClass =
  "mb-2 block text-sm font-semibold text-slate-700 tracking-tight";

export default function SocialLinksForm({ tutor, setTutor }) {
  const socialLinks = tutor?.socialLinks || {};

  const handleChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      socialLinks: {
        ...(prev?.socialLinks || {}),
        [field]: value,
      },
    }));
  };

  const socialFields = [
    {
      key: "linkedin",
      label: "LinkedIn Profile",
      placeholder: "https://linkedin.com/in/yourname",
      helper: "Highlight your academic qualifications and professional endorsements",
      icon: FaLinkedin,
      bg: "bg-blue-50 border border-blue-200/80 text-blue-600",
      accent: "hover:border-blue-300",
    },
    {
      key: "youtube",
      label: "YouTube Channel / Video Intro",
      placeholder: "https://youtube.com/@yourchannel",
      helper: "Share video lessons, sample class recordings, or a video introduction",
      icon: FaYoutube,
      bg: "bg-red-50 border border-red-200/80 text-red-600",
      accent: "hover:border-red-300",
    },
    {
      key: "website",
      label: "Personal Website / Portfolio",
      placeholder: "https://yourwebsite.com",
      helper: "Direct parents to your blog, research, or personal teaching site",
      icon: Globe,
      bg: "bg-emerald-50 border border-emerald-200/80 text-emerald-600",
      accent: "hover:border-emerald-300",
    },
  ];

  const addedCount = Object.values(socialLinks).filter((v) => Boolean(v?.trim())).length;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Social & Professional Links
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            Build authority and trust by connecting your online profiles and portfolio
          </p>
        </div>
      </div>

      {/* FORM CARD */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-violet-50 text-violet-600 border border-violet-100">
            <Link2 size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Online Profiles
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Provide full URLs starting with https://
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {socialFields.map((field) => {
            const Icon = field.icon;
            const value = socialLinks[field.key] || "";
            const isFilled = Boolean(value.trim());

            return (
              <div key={field.key} className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className={labelClass}>{field.label}</label>
                  {isFilled && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                      <CheckCircle size={14} /> Linked
                    </span>
                  )}
                </div>

                <div className="relative flex items-center">
                  <div
                    className={`absolute left-2.5 flex items-center justify-center rounded-lg p-2.5 ${field.bg}`}
                  >
                    <Icon size={18} />
                  </div>
                  <input
                    type="url"
                    placeholder={field.placeholder}
                    value={value}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className={inputClass}
                  />
                  {isFilled && (
                    <a
                      href={value.startsWith("http") ? value : `https://${value}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-3 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                      title="Open link in new tab"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                <p className="text-xs text-slate-400">{field.helper}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* PREVIEW SECTION */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-7 text-white shadow-xs">
        <div className="flex items-center gap-3 mb-5">
          <div className="p-2.5 rounded-xl bg-white/10 text-violet-300 border border-white/10">
            <Link2 size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-white">
              Student-Facing Preview
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Interactive preview of how your external links appear on your public card
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {socialFields.map((field) => {
            const Icon = field.icon;
            const value = socialLinks[field.key];
            const hasLink = Boolean(value?.trim());

            return (
              <div
                key={field.key}
                className="rounded-xl bg-white/5 p-4 border border-white/5 hover:bg-white/10 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3">
                    <div className="p-2 rounded-lg bg-white/10">
                      <Icon size={18} />
                    </div>
                    {hasLink && (
                      <a
                        href={value.startsWith("http") ? value : `https://${value}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    {field.label.split(" ")[0]}
                  </p>
                  <p
                    className={`text-sm truncate ${
                      hasLink ? "text-slate-200 font-medium" : "text-slate-500 italic font-normal"
                    }`}
                  >
                    {hasLink ? value : "Not connected yet"}
                  </p>
                </div>

                {hasLink && (
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Active link
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}