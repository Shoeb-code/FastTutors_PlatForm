import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import toast from "react-hot-toast";

import { Mail,Phone, MapPin, Pencil, ShieldCheck, Globe,Building2,
  Hash,UserRound, Save,X, } from "lucide-react";

import { useAuth } from "../../../context/AuthContext";
import { updateParentProfile } from "../services/parentApi";

export default function ParentProfile() {
  const { user, token, setUser } = useAuth();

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
      const data  = await  updateParentProfile(formData);
      toast.success(data.message);
      setUser(data.parent);

      setIsEditing(false);
     ;
    } catch (err) {

      toast.error(err.message || "profile not update");
    } finally {
      setLoading(false);
    }
  };

  const infoCards = [
    {
      key: "email",
      label: "Email",
      icon: Mail,
      value: parent.email,
      editable: false,
    },
    {
      key: "phone",
      label: "Phone",
      icon: Phone,
      value: formData.phone,
      editable: true,
    },
    {
      key: "city",
      label: "City",
      icon: Building2,
      value: formData.city,
      editable: true,
    },
    {
      key: "state",
      label: "State",
      icon: MapPin,
      value: formData.state,
      editable: true,
    },
    {
      key: "country",
      label: "Country",
      icon: Globe,
      value: formData.country,
      editable: true,
    },
    {
      key: "pincode",
      label: "Pincode",
      icon: Hash,
      value: formData.pincode,
      editable: true,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>

          <h1 className="text-3xl font-black text-slate-900">
            My Profile
          </h1>

          <p className="mt-1 text-slate-500">
            Manage your personal information
          </p>

        </div>

        {!isEditing ? (

          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:bg-slate-800"
          >
            <Pencil size={18} />

            Edit Profile

          </button>

        ) : (

          <div className="flex gap-3">

            <button
              onClick={handleCancel}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-6 py-3 font-semibold"
            >
              <X size={18} />

              Cancel

            </button>

            <button
              disabled={loading}
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              <Save size={18} />

              {loading ? "Saving..." : "Save"}

            </button>

          </div>

        )}

      </div>

      {/* Premium Profile Card */}

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden bg-gray-800 rounded-[36px]  p-8 text-white shadow-[0_25px_80px_rgba(0,0,0,.25)]"
      >

        <div className="absolute -right-24 top-0 h-72 w-72 rounded-full  blur-[100px]" />

        <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full blur-[100px]" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-5">

            <div className="relative">

              <div className="flex h-24 w-24 items-center justify-center rounded-[30px] border border-white/20 bg-white/10 text-4xl font-black backdrop-blur-xl">

                {parent?.name?.charAt(0)?.toUpperCase() || (
                  <UserRound />
                )}

              </div>

              {parent?.isEmailVerified && (

                <div className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500">

                  <ShieldCheck size={18} />

                </div>

              )}

            </div>

            <div>

              {isEditing ? (

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="rounded-xl bg-white/10 px-4 py-2 text-2xl font-black outline-none backdrop-blur-xl"
                />

              ) : (

                <h2 className="text-3xl font-black">
                  {parent?.name}
                </h2>

              )}

              <p className="mt-2 text-white/80">
                Parent Account
              </p>

              <p className="mt-2 text-sm text-white/60">
                Joined{" "}
                {parent?.createdAt
                  ? new Date(parent.createdAt).toLocaleDateString(
                      "en-IN",
                      {
                        month: "short",
                        year: "numeric",
                      }
                    )
                  : "Recently"}
              </p>

            </div>

          </div>

          <div className="rounded-full bg-emerald-500/20 px-5 py-3 font-semibold backdrop-blur-xl">

            ✓ Verified Parent

          </div>

        </div>

      </motion.div>
            {/* INFO GRID */}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

        {infoCards.map((item, index) => {

          const Icon = item.icon;

          return (

            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.06,
              }}
              whileHover={{
                y: -5,
              }}
              className="group rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-xl"
            >

              {/* Icon */}

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-sky-100 text-indigo-700 transition group-hover:scale-105">

                <Icon size={22} />

              </div>

              {/* Label */}

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">

                {item.label}

              </p>

              {/* Value */}

              {isEditing && item.editable ? (

                <input
                  name={item.key}
                  value={item.value}
                  onChange={handleChange}
                  placeholder={item.label}
                  className="  mt-3 w-full rounded-2xl border border-slate-200 bg-slate-50
                    px-4 py-3 font-semibold text-slate-800 outline-none transition
                    focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100
                  "
                />

              ) : (

                <h3 className="mt-3 break-words text-lg font-bold text-slate-900">

                  {item.value || "N/A"}

                </h3>

              )}

            </motion.div>

          );

        })}

      </div>

      {/* PROFILE COMPLETION */}

      <motion.div
        initial={{ opacity: 0,}}
        animate={{ opacity: 1, }}
        transition={{ delay: 0.5, }}
        className="overflow-hidden rounded-[30px] border border-slate-200 bg-white p-6 shadow-sm"
      >

        <div className="flex items-center justify-between">

          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Profile Completion
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Complete your profile to improve trust.
            </p>

          </div>

          <span className="text-2xl font-black text-indigo-600">
            85%
          </span>

        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-200">

          <motion.div
            initial={{width: 0, }}
            animate={{ width: "85%", }}
            transition={{ duration: 1, }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500"
          />

        </div>

      </motion.div>

      {/* QUICK STATS */}

      <div className="grid gap-5 md:grid-cols-3">

        <motion.div
          whileHover={{ y: -5, }}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-sm text-slate-500">
            Profile Status
          </p>

          <h3 className="mt-3 text-3xl font-black text-emerald-600">
            Active
          </h3>

        </motion.div>

        <motion.div
          whileHover={{ y: -5, }}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
        >

          <p className="text-sm text-slate-500">
            Email
          </p>

          <h3 className="mt-3 text-3xl font-black text-indigo-600">

            {parent?.isEmailVerified ? "Verified" : "Pending"}

          </h3>

        </motion.div>

        <motion.div
          whileHover={{ y: -5, }}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
        >
          <p className="text-sm text-slate-500">
            Member Since
          </p>

          <h3 className="mt-3 text-3xl font-black text-slate-900">

            {parent?.createdAt ? new Date(parent.createdAt).getFullYear() : "2025"}

          </h3>

        </motion.div>

      </div>

    </div>

  );

}