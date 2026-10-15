// src/modules/tutors/components/tutorDashboard/TutorProfileSidebar.jsx

import { BadgeCheck, Pencil, Mail, Phone, MapPin, ShieldCheck, Clock3, ExternalLink } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

export default function TutorProfileSidebar({ tutor = {} }) {
  const navigate = useNavigate();
  const tutorLocation = tutor.location?.city 
    ? `${tutor.location.city}${tutor.location.state ? `, ${tutor.location.state}` : ""}`
    : tutor.address || "Location not set";

  const publicProfileId = tutor?.tutorId || tutor?._id || tutor?.id;

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white shadow-xs overflow-hidden h-fit">
      {/* HEADER COVER */}
      <div className="h-24 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent" />
      </div>

      <div className="px-6 pb-6 relative">
        {/* AVATAR */}
        <div className="-mt-12 mb-4">
          {tutor.profilePhoto ? (
            <img
              src={tutor.profilePhoto}
              alt={tutor.name}
              className="h-28 w-28 rounded-2xl border-4 border-white shadow-md object-cover bg-white"
            />
          ) : (
            <div className="h-28 w-28 rounded-2xl border-4 border-white bg-gradient-to-br from-indigo-600 to-slate-900 text-white font-extrabold text-3xl flex items-center justify-center shadow-md">
              {tutor.name?.charAt(0)?.toUpperCase() || "T"}
            </div>
          )}
        </div>

        {/* IDENTITY */}
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">{tutor.name}</h2>
            <BadgeCheck size={18} className="text-indigo-600" />
          </div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
            {tutor.role || "Tutor"}
          </p>
          
          <div className="mt-3 flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-3 py-1 rounded-full w-fit">
            <ShieldCheck size={14} className="text-indigo-600" />
            <span>FastTutors Verified</span>
          </div>
        </div>

        {/* CONTACT LIST */}
        <div className="space-y-3.5 mb-6 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-50 text-slate-700 border border-slate-100 shrink-0">
              <Mail size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Email</p>
              <p className="text-sm font-semibold text-slate-900 truncate">{tutor.email || "N/A"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-50 text-slate-700 border border-slate-100 shrink-0">
              <Phone size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Phone</p>
              <p className="text-sm font-semibold text-slate-900 truncate">{tutor.phone || "Not linked"}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-50 text-slate-700 border border-slate-100 shrink-0">
              <MapPin size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Location</p>
              <p className="text-sm font-semibold text-slate-900 truncate">{tutorLocation}</p>
            </div>
          </div>
        </div>

        {/* STATUS BAR */}
        <div className="flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 text-white mb-4 shadow-xs">
          <Clock3 size={16} className="text-indigo-400" />
          <span className="text-xs font-bold uppercase tracking-wider">Available for students</span>
        </div>

        {/* ACTIONS */}
        <div className="space-y-2">
          <button
            onClick={() => navigate("/tutor/edit-profile")}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors shadow-xs"
          >
            <Pencil size={16} />
            <span>Edit Profile</span>
          </button>

          {publicProfileId && (
            <Link
              to={`/tutors/${publicProfileId}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ExternalLink size={14} />
              <span>Preview Public Profile</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}