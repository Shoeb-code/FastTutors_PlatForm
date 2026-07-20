// src/modules/tutors/components/TutorProfileSidebar.jsx

import { BadgeCheck, Pencil, Mail, Phone, MapPin, ShieldCheck, Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function TutorProfileSidebar({ tutor = {} }) {
  const navigate = useNavigate();

  return (
    <div className="rounded-2xl border border-slate-100 bg-white shadow-sm overflow-hidden h-fit">
      {/* HEADER COVER */}
      <div className="h-20 lg:h-24 bg-slate-900" />

      <div className="px-5 pb-5 relative">
        {/* AVATAR */}
        <div className="-mt-10 mb-4">
          <img
            src={tutor.profilePhoto}
            alt={tutor.name}
            className="h-40 w-40 lg:h-44 lg:w-44 rounded-full border-4 border-white shadow-md object-cover"
          />
        </div>

        {/* IDENTITY */}
        <div className="mb-6">
          <div className="flex items-center gap-1.5">
            <h2 className="text-xl lg:text-2xl font-black text-slate-900">{tutor.name}</h2>
            <BadgeCheck size={20} className="text-blue-600" />
          </div>
          <p className="text-xs lg:text-sm font-bold text-slate-500 uppercase tracking-wide">{tutor.role}</p>
          
          <div className="mt-3 flex items-center gap-1.5 text-[10px] lg:text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full w-fit">
            <ShieldCheck size={14} />
            VERIFIED TUTOR
          </div>
        </div>

        

        {/* CONTACT LIST - Balanced size for desktop */}
        <div className="space-y-4 mb-6">
          {[
            { icon: Mail, label: "Email", value: tutor.email },
            { icon: Phone, label: "Phone", value: tutor.phone },
            { icon: MapPin, label: "Location", value: tutor.address },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <div className="text-slate-700">
                <item.icon size={20} className="lg:size-5 " />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] lg:text-[10px] font-bold text-slate-600 uppercase tracking-wider">{item.label}</p>
                <p className="text-[14px] lg:text-[16px] font-semibold text-slate-900 truncate">{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* STATUS BAR */}
        <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900 text-white mb-4">
          <Clock3 size={16} className="text-emerald-400" />
          <span className="text-xs lg:text-sm font-bold uppercase tracking-wide">Available for students</span>
        </div>

        {/* ACTIONS */}
        <button
          onClick={() => navigate("/tutor/edit-profile")}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-slate-200 bg-white text-xs lg:text-sm font-bold text-slate-900 hover:bg-slate-50 transition-colors shadow-sm"
        >
          <Pencil size={16} />
          Edit Profile
        </button>
      </div>
    </div>
  );
}