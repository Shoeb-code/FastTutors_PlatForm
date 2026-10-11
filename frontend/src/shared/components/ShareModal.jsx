import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  X, Copy, Check, Share2, Mail 
} from "lucide-react";
import toast from "react-hot-toast";

export default function ShareModal({ isOpen, onClose, tutorName = "Tutor", profileUrl = window.location.href }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profileUrl);
      setCopied(true);
      toast.success("Profile link copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      toast.error("Failed to copy link");
    }
  };

  const shareText = `Check out ${tutorName}'s verified tutor profile on FastTutors:`;

  const sharePlatforms = [
    {
      name: "WhatsApp",
      icon: "💬",
      color: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200",
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${profileUrl}`)}`,
    },
    {
      name: "Twitter / X",
      icon: "🐦",
      color: "bg-sky-50 text-sky-700 hover:bg-sky-100 border-sky-200",
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(profileUrl)}`,
    },
    {
      name: "LinkedIn",
      icon: "💼",
      color: "bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200",
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`,
    },
    {
      name: "Email",
      icon: "✉️",
      color: "bg-purple-50 text-purple-700 hover:bg-purple-100 border-purple-200",
      url: `mailto:?subject=${encodeURIComponent(`Verified Tutor: ${tutorName} on FastTutors`)}&body=${encodeURIComponent(`${shareText}\n\n${profileUrl}`)}`,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 15 }}
        className="relative w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 shadow-2xl"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <Share2 size={22} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900">Share Tutor Profile</h3>
            <p className="text-xs text-slate-500">Share {tutorName}'s profile with parents & students</p>
          </div>
        </div>

        {/* Share Platforms */}
        <div className="grid grid-cols-2 gap-2.5 mb-6">
          {sharePlatforms.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2.5 rounded-2xl border p-3 text-xs sm:text-sm font-bold transition-all duration-200 ${platform.color}`}
            >
              <span className="text-lg">{platform.icon}</span>
              <span>{platform.name}</span>
            </a>
          ))}
        </div>

        {/* Copy Link Input Bar */}
        <div className="relative">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Or Copy Link
          </label>
          <div className="flex items-center rounded-2xl border border-slate-200 bg-slate-50/80 p-1.5 focus-within:border-indigo-500 focus-within:bg-white transition-all">
            <input
              type="text"
              readOnly
              value={profileUrl}
              className="w-full bg-transparent px-3 text-xs sm:text-sm font-medium text-slate-700 outline-none truncate"
            />
            <button
              type="button"
              onClick={handleCopy}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                copied
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-slate-900 text-white hover:bg-indigo-600"
              }`}
            >
              {copied ? (
                <>
                  <Check size={14} />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
