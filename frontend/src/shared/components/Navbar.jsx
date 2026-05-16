import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  Menu,
  X,
  GraduationCap,
  ChevronDown,
  LayoutDashboard,
  BookOpen,
  MessageCircle,
  CalendarDays,
  Coins,
  Settings,
  LogOut,
  Bell,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

// import auth context/store
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const navigate = useNavigate();

  const {user,isAuthenticated,logoutUser,} = useAuth();
  const [open, setOpen] = useState(false);
  const [profileOpen,setProfileOpen,] = useState(false);
  const [scrolled,setScrolled,] = useState(false);

  useEffect(() => {
    const handleScroll =() => { 
      setScrolled( window.scrollY > 20);
      };

    window.addEventListener("scroll",handleScroll);
    return () =>window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  // Role Based Links
  const tutorLinks = [
    {
      name: "Dashboard",
      path: "/tutor/dashboard",
      icon:LayoutDashboard,
    },

    {
      name: "Students",
      path: "/students",
      icon:BookOpen,
    },

    {
      name:"Bookings",
      path:"/bookings",
      icon:CalendarDays,
    },

    {
      name: "Messages",
      path:"/messages",
      icon:MessageCircle,
    },
  ];

  const publicLinks = [
    {
      name:"Home",
      path: "/",
    },

    {
      name: "Find Tutors",
      path:"/tutors",
    },

    {
      name: "Become Tutor",
      path: "/become-tutor",
    },

    {
      name:"About",
      path: "/about",
    },
  ];

  const navLinks = isAuthenticated && user?.role ==="tutor"? tutorLinks : publicLinks;

  const handleLogout =() => {
      logoutUser();
      navigate("/");
    };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-2xl"
          : "bg-white/70 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between px-4 md:px-6">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
            <GraduationCap
              size={24}
              className="text-white"
            />
          </div>

          <div>
            <h1 className="text-xl font-black text-slate-900">
              FastTutors
            </h1>

            <p className="text-xs text-slate-500">
              Premium Learning
            </p>
          </div>
        </Link>

        {/* Nav */}
        <nav className="hidden items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm md:flex">
          {navLinks.map(
            (link) => (
              <NavLink
                key={
                  link.name
                }
                to={
                  link.path
                }
                className={({isActive,}) =>
                  `rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`
                }
              >
                {
                  link.name
                }
              </NavLink>
            )
          )}
        </nav>

        {/* RIGHT */}
        {!isAuthenticated ? (
          <div className="hidden items-center gap-3 md:flex">
            <Link
              to="/login"
              className="rounded-2xl border border-slate-200 px-5 py-2.5 font-semibold text-slate-700"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-2xl bg-slate-900 px-6 py-2.5 font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        ) : (
          <div className="hidden items-center gap-4 md:flex">

            {/* Coins */}
            <div className="flex items-center gap-2 rounded-2xl bg-amber-50 px-4 py-3 font-semibold text-amber-700">
              <Coins
                size={18}
              />

              1,250
            </div>

            {/* Notification */}
            <button className="relative rounded-2xl border border-slate-200 p-3 hover:bg-slate-100">
              <Bell
                size={20}
              />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
            </button>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() =>
                  setProfileOpen(
                    !profileOpen
                  )
                }
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm"
              >
                <img
                  src={ user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`
                  }
                  alt="profile"
                  className="h-11 w-11 rounded-xl object-cover"
                />

                <div className="text-left">
                  <h4 className="font-semibold text-slate-900">
                    {
                      user?.name
                    }
                  </h4>

                  <p className="text-xs text-slate-500 capitalize">
                    {
                      user?.role
                    }
                  </p>
                </div>

                <ChevronDown
                  size={18}
                />
              </button>

              {/* Dropdown */}
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 10,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: 10,
                    }}
                    className="absolute right-0 mt-3 w-64 rounded-[28px] border border-slate-200 bg-white p-3 shadow-2xl"
                  >
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 rounded-2xl text-black px-4 py-3 hover:bg-slate-100"
                    >
                      <Settings
                        size={18}
                      />
                      My Profile
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-red-500 hover:bg-red-50"
                    >
                      <LogOut
                        size={18}
                      />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}