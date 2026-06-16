import { motion } from "framer-motion";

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
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";

export default function ParentProfile() {

  const { user } =
    useAuth();

  const parent =
    user || {};

  const infoCards = [
    {
      icon: Mail,
      label: "Email",
      value:
        parent?.email,
    },

    {
      icon: Phone,
      label: "Phone",
      value:
        parent?.phone ||
        "N/A",
    },

    {
      icon: Building2,
      label: "City",
      value:
        parent?.city ||
        "N/A",
    },

    {
      icon: MapPin,
      label: "State",
      value:
        parent?.state ||
        "N/A",
    },

    {
      icon: Globe,
      label: "Country",
      value:
        parent?.country ||
        "N/A",
    },

    {
      icon: Hash,
      label: "Pincode",
      value:
        parent?.pincode ||
        "N/A",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-5">

      {/* TOP */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your account details
          </p>
        </div>

        <button className="flex h-11 items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800">

          <Pencil
            size={16}
          />

          Edit
        </button>
      </div>

      {/* PROFILE CARD */}
      <motion.div
        initial={{
          opacity: 0,
          y: 16,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm"
      >

        {/* TOP GRADIENT */}
        <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500" />

        <div className="p-5 sm:p-6">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            {/* LEFT */}
            <div className="flex items-center gap-4">

              <div className="relative">

                <div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-slate-100 text-2xl font-black text-slate-900">

                  {parent?.name
                    ?.charAt(0)
                    ?.toUpperCase() || (
                    <UserRound />
                  )}
                </div>

                {parent?.isEmailVerified && (
                  <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-emerald-500 text-white">

                    <ShieldCheck
                      size={15}
                    />
                  </div>
                )}
              </div>

              <div>

                <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
                  {parent?.name ||
                    "Parent"}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Parent Account
                </p>

                <p className="mt-2 text-xs text-slate-400">

                  Joined{" "}

                  {parent?.createdAt
                    ? new Date(
                        parent.createdAt
                      ).toLocaleDateString(
                        "en-IN",
                        {
                          month:
                            "short",
                          year:
                            "numeric",
                        }
                      )
                    : "Recently"}
                </p>
              </div>
            </div>

            {/* VERIFIED */}
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-600">

              <ShieldCheck
                size={16}
              />

              Verified
            </div>
          </div>
        </div>
      </motion.div>

      {/* INFO GRID */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">

        {infoCards.map(
          (
            item,
            index
          ) => {

            const Icon =
              item.icon;

            return (
              <motion.div
                key={
                  item.label
                }

                initial={{
                  opacity: 0,
                  y: 16,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay:
                    index *
                    0.04,
                }}

                whileHover={{
                  y: -3,
                }}

                className="rounded-[26px] border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-lg"
              >

                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100">

                  <Icon
                    size={18}
                    className="text-slate-700"
                  />
                </div>

                <p className="mt-3 text-xs font-medium text-slate-500">
                  {item.label}
                </p>

                <h3 className="mt-1 break-words text-sm font-bold text-slate-900 sm:text-base">
                  {item.value}
                </h3>
              </motion.div>
            );
          }
        )}
      </div>
    </div>
  );
}