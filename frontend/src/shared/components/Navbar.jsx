// src/shared/components/Navbar.jsx

import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronDown, LayoutDashboard, BookOpen, 
  Coins, Settings, LogOut, Bell, UserCheck, Menu, X, GraduationCap,
  Sparkles, ArrowRight, User, Plus, ShoppingCart, Crown
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { getLocalSavedTutors } from "../utils/cartManager.js";
import logo from "../../../src/assets/logo.svg";
import TutorNotificationDropdown from "./TutorNotificationDropdown.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logoutUser } = useAuth();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginDrawerOpen, setLoginDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const profileRef = useRef(null);

  useEffect(() => {
    const updateCartCount = () => {
      const items = getLocalSavedTutors();
      setCartCount(items.length);
    };

    updateCartCount();
    window.addEventListener("fasttutors_cart_updated", updateCartCount);
    return () => window.removeEventListener("fasttutors_cart_updated", updateCartCount);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on outside click or navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const tutorLinks = [
    { name: "Dashboard", path: "/tutor/dashboard" },
    { name: "Browse Tuitions", path: "/recent-tuitions" },
    { name: "Applied Tuitions", path: "/tutors/applied-tuitions" },
    { name: "FastCoins", path: "/tutors/fastcoins" },
  ];

  const parentLinks = [
    { name: "Dashboard", path: "/parent/dashboard" },
    { name: "Subscription", path: "/parent/subscription" },
    { name: "My Tuitions", path: "/parent/posts" },
    { name: "Saved Tutors", path: "/parent/saved-tutors" },
    { name: "Find Tutors", path: "/find-tutors" },
  ];

  const publicLinks = [
    { name: "Find Tutors", path: "/find-tutors" },
    { name: "Pricing", path: "/pricing" },
    { name: "Tuition Requests", path: "/recent-tuitions" },
    { name: "By City", path: "/tutors/city" },
    { name: "Become a Tutor", path: "/become-tutor" },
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

  const avatarUrl = user?.avatar || user?.profilePhoto || 
    `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || "User")}&background=0f172a&color=ffffff&bold=true`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-all duration-200 ${
          scrolled
            ? "border-b border-slate-200/80 shadow-2xs"
            : "border-b border-slate-200/60"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1720px] items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
          
          {/* LEFT: BRAND LOGO */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={logo}
              alt="FastTutors"
              className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-102"
            />
          </Link>

          {/* CENTER: DESKTOP PILL NAVIGATION */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 bg-slate-100/60 p-1 rounded-2xl border border-slate-200/60">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-xl text-xs sm:text-[13px] font-semibold transition-all duration-150 ${
                    isActive
                      ? "bg-white text-slate-950 shadow-2xs border border-slate-200/60"
                      : "text-slate-600 hover:text-slate-950 hover:bg-white/60"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT: ACTIONS & USER PROFILE */}
          <div className="hidden md:flex items-center gap-2.5">
            {!isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setLoginDrawerOpen(true)}
                  className="rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-all cursor-pointer"
                >
                  Log In
                </button>
                <Link
                  to="/tutor-register"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-slate-800 transition-all active:scale-[0.98]"
                >
                  <span>Get Started</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                {/* PARENT QUICK ACTIONS */}
                {user?.role === "parent" && (
                  <div className="flex items-center gap-2">
                    <Link
                      to="/parent/post-tuition"
                      className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs shadow-indigo-600/20 hover:bg-indigo-700 transition active:scale-95"
                    >
                      <Plus size={14} strokeWidth={2.5} />
                      <span>Post Tuition</span>
                    </Link>

                    <button
                      onClick={() => navigate("/parent/saved-tutors")}
                      className="relative flex items-center justify-center rounded-xl border border-slate-200/80 bg-white p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
                      title="Shortlisted Tutors Cart"
                    >
                      <ShoppingCart size={17} />
                      {cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-black text-white shadow-xs">
                          {cartCount}
                        </span>
                      )}
                    </button>
                  </div>
                )}

                {/* TUTOR FASTCOINS PILL */}
                {user?.role === "tutor" && (
                  <button
                    onClick={() => navigate("/tutors/fastcoins")}
                    className="group relative inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white hover:border-blue-400 hover:bg-blue-50/20 pl-2 pr-2.5 py-1.5 transition-all duration-200 shadow-2xs hover:shadow-xs cursor-pointer active:scale-[0.98]"
                    title="FastCoins Wallet - Click to manage or buy coins"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-white shadow-2xs shadow-amber-500/25 ring-1 ring-amber-400/40 shrink-0 group-hover:scale-105 transition-transform">
                      <Coins size={13} className="fill-amber-100/30 text-white" />
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xs font-black text-slate-900 tabular-nums group-hover:text-blue-600 transition-colors">
                        {user?.fastCoins ?? 0}
                      </span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider hidden sm:inline">
                        Coins
                      </span>
                    </div>
                    <div className="flex h-4 w-4 items-center justify-center rounded-md bg-blue-50 border border-blue-200/70 text-blue-600 group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all shrink-0 ml-0.5">
                      <Plus size={10} strokeWidth={3} />
                    </div>
                  </button>
                )}

                {/* NOTIFICATIONS */}
                {user?.role === "tutor" ? (
                  <TutorNotificationDropdown />
                ) : (
                  <button 
                    onClick={() => navigate("/parent/dashboard")}
                    className="relative rounded-xl border border-slate-200/80 bg-white p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
                    title="Dashboard Notifications"
                  >
                    <Bell size={16} />
                  </button>
                )}

                {/* USER PROFILE DROPDOWN */}
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white p-1.5 hover:border-slate-300 hover:bg-slate-50/80 transition-all text-left shadow-2xs cursor-pointer"
                  >
                    <img
                      src={avatarUrl}
                      alt={user?.name || "Avatar"}
                      className="h-8 w-8 rounded-lg object-cover ring-1 ring-slate-200 bg-slate-100"
                    />
                    <div className="hidden lg:block pr-1 min-w-0">
                      <p className="text-xs font-bold text-slate-900 max-w-[120px] truncate leading-tight">
                        {user?.name || "Account"}
                      </p>
                      <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                        {user?.role || "Member"}
                      </p>
                    </div>
                    <ChevronDown
                      size={15}
                      className={`text-slate-400 transition-transform duration-200 ${
                        profileOpen ? "rotate-180 text-slate-700" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-slate-900/5 z-50"
                      >
                        {/* Profile Header Inside Dropdown */}
                        <div className="px-3 py-2.5 border-b border-slate-100">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {user?.name}
                          </p>
                          <p className="text-[11px] text-slate-500 truncate mt-0.5">
                            {user?.email}
                          </p>
                        </div>

                        {/* Dropdown Options */}
                        <div className="py-1 space-y-0.5">
                          <Link
                            to={user?.role === "parent" ? "/parent/dashboard" : "/tutor/dashboard"}
                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                          >
                            <LayoutDashboard size={15} className="text-slate-500" />
                            <span>Dashboard</span>
                          </Link>

                          <Link
                            to={user?.role === "parent" ? "/parent/profile" : "/tutor/edit-profile"}
                            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                          >
                            <Settings size={15} className="text-slate-500" />
                            <span>Profile Settings</span>
                          </Link>

                          {user?.role === "parent" && (
                            <>
                              <Link
                                to="/parent/subscription"
                                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                              >
                                <Crown size={15} className="text-amber-500" />
                                <span>Subscription & Unlocks</span>
                              </Link>
                              <Link
                                to="/parent/posts"
                                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                              >
                                <BookOpen size={15} className="text-slate-500" />
                                <span>My Tuition Requests</span>
                              </Link>
                              <Link
                                to="/parent/saved-tutors"
                                className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                              >
                                <div className="flex items-center gap-2">
                                  <ShoppingCart size={15} className="text-slate-500" />
                                  <span>Shortlisted Cart</span>
                                </div>
                                {cartCount > 0 && (
                                  <span className="rounded-lg bg-indigo-50 border border-indigo-200/60 px-2 py-0.5 text-[11px] font-bold text-indigo-700 tabular-nums">
                                    {cartCount}
                                  </span>
                                )}
                              </Link>
                              <Link
                                to="/parent/post-tuition"
                                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors"
                              >
                                <Plus size={15} />
                                <span>Post New Tuition</span>
                              </Link>
                            </>
                          )}

                          {user?.role === "tutor" && (
                            <>
                              <Link
                                to="/tutors/applied-tuitions"
                                className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                              >
                                <BookOpen size={15} className="text-slate-500" />
                                <span>Applied Tuitions</span>
                              </Link>
                              <Link
                                to="/tutors/fastcoins"
                                className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-950 hover:bg-slate-100 transition-colors"
                              >
                                <div className="flex items-center gap-2">
                                  <Coins size={15} className="text-amber-500" />
                                  <span>FastCoins Wallet</span>
                                </div>
                                <span className="rounded-lg bg-amber-50 border border-amber-200/60 px-2 py-0.5 text-[11px] font-bold text-amber-800 tabular-nums">
                                  {user?.fastCoins ?? 0}
                                </span>
                              </Link>
                            </>
                          )}
                        </div>

                        {/* Sign Out */}
                        <div className="border-t border-slate-100 pt-1">
                          <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <LogOut size={15} />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex md:hidden items-center gap-2">
            {isAuthenticated && user?.role === "parent" && (
              <button
                onClick={() => navigate("/parent/saved-tutors")}
                className="relative flex items-center justify-center rounded-xl border border-slate-200/90 bg-white p-2 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                title="Shortlisted Tutors Cart"
                aria-label="Shortlisted Cart"
              >
                <ShoppingCart size={17} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-black text-white shadow-xs">
                    {cartCount}
                  </span>
                )}
              </button>
            )}

            {isAuthenticated && user?.role === "tutor" && (
              <>
                <button
                  onClick={() => navigate("/tutors/fastcoins")}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white hover:border-blue-300 pl-1.5 pr-2 py-1 text-xs font-bold text-slate-900 shadow-2xs active:scale-95 transition-all cursor-pointer"
                  title="FastCoins Balance"
                >
                  <div className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-white shadow-2xs shrink-0">
                    <Coins size={11} className="fill-amber-100/30 text-white" />
                  </div>
                  <span className="text-xs font-black text-slate-900 tabular-nums">
                    {user?.fastCoins ?? 0}
                  </span>
                  <div className="flex h-3.5 w-3.5 items-center justify-center rounded-xs bg-blue-50 text-blue-600">
                    <Plus size={8} strokeWidth={3} />
                  </div>
                </button>
                <TutorNotificationDropdown />
              </>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-xl border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION DRAWER */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden border-b border-slate-200 bg-white shadow-lg overflow-hidden"
            >
              <div className="p-4 space-y-4">
                {/* Navigation links */}
                <div className="grid grid-cols-2 gap-1.5">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      end={link.path === "/"}
                      className={({ isActive }) =>
                        `px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                          isActive
                            ? "bg-slate-900 text-white"
                            : "text-slate-700 bg-slate-50 hover:bg-slate-100"
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  ))}
                </div>

                {/* User section in mobile */}
                <div className="border-t border-slate-100 pt-3 space-y-2.5">
                  {isAuthenticated && user?.role === "tutor" && (
                    <div className="flex items-center justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-r from-blue-50/40 via-white to-indigo-50/30 p-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-white shadow-xs shrink-0">
                          <Coins size={16} className="fill-amber-100/30 text-white" />
                        </div>
                        <div>
                          <div className="flex items-baseline gap-1">
                            <span className="text-sm font-black text-slate-900 tabular-nums">
                              {user?.fastCoins ?? 0}
                            </span>
                            <span className="text-[11px] font-bold text-slate-500">FastCoins</span>
                          </div>
                          <p className="text-[10px] text-slate-500 font-medium">Balance for lead unlocks</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          navigate("/tutors/fastcoins");
                        }}
                        className="inline-flex items-center gap-1 rounded-xl bg-blue-600 px-2.5 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-blue-700 active:scale-95 transition-all cursor-pointer"
                      >
                        <Plus size={11} strokeWidth={3} />
                        <span>Top Up</span>
                      </button>
                    </div>
                  )}

                  {isAuthenticated && user?.role === "parent" && (
                    <Link
                      to="/parent/post-tuition"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs shadow-xs hover:bg-indigo-700 active:scale-95 transition"
                    >
                      <Plus size={14} strokeWidth={2.5} />
                      <span>Post New Tuition</span>
                    </Link>
                  )}
                  {!isAuthenticated ? (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setLoginDrawerOpen(true);
                        }}
                        className="rounded-xl border border-slate-200 py-2.5 text-center text-xs font-bold text-slate-800 bg-white hover:bg-slate-50 transition-colors"
                      >
                        Log In
                      </button>
                      <Link
                        to="/tutor-register"
                        className="rounded-xl bg-slate-950 py-2.5 text-center text-xs font-bold text-white shadow-xs hover:bg-slate-800 transition-colors"
                      >
                        Get Started
                      </Link>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-slate-50/80 rounded-2xl p-3 border border-slate-200/80">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={avatarUrl}
                          alt="avatar"
                          className="h-10 w-10 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">
                            {user?.name}
                          </p>
                          <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                            {user?.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <Link
                          to={user?.role === "parent" ? "/parent/profile" : "/tutor/edit-profile"}
                          className="rounded-xl p-2 text-slate-600 bg-white border border-slate-200/80 hover:text-slate-950 transition-colors shadow-2xs"
                        >
                          <Settings size={16} />
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="rounded-xl p-2 text-rose-600 bg-white border border-slate-200/80 hover:bg-rose-50 transition-colors shadow-2xs"
                        >
                          <LogOut size={16} />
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

      {/* LOGIN SELECTION MODAL (SAAS DRAWER) */}
      <AnimatePresence>
        {loginDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLoginDrawerOpen(false)}
              className="fixed inset-0 z-[9998] bg-slate-950/60 backdrop-blur-sm"
            />

            <motion.div
              initial={{ y: "100%", opacity: 0.8 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="fixed bottom-0 left-0 right-0 z-[9999] max-h-[90vh] overflow-y-auto rounded-t-3xl border-t border-slate-200 bg-white p-6 shadow-2xl backdrop-blur-2xl sm:p-8"
            >
              <div className="mx-auto max-w-lg">
                <div className="mx-auto mb-6 h-1 w-10 rounded-full bg-slate-300" />

                <div className="space-y-1.5 text-center">
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                    Welcome to FastTutors
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    Choose your portal to sign in to your dashboard
                  </p>
                </div>

                <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                  {/* Tutor Login Option */}
                  <button
                    onClick={() => {
                      setLoginDrawerOpen(false);
                      navigate("/login");
                    }}
                    className="group flex flex-col items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 text-left transition-all hover:border-slate-900 hover:shadow-md cursor-pointer"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-xs group-hover:scale-105 transition-transform">
                      <GraduationCap size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Tutor Portal
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                        Access student inquiries, manage availability and unlock leads.
                      </p>
                    </div>
                  </button>

                  {/* Parent Login Option */}
                  <button
                    onClick={() => {
                      setLoginDrawerOpen(false);
                      navigate("/parent-login");
                    }}
                    className="group flex flex-col items-start gap-3 rounded-2xl border border-slate-200/90 bg-white p-5 text-left transition-all hover:border-indigo-600 hover:shadow-md cursor-pointer"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs group-hover:scale-105 transition-transform">
                      <UserCheck size={22} />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        Parent & Student
                      </h3>
                      <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                        Track tuition postings, review applications and hire verified tutors.
                      </p>
                    </div>
                  </button>
                </div>

                <button
                  onClick={() => setLoginDrawerOpen(false)}
                  className="mt-6 w-full rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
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