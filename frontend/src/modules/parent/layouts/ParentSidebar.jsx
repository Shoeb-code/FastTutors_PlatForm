import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import { motion } from "framer-motion";

import {
  LayoutDashboard,
  BookOpen,
  MessageCircle,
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

export default function ParentSidebar({
  closeSidebar,
}) {

  const navigate =
    useNavigate();

  const {
    user,
    logoutUser,
  } = useAuth();

  const navItems = [
    {
      name:
        "Dashboard",

      path:
        "/parent/dashboard",

      icon:
        LayoutDashboard,
    },

    {
      name:
        "My Tuition",

      path:
        "/parent/dashboard/posts",

      icon:
        BookOpen,
    },

    {
      name:
        "Tutor Responses",

      path:
        "/parent/dashboard/responses",

      icon:
        Users,
    },

    {
      name:
        "Messages",

      path:
        "/parent/dashboard/messages",

      icon:
        MessageCircle,
    },

    {
      name:
        "Profile",

      path:
        "/parent/dashboard/profile",

      icon:
        User,
    },

    {
      name:
        "Settings",

      path:
        "/parent/dashboard/settings",

      icon:
        Settings,
    },
  ];

  const handleLogout =
    () => {

      logoutUser();

      navigate("/");
    };

  return (
    <aside className="flex h-full flex-col bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">

      {/* HEADER */}
      <div className="border-b border-white/10 p-5">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-[24px] bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-500 shadow-xl">

              <GraduationCap
                size={28}
              />
            </div>

            <div>

              <h2 className="text-xl font-black">
                FastTutors
              </h2>

              <p className="text-sm text-slate-400">
                Parent Dashboard
              </p>
            </div>
          </div>

          {/* MOBILE CLOSE */}
          <button
            onClick={
              closeSidebar
            }
            className="rounded-xl p-2 text-slate-400 transition hover:bg-white/10 lg:hidden"
          >
            <X
              size={20}
            />
          </button>
        </div>

        {/* USER CARD */}
        <motion.div
          whileHover={{
            y: -2,
          }}
          className="mt-5 overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
        >

          <div className="flex items-center gap-4">

            <img
              src={
                user?.avatar ||
                `https://ui-avatars.com/api/?name=${
                  user?.name ||
                  "Parent"
                }`
              }
              alt="profile"
              className="h-14 w-14 rounded-[20px] border border-white/10 object-cover"
            />

            <div className="min-w-0 flex-1">

              <h4 className="truncate font-bold text-white">
                {user?.name ||
                  "Parent"}
              </h4>

              <p className="truncate text-sm text-slate-400">
                {user?.email}
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <button
          onClick={() =>
            navigate(
              "/parent/post-tuition"
            )
          }
          className="mt-5 flex h-14 w-full items-center justify-center gap-2 rounded-[22px] bg-gradient-to-r from-blue-600 to-indigo-600 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
        >

          <Plus
            size={18}
          />

          Post Tuition
        </button>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 overflow-y-auto px-4 py-5">

        <div className="space-y-2">

          {navItems.map(
            (item) => {

              const Icon =
                item.icon;

              return (
                <NavLink
                  key={
                    item.name
                  }
                  to={
                    item.path
                  }
                  onClick={
                    closeSidebar
                  }
                  className={({
                    isActive,
                  }) =>
                    `group relative flex items-center justify-between overflow-hidden rounded-[22px] px-4 py-4 transition-all duration-300 ${
                      isActive
                        ? "bg-white text-slate-900 shadow-xl"
                        : "text-slate-300 hover:bg-white/10"
                    }`
                  }
                >
                  {({
                    isActive,
                  }) => (
                    <>
                      {/* ACTIVE BAR */}
                      {isActive && (
                        <motion.div
                          layoutId="active-pill"
                          className="absolute left-0 top-3 h-10 w-1 rounded-r-full bg-blue-600"
                        />
                      )}

                      <motion.div
                        whileHover={{
                          x: 2,
                        }}
                        className="flex items-center gap-4"
                      >

                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                            isActive
                              ? "bg-slate-100"
                              : "bg-white/10"
                          }`}
                        >
                          <Icon
                            size={20}
                          />
                        </div>

                        <span className="font-semibold">
                          {
                            item.name
                          }
                        </span>
                      </motion.div>

                      <ChevronRight
                        size={18}
                        className={`transition ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover:opacity-100"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              );
            }
          )}
        </div>
      </div>

      {/* FOOTER */}
      <div className="border-t border-white/10 p-4">

        <button
          onClick={
            handleLogout
          }
          className="flex w-full items-center gap-4 rounded-[22px] bg-red-500/10 px-4 py-4 font-semibold text-red-400 transition hover:bg-red-500/20"
        >

          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/10">

            <LogOut
              size={20}
            />
          </div>

          Logout
        </button>
      </div>
    </aside>
  );
}