import { useState } from "react";
import { Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  Bell,
  Search,
  X,
} from "lucide-react";

import ParentSidebar from "./ParentSidebar";

export default function ParentDashboardLayout() {

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">

      {/* MOBILE SIDEBAR */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() =>
                setSidebarOpen(
                  false
                )
              }
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            />

            {/* DRAWER */}
            <motion.div
              initial={{
                x: -320,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: -320,
              }}
              transition={{
                type: "spring",
                damping: 24,
                stiffness: 220,
              }}
              className="fixed left-0 top-0 z-50 h-screen w-[290px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] lg:hidden"
            >
              <div className="flex h-full flex-col">

                {/* HEADER */}
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5">

                  <h2 className="text-xl font-black text-slate-900">
                    FastTutors
                  </h2>

                  <button
                    onClick={() =>
                      setSidebarOpen(
                        false
                      )
                    }
                    className="rounded-xl p-2 transition hover:bg-slate-100"
                  >
                    <X size={22} />
                  </button>
                </div>

                <ParentSidebar
                  closeSidebar={() =>
                    setSidebarOpen(
                      false
                    )
                  }
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="flex">

        {/* DESKTOP SIDEBAR */}
        <aside className="sticky top-0 hidden h-screen w-[290px] border-r border-slate-200 bg-white lg:block">

          <ParentSidebar />
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-h-screen flex-1">

          {/* TOPBAR */}
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur-xl">

            <div className="flex h-[78px] items-center justify-between px-4 md:px-8">

              {/* LEFT */}
              <div className="flex items-center gap-3">

                {/* MENU */}
                <button
                  onClick={() =>
                    setSidebarOpen(
                      true
                    )
                  }
                  className="rounded-2xl border border-slate-200 p-3 transition hover:bg-slate-100 lg:hidden"
                >
                  <Menu
                    size={22}
                  />
                </button>

                {/* SEARCH */}
                <div className="relative hidden md:block">

                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Search..."
                    className="h-12 w-[320px] rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-slate-900 focus:bg-white"
                  />
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex items-center gap-4">

                {/* Notification */}
                <button className="relative rounded-2xl border border-slate-200 bg-white p-3 transition hover:bg-slate-100">

                  <Bell
                    size={20}
                  />

                  <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
                </button>

                {/* USER */}
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2">

                  <img
                    src="https://ui-avatars.com/api/?name=Parent"
                    alt="profile"
                    className="h-11 w-11 rounded-xl object-cover"
                  />

                  <div className="hidden md:block">

                    <h4 className="font-semibold text-slate-900">
                      Parent
                    </h4>

                    <p className="text-xs text-slate-500">
                      Premium Account
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* PAGE CONTENT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.25,
            }}
            className="p-4 md:p-8"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}