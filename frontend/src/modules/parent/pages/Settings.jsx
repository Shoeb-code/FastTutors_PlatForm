import { motion } from "framer-motion";

import {
  Bell,
  Shield,
  Trash2,
  ChevronRight,
  Mail,
  Smartphone,
} from "lucide-react";

export default function Settings() {

  const settingsSections = [
    {
      title:
        "Notifications",

      icon:
        Bell,

      items: [
        {
          label:
            "Email Alerts",

          desc:
            "Tutor responses & updates",

          enabled:
            true,
        },

        {
          label:
            "WhatsApp Alerts",

          desc:
            "Instant notifications",

          enabled:
            false,
        },
      ],
    },

    {
      title:
        "Privacy",

      icon:
        Shield,

      items: [
        {
          label:
            "Hide Contact",

          desc:
            "Visible after approval",

          enabled:
            true,
        },

        {
          label:
            "Login Alerts",

          desc:
            "Security activity alerts",

          enabled:
            true,
        },
      ],
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-5">

      {/* HEADER */}
      <div>

        <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
          Settings
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Manage notifications,
          privacy and account
          preferences.
        </p>
      </div>

      {/* SETTINGS */}
      <div className="space-y-4">

        {settingsSections.map(
          (
            section,
            sectionIndex
          ) => {

            const Icon =
              section.icon;

            return (
              <motion.div
                key={
                  section.title
                }

                initial={{
                  opacity: 0,
                  y: 10,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay:
                    sectionIndex *
                    0.05,
                }}

                className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm"
              >

                {/* HEADER */}
                <div className="border-b border-slate-100 px-4 py-4 sm:px-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100">

                      <Icon
                        size={20}
                        className="text-slate-700"
                      />
                    </div>

                    <div>

                      <h2 className="font-bold text-slate-900 sm:text-lg">
                        {
                          section.title
                        }
                      </h2>

                      <p className="text-xs text-slate-500 sm:text-sm">
                        Manage{" "}
                        {
                          section.title
                        }
                      </p>
                    </div>
                  </div>
                </div>

                {/* ITEMS */}
                <div className="divide-y divide-slate-100">

                  {section.items.map(
                    (
                      item,
                      index
                    ) => (

                      <div
                        key={
                          index
                        }
                        className="flex items-center justify-between gap-4 px-4 py-4 sm:px-5"
                      >

                        <div className="min-w-0">

                          <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                            {
                              item.label
                            }
                          </h3>

                          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                            {
                              item.desc
                            }
                          </p>
                        </div>

                        {/* TOGGLE */}
                        <button
                          className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                            item.enabled
                              ? "bg-slate-900"
                              : "bg-slate-300"
                          }`}
                        >

                          <span
                            className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition ${
                              item.enabled
                                ? "right-1"
                                : "left-1"
                            }`}
                          />
                        </button>
                      </div>
                    )
                  )}
                </div>
              </motion.div>
            );
          }
        )}

        {/* ACCOUNT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm"
        >

          <div className="border-b border-slate-100 px-4 py-4 sm:px-5">

            <h2 className="font-bold text-slate-900 sm:text-lg">
              Account
            </h2>

            <p className="text-xs text-slate-500 sm:text-sm">
              Manage account details
            </p>
          </div>

          <div className="divide-y divide-slate-100">

            <AccountItem
              icon={Mail}
              label="Change Email"
            />

            <AccountItem
              icon={Smartphone}
              label="Change Phone"
            />
          </div>
        </motion.div>

        {/* DANGER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 10,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="overflow-hidden rounded-[28px] border border-red-200 bg-red-50 shadow-sm"
        >

          <div className="p-5">

            <h2 className="font-bold text-red-600 sm:text-lg">
              Delete Account
            </h2>

            <p className="mt-1 text-xs text-red-500 sm:text-sm">
              Permanently remove
              your account and all
              tuition data.
            </p>

            <button className="mt-4 flex h-11 items-center justify-center gap-2 rounded-2xl bg-red-500 px-5 text-sm font-semibold text-white transition hover:bg-red-600">

              <Trash2
                size={16}
              />

              Delete Account
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function AccountItem({
  icon: Icon,
  label,
}) {

  return (
    <button className="flex w-full items-center justify-between px-4 py-4 transition hover:bg-slate-50 sm:px-5">

      <div className="flex items-center gap-3">

        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100">

          <Icon
            size={18}
            className="text-slate-700"
          />
        </div>

        <span className="text-sm font-medium text-slate-900 sm:text-base">
          {label}
        </span>
      </div>

      <ChevronRight
        size={18}
        className="text-slate-400"
      />
    </button>
  );
}