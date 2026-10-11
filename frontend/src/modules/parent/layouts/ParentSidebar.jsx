import { NavLink, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  ShoppingCart,
  User,
  Settings,
  LogOut,
  GraduationCap,
  ChevronRight,
  Users,
  Plus,
  X,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext.jsx";

export default function ParentSidebar({ closeSidebar }) {
  const navigate = useNavigate();
  const { user, logoutUser } = useAuth();

  const navItems = [
    {
      name: "Dashboard",
      path: "/parent/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "My Tuition",
      path: "/parent/posts",
      icon: BookOpen,
    },
    {
      name: "Saved Tutors",
      path: "/parent/saved-tutors",
      icon: ShoppingCart,
    },
    {
      name: "Find Tutors",
      path: "/find-tutors",
      icon: Users,
    },
    {
      name: "Profile",
      path: "/parent/profile",
      icon: User,
    },
    {
      name: "Settings",
      path: "/parent/settings",
      icon: Settings,
    },
  ];

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <aside className="relative flex h-full w-full flex-col bg-slate-950 text-slate-100 border-r border-slate-800/60 shadow-2xl overflow-hidden select-none">
      
      {/* BACKGROUND ACCENTS */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-indigo-600/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl" />

      {/* HEADER SECTION */}
      <div className="relative border-b border-slate-800/80 p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-sky-400 shadow-lg shadow-indigo-500/25">
              <GraduationCap size={26} className="text-white" />
              <div className="absolute inset-0 rounded-2xl border border-white/20" />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-lg font-bold tracking-tight text-white">
                  FastTutors
                </h2>
                <span className="rounded-md bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-400 border border-indigo-500/20">
                  Parent
                </span>
              </div>
              <p className="text-xs font-medium text-slate-400">
                Management Suite
              </p>
            </div>
          </div>

          {/* MOBILE CLOSE BUTTON */}
          <button
            onClick={closeSidebar}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-slate-400 border border-slate-800 transition hover:bg-slate-800 hover:text-white active:scale-95 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* QUICK ACTION BUTTON */}
        <div className="mt-5">
          <button
            onClick={() => {
              navigate("/parent/post-tuition");
              closeSidebar && closeSidebar();
            }}
            className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-indigo-600 p-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:bg-indigo-500 active:scale-[0.98]"
          >
            <Plus size={18} className="transition-transform group-hover:rotate-90 duration-300" />
            <span>Post New Tuition</span>
          </button>
        </div>
      </div>

      {/* NAVIGATION ITEMS */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-none">
        <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
          Main Navigation
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/parent/dashboard"}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `group relative flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-600/10 text-white border border-indigo-500/30"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200 border border-transparent"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* ACTIVE BACKGROUND PILL */}
                  {isActive && (
                    <motion.div
                      layoutId="active-sidebar-pill"
                      className="absolute inset-0 rounded-xl bg-indigo-600/10"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}

                  {/* ACTIVE LEFT BAR */}
                  {isActive && (
                    <span className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-indigo-500" />
                  )}

                  <div className="relative flex items-center gap-3.5 z-10">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                          : "bg-slate-900 text-slate-400 border border-slate-800/80 group-hover:text-slate-200 group-hover:border-slate-700"
                      }`}
                    >
                      <Icon size={18} />
                    </div>

                    <span className="font-semibold">{item.name}</span>
                  </div>

                  <ChevronRight
                    size={16}
                    className={`relative z-10 transition-transform duration-200 ${
                      isActive
                        ? "text-indigo-400 translate-x-0 opacity-100"
                        : "text-slate-600 -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          );
        })}
      </div>

      {/* USER PROFILE CARD & FOOTER */}
      <div className="relative border-t border-slate-800/80 p-4 space-y-3 bg-slate-950/50">
        
        {/* LOGGED IN USER INFO */}
        {user && (
          <div className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 p-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-400 font-bold text-sm border border-indigo-500/30">
              {user.name ? user.name.charAt(0).toUpperCase() : "P"}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="truncate text-xs font-bold text-white">
                {user.name || "Parent User"}
              </p>
              <p className="truncate text-[11px] text-slate-400">
                {user.email || "parent@fasttutors.com"}
              </p>
            </div>
          </div>
        )}

        {/* LOGOUT BUTTON */}
        <button
          onClick={handleLogout}
          className="group flex w-full items-center justify-between rounded-xl border border-rose-500/20 bg-rose-500/5 px-3.5 py-2.5 text-xs font-semibold text-rose-400 transition-all duration-200 hover:bg-rose-500/10 hover:border-rose-500/30 active:scale-[0.98]"
        >
          <div className="flex items-center gap-2.5">
            <LogOut size={16} className="transition-transform group-hover:-translate-x-0.5" />
            <span>Sign Out</span>
          </div>
        </button>
      </div>
    </aside>
  );
}