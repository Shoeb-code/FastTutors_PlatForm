import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  GraduationCap, ChevronDown, LayoutDashboard, BookOpen, 
  Coins, Settings, LogOut, Bell, UserCheck, Menu, X 
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logoutUser } = useAuth();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginDrawerOpen, setLoginDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile navigation tray automatically when routing happens
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
  }, [location]);

  const tutorLinks = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/tutor/dashboard", icon: LayoutDashboard },
    { name: "Recent Tuitions", path: "/recent-tuitions" },
    { name: "Applied Tuitions", path: "/tutors/applied-tuitions", icon: BookOpen },
  ];

  const parentLinks = [
    { name: "Dashboard", path: "/parent/dashboard", icon: LayoutDashboard },
    { name: "Recent Tuitions", path: "/recent-tuitions" },
    { name: "My Tuitions", path: "/parent/posts", icon: BookOpen },
    { name: "Find Tutors", path: "/find-tutors" },
  ];

  const publicLinks = [
    { name: "Home", path: "/" },
    { name: "Recent Tuitions", path: "/recent-tuitions" },
    { name: "Find Tutors", path: "/find-tutors" },
    { name: "Become Tutor", path: "/become-tutor" },
    { name: "Post Tuition", path: "/post-tuition" },
    { name: "About", path: "/about" },
  ];

  const navLinks = !isAuthenticated 
    ? publicLinks 
    : user?.role === "tutor"
      ? tutorLinks
      : user?.role === "parent"
        ? parentLinks
        : publicLinks;

  const handleLogout = () => {
    logoutUser();
    navigate("/");
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-md"
            : "bg-white border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-20 max-w-[1440px] items-center justify-between px-4 sm:px-6">
          
          {/* BRAND LOGO MARK */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
            <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-md group-hover:scale-105 transition-transform duration-200">
              <GraduationCap size={18} className="text-white sm:size-[22px]" />
            </div>
            <div>
              <h1 className="text-sm sm:text-lg font-black text-slate-900 tracking-tight leading-none">
                FastTutors
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5 font-medium">
                Premium Learning
              </p>
            </div>
          </Link>

          {/* DESKTOP CENTRAL ACTION ROUTING NAVIGATION BAR */}
          <nav className={`hidden md:flex items-center gap-1 rounded-xl p-1 border border-slate-200/60 shadow-inner ${
            user?.role === "parent" ? "bg-slate-100" : user?.role === "tutor" ? "bg-blue-50/50" : "bg-slate-50"
          }`}>
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `rounded-lg px-5 py-2.5 text-[14px] font-bold transition-all ${
                    isActive
                      ? "bg-slate-900 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP USER SESSION ACTION TRIGGERS */}
          <div className="hidden md:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <button
                  onClick={() => setLoginDrawerOpen(true)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-[16px] font-bold text-blue-700 transition-all hover:bg-slate-50 hover:border-blue-300"
                >
                  Login
                </button>
                <Link
                  to="/tutor-register"
                  className="rounded-xl bg-slate-900 px-4 py-2 text-[16px] font-bold text-white shadow-sm hover:bg-slate-800 transition-all"
                >
                  Get Started
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-3">
                {/* COIN COMPONENT BLOCK */}
                {user?.role === "tutor" && (
                  <div className="flex items-center gap-1.5 rounded-xl bg-amber-50 border border-amber-200/60 px-3 py-2 text-xs font-bold text-amber-700">
                    <Coins size={14} className="animate-pulse" />
                    <span>{user?.fastCoins ?? 0}</span>
                  </div>
                )}

                {/* NOTIFICATIONS CONTROL */}
                <button className="relative rounded-xl border border-slate-200 p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all">
                  <Bell size={16} />
                  <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 ring-2 ring-white" />
                </button>

                {/* DEPLOYED USER ACCORDION PROFILE LINK */}
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm hover:border-slate-300 transition-all text-left"
                  >
                    <img
                      src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "User")}&background=E2E8F0&color=0F172A`}
                      alt="profile avatar"
                      className="h-10 w-10 rounded-lg object-cover bg-slate-100"
                    />
                    <div className="hidden lg:block pr-1">
                      <h4 className="text-[16px] font-bold text-red-700 max-w-[100px] truncate leading-tight">{user?.name}</h4>
                      <p className="text-[14px] text-slate-700 font-medium capitalize mt-0.5">{user?.role}</p>
                    </div>
                    <ChevronDown size={18} className={`text-slate-600 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl"
                      >
                        <Link
                          to={user?.role === "parent" ? "/parent/profile" : "/tutor/edit-profile"}
                          className="flex items-center gap-2 rounded-lg px-3 py-2 sm:text-[16px] font-bold text-blue-700 hover:text-slate-900 hover:bg-blue-100 transition-all"
                        >
                          <Settings size={18} className="text-blue-600" />
                          My Profile
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2  sm:text-[16px] font-bold text-rose-600 hover:bg-rose-50 transition-all border-t border-slate-100 mt-1 pt-2"
                        >
                          <LogOut size={18} />
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* MOBILE VIEWPORT INTERACTION TRIGGER HAMBURGER BUTTON */}
          <div className="flex md:hidden items-center gap-2">
            {isAuthenticated && user?.role === "tutor" && (
              <div className="flex items-center gap-1 rounded-lg bg-amber-50 border border-amber-200/40 px-2 py-1 text-[11px] font-bold text-amber-700">
                <Coins size={12} />
                <span>{user?.fastCoins ?? 0}</span>
              </div>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg border border-slate-200 p-1.5  hover:bg-slate-50"
            >
              {mobileMenuOpen ? <X size={20} className="text-red-600 font-bold" /> : <Menu size={20} className="text-blue-500 font-bold" />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION OVERLAY INTERACTION TRAY */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-slate-200 bg-white shadow-inner overflow-hidden"
            >
              <div className="p-4 space-y-3">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      className={({ isActive }) =>
                        `rounded-lg px-3 py-2 text-xs font-bold transition-all ${
                          isActive
                            ? "bg-slate-900 text-white shadow-sm"
                            : "text-slate-600 hover:bg-slate-50"
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>

                <div className="border-t border-slate-100 pt-3">
                  {!isAuthenticated ? (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setLoginDrawerOpen(true);
                        }}
                        className="rounded-lg border border-slate-200 py-2 text-center text-xs font-bold text-slate-700 bg-white"
                      >
                        Login
                      </button>
                      <Link
                        to="/tutor-register"
                        className="rounded-lg bg-slate-900 py-2 text-center text-xs font-bold text-white shadow-sm"
                      >
                        Get Started
                      </Link>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-slate-50 rounded-xl p-2.5">
                      <div className="flex items-center gap-2">
                        <img
                          src={user?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "User")}`}
                          alt="avatar"
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                        <div>
                          <h4 className="sm:text-[16px] font-bold text-red-700 max-w-[120px] truncate leading-tight">{user?.name}</h4>
                          <p className="text-[14px] text-slate-600 capitalize mt-0.5">{user?.role}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Link
                          to={user?.role === "parent" ? "/parent/profile" : "/tutor/edit-profile"}
                          className="rounded-lg p-1.5 text-slate-500 bg-white border border-slate-200 hover:text-slate-900"
                        >
                          <Settings size={20} />
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="rounded-lg p-1.5 text-rose-600 bg-white border border-slate-200 hover:bg-rose-50"
                        >
                          <LogOut size={20} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ACCESS DRAWER CONTAINER COMPONENT */}
      <AnimatePresence>
        {loginDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLoginDrawerOpen(false)}
              className="fixed inset-0 z-[9998] bg-black/40 backdrop-blur-xs"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 240 }}
              className="fixed bottom-0 left-0 right-0 z-[9999] rounded-t-2xl sm:rounded-t-3xl bg-white shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="mx-auto max-w-xl px-4 py-5 sm:p-6 md:p-8">
                
                {/* DRAWER TOGGLE GESTURE ANCHOR */}
                <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-slate-200" />

                <div className="text-center">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    Welcome Back
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5 font-medium">
                    Choose how you want to log into FastTutors
                  </p>
                </div>

                <div className="mt-5 sm:mt-6 grid gap-3 sm:grid-cols-2">
                  {/* TUTOR ACTION TRIGGER */}
                  <button
                    onClick={() => {
                      setLoginDrawerOpen(false);
                      navigate("/login");
                    }}
                    className="flex flex-row sm:flex-col items-center sm:items-start text-left gap-3.5 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 sm:p-4 hover:bg-slate-50 hover:border-slate-300 transition-all"
                  >
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-sm">
                      <GraduationCap size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Login as Tutor</h3>
                      <p className="text-[11px] text-slate-400 font-medium mt-0.5 leading-snug hidden sm:block">
                        Access student pipelines, active matching systems, and edit your profile.
                      </p>
                    </div>
                  </button>

                  {/* PARENT ACTION TRIGGER */}
                  <button
                    onClick={() => {
                      setLoginDrawerOpen(false);
                      navigate("/parent-login");
                    }}
                    className="flex flex-row sm:flex-col items-center sm:items-start text-left gap-3.5 rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 sm:p-4 hover:bg-slate-50 hover:border-slate-300 transition-all"
                  >
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
                      <UserCheck size={18} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Login as Parent</h3>
                      <p className="text-[11px] text-slate-400 font-medium mt-0.5 leading-snug hidden sm:block">
                        Manage your tuition postings, view matched tutors, and authorize verify steps.
                      </p>
                    </div>
                  </button>
                </div>

                <button
                  onClick={() => setLoginDrawerOpen(false)}
                  className="mt-4 w-full rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-50 transition-all shadow-xs"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}