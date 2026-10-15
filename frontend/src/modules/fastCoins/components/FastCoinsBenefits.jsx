// src/modules/fastCoins/components/FastCoinsBenefits.jsx

import { Phone, Send, MessageCircle, TrendingUp } from "lucide-react";

export default function FastCoinsBenefits() {
  const highlights = [
    {
      title: "Unlock Phone Numbers",
      desc: "Instant access to verified parent contacts",
      icon: Phone,
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      title: "Apply to Live Tuitions",
      desc: "Submit proposals to active student requests",
      icon: Send,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      title: "Direct WhatsApp & Call",
      desc: "Connect immediately with zero intermediary delay",
      icon: MessageCircle,
      color: "text-sky-600 bg-sky-50 border-sky-100",
    },
    {
      title: "Higher Profile Visibility",
      desc: "Rank higher in local and subject search results",
      icon: TrendingUp,
      color: "text-amber-600 bg-amber-50 border-amber-100",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 shadow-2xs">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
          How FastCoins Work
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-100 bg-slate-50/60"
            >
              <div className={`p-2 rounded-xl border shrink-0 ${item.color}`}>
                <Icon size={16} />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}