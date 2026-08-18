import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Mail,
  Phone,
  MapPin,
  Pencil,
  ShieldCheck,
  Globe,
  Building2,
  Hash,
  UserRound,
  Save,
  X,
  Loader2,
  Sparkles,
  CheckCircle2,
  Clock,
  Zap,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";
import { updateParentProfile } from "../services/parentApi";

export default function ParentProfile() {
  const { user, setUser } = useAuth();
  const parent = user || {};

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
  });

  useEffect(() => {
    setFormData({
      name: parent?.name || "",
      phone: parent?.phone || "",
      city: parent?.city || "",
      state: parent?.state || "",
      country: parent?.country || "",
      pincode: parent?.pincode || "",
    });
  }, [parent]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCancel = () => {
    setFormData({
      name: parent?.name || "",
      phone: parent?.phone || "",
      city: parent?.city || "",
      state: parent?.state || "",
      country: parent?.country || "",
      pincode: parent?.pincode || "",
    });
    setIsEditing(false);
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const data = await updateParentProfile(formData);
      toast.success(data.message || "Profile updated successfully!");
      setUser(data.parent);
      setIsEditing(false);
    } catch (err) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  // Profile Completion Calculation
  const calculateCompletion = () => {
    const fields = [
      parent.name,
      parent.email,
      parent.phone,
      parent.city,
      parent.state,
      parent.country,
      parent.pincode,
    ];
    const filledFields = fields.filter((field) => Boolean(field && field.trim() !== ""));
    return Math.round((filledFields.length / fields.length) * 100);
  };

  const completionRate = calculateCompletion();

  const infoCards = [
    {
      key: "email",
      label: "Email Address",
      icon: Mail,
      value: parent.email,
      editable: false,
    },
    {
      key: "phone",
      label: "Phone Number",
      icon: Phone,
      value: formData.phone,
      editable: true,
      placeholder: "+91 98765 43210",
    },
    {
      key: "city",
      label: "City",
      icon: Building2,
      value: formData.city,
      editable: true,
      placeholder: "e.g. Mumbai",
    },
    {
      key: "state",
      label: "State",
      icon: MapPin,
      value: formData.state,
      editable: true,
      placeholder: "e.g. Maharashtra",
    },
    {
      key: "country",
      label: "Country",
      icon: Globe,
      value: formData.country,
      editable: true,
      placeholder: "e.g. India",
    },
    {
      key: "pincode",
      label: "Pincode",
      icon: Hash,
      value: formData.pincode,
      editable: true,
      placeholder: "e.g. 400001",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8 bg-slate-50/50 p-4 sm:p-6 lg:p-8 min-h-screen">
      
      {/* Header Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Account Overview
            </h1>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 border border-indigo-100">
              Parent Portal
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal profile, credentials, and location settings.
          </p>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-slate-800 active:scale-95"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={handleCancel}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-95"
            >
              <X size={16} />
              Cancel
            </button>

            <button
              disabled={loading}
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Hero Banner Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-slate-950 p-6 sm:p-8 text-white shadow-2xl shadow-slate-950/20"
      >
        {/* Glow Effects */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between z-10">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-tr from-indigo-500/20 to-white/10 text-3xl font-black text-white shadow-inner backdrop-blur-md">
                {parent?.name ? (
                  parent.name.charAt(0).toUpperCase()
                ) : (
                  <UserRound className="text-white/70" size={32} />
                )}
              </div>

              {parent?.isEmailVerified && (
                <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
                  <ShieldCheck size={16} />
                </div>
              )}
            </div>

            <div className="space-y-1">
              {isEditing ? (
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-indigo-300 uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-indigo-400/30 bg-white/10 px-3.5 py-1.5 text-xl font-bold text-white outline-none backdrop-blur-md focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/20"
                  />
                </div>
              ) : (
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {parent?.name || "Parent User"}
                </h2>
              )}

              <p className="text-sm text-indigo-200/80 font-medium">
                Parent & Guardian Account
              </p>

              <p className="text-xs text-slate-400 flex items-center gap-1.5 pt-1">
                <Clock size={13} /> Joined{" "}
                {parent?.createdAt
                  ? new Date(parent.createdAt).toLocaleDateString("en-IN", {
                      month: "short",
                      year: "numeric",
                    })
                  : "Recently"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-400 border border-emerald-500/20 backdrop-blur-md">
              <CheckCircle2 size={16} /> Verified Account
            </div>
          </div>
        </div>
      </motion.div>

      {/* Completion Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-3"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-amber-500" />
            <h3 className="text-sm font-semibold text-slate-900">
              Profile Completeness
            </h3>
          </div>
          <span className="text-sm font-bold text-indigo-600">
            {completionRate}%
          </span>
        </div>

        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${completionRate}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-indigo-400"
          />
        </div>
      </motion.div>

      {/* Info Details Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Personal Information
        </h3>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {infoCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all hover:border-slate-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Icon size={18} />
                  </div>
                  {!item.editable && (
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider bg-slate-100 px-2 py-0.5 rounded-md">
                      Read only
                    </span>
                  )}
                </div>

                <p className="mt-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {item.label}
                </p>

                {isEditing && item.editable ? (
                  <input
                    name={item.key}
                    value={item.value}
                    onChange={handleChange}
                    placeholder={item.placeholder}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-semibold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
                  />
                ) : (
                  <p className="mt-1 break-words text-base font-semibold text-slate-900">
                    {item.value || (
                      <span className="text-sm font-normal text-slate-400 italic">
                        Not provided
                      </span>
                    )}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Account Status</span>
            <Zap size={16} className="text-emerald-500" />
          </div>
          <p className="text-xl font-bold text-emerald-600">Active</p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Email Status</span>
            <ShieldCheck size={16} className="text-indigo-500" />
          </div>
          <p className="text-xl font-bold text-indigo-600">
            {parent?.isEmailVerified ? "Verified" : "Unverified"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Member Since</span>
            <Clock size={16} className="text-slate-400" />
          </div>
          <p className="text-xl font-bold text-slate-900">
            {parent?.createdAt
              ? new Date(parent.createdAt).getFullYear()
              : "2026"}
          </p>
        </div>
      </div>

    </div>
  );
}