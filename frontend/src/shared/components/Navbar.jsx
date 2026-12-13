import { useEffect, useState, useRef } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  LayoutDashboard,
  Coins,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  ArrowRight,
  User,
  Plus,
  ShoppingCart,
  GraduationCap,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { getLocalSavedTutors } from "../utils/cartManager.js";
import logo from "../../../src/assets/logo.svg";
import TutorNotificationDropdown from "./TutorNotificationDropdown.jsx";
import { PUBLIC_MEGA_MENUS, PUBLIC_DIRECT_LINKS } from "./NavbarMenus.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logoutUser } = useAuth();
  const shouldReduceMotion = useReducedMotion();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [loginDrawerOpen, setLoginDrawerOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(() => getLocalSavedTutors().length);
  const [trackedPathname, setTrackedPathname] = useState(location.pathname);

  if (trackedPathname !== location.pathname) {
    setTrackedPathname(location.pathname);
    if (mobileMenuOpen) setMobileMenuOpen(false);
    if (profileOpen) setProfileOpen(false);
    if (activeMegaMenu) setActiveMegaMenu(null);
  }

  const profileRef = useRef(null);
  const navRef = useRef(null);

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
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close dropdowns on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
      if (navRef.current && !navRef.current.contains(e.target)) {
        setActiveMegaMenu(null);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMegaMenu(null);
        setProfileOpen(false);
        setMobileMenuOpen(false);
        setLoginDrawerOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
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

  const authNavLinks =
    user?.role === "tutor"
      ? tutorLinks
      : user?.role === "parent"
      ? parentLinks
      : [];

  const handleLogout = () => {
    logoutUser();
    setProfileOpen(false);
    navigate("/");
  };

  const avatarUrl =
    user?.avatar ||
    user?.profilePhoto ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || "User"
    )}&background=0f172a&color=ffffff&bold=true`;

  const dropdownMotion = shouldReduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.1 } }
    : {
        initial: { opacity: 0, y: 8, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 6, scale: 0.98 },
        transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
      };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-2xs"
            : "bg-white/95 backdrop-blur-xs border-b border-slate-200/60"
        }`}
      >
        <div
          ref={navRef}
          className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8"
        >
          {/* LEFT: BRAND LOGO */}
          <Link
            to="/"
            aria-label="FastTutors Home"
            className="flex items-center gap-2.5 shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
          >
            <img
              src={logo}
              alt="FastTutors"
              width={47}
              height={32}
              loading="eager"
              decoding="async"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* CENTER: DESKTOP NAVIGATION */}
          {!isAuthenticated ? (
            <nav
              aria-label="Main navigation"
              className="hidden md:flex items-center gap-1"
            >
              {Object.values(PUBLIC_MEGA_MENUS).map((menu) => {
                const isOpen = activeMegaMenu === menu.id;
                return (
                  <div
                    key={menu.id}
                    className="relative"
                    onMouseEnter={() => setActiveMegaMenu(menu.id)}
                    onMouseLeave={() => setActiveMegaMenu(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setActiveMegaMenu(isOpen ? null : menu.id)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                        isOpen
                          ? "bg-slate-100 text-slate-950"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                      }`}
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        size={14}
                        className={`text-slate-400 transition-transform duration-150 ${
                          isOpen ? "rotate-180 text-slate-700" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          {...dropdownMotion}
                          role="menu"
                          aria-label={`${menu.label} submenu`}
                          className="absolute left-0 top-full pt-2 w-[380px] z-50"
                        >
                          <div className="rounded-2xl border border-slate-200/90 bg-white p-2 shadow-xl shadow-slate-900/8 ring-1 ring-slate-950/5">
                            <div className="grid gap-1">
                              {menu.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    role="menuitem"
                                    onClick={() => setActiveMegaMenu(null)}
                                    className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:bg-slate-50 focus-visible:ring-2 focus-visible:ring-slate-900"
                                  >
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-slate-50 text-slate-600 transition-colors group-hover:border-slate-300 group-hover:bg-white group-hover:text-slate-950">
                                      <Icon size={17} />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-[13.5px] font-semibold text-slate-900 group-hover:text-slate-950">
                                        {item.title}
                                      </p>
                                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                                        {item.description}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {PUBLIC_DIRECT_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                      isActive
                        ? "bg-slate-100 text-slate-950 font-semibold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          ) : (
            <nav
              aria-label="Account navigation"
              className="hidden md:flex items-center gap-1 rounded-xl border border-slate-200/70 bg-slate-50/80 p-1"
            >
              {authNavLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                      isActive
                        ? "bg-white text-slate-950 font-semibold shadow-2xs ring-1 ring-slate-200/70"
                        : "text-slate-600 hover:text-slate-950 hover:bg-white/60"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          )}

          {/* RIGHT: ACTIONS & USER PROFILE */}
          <div className="hidden md:flex items-center gap-2.5">
            {!isAuthenticated ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLoginDrawerOpen(true)}
                  className="rounded-lg px-3.5 py-2 text-[13.5px] font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                >
                  Log in
                </button>
                <Link
                  to="/tutor-register"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950 px-3.5 py-2 text-[13.5px] font-semibold text-white shadow-xs hover:bg-slate-800 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
                >
                  <span>Get Started</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                {user?.role === "parent" && (
                  <div className="flex items-center gap-2">
                    <Link
                      to="/parent/post-tuition"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700 transition active:scale-[0.98]"
                    >
                      <Plus size={14} strokeWidth={2.5} />
                      <span>Post Tuition</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => navigate("/parent/saved-tutors")}
                      aria-label="Shortlisted Tutors"
                      className="relative flex items-center justify-center rounded-lg border border-slate-200/80 bg-white p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
                    >
                      <ShoppingCart size={17} />
                      {cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white shadow-xs">
                          {cartCount}
                        </span>
                      )}
                    </button>
                  </div>
                )}

                {user?.role === "tutor" && (
                  <button
                    type="button"
                    onClick={() => navigate("/tutors/fastcoins")}
                    className="group inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white hover:border-blue-400 hover:bg-blue-50/20 pl-2 pr-2.5 py-1.5 transition-all shadow-2xs cursor-pointer"
                    title="FastCoins Wallet"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-amber-400 to-amber-600 text-white shrink-0">
                      <Coins size={13} />
                    </div>
                    <span className="text-xs font-bold text-slate-900 tabular-nums">
                      {user?.fastCoins ?? 0}
                    </span>
                  </button>
                )}

                {user?.role === "tutor" ? (
                  <TutorNotificationDropdown />
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate("/parent/dashboard")}
                    aria-label="Dashboard Notifications"
                    className="relative rounded-lg border border-slate-200/80 bg-white p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all shadow-2xs cursor-pointer"
                  >
                    <Bell size={16} />
                  </button>
                )}

                {/* USER PROFILE DROPDOWN */}
                <div className="relative" ref={profileRef}>
                  <button
                    type="button"
                    aria-expanded={profileOpen}
                    aria-haspopup="true"
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white p-1.5 hover:border-slate-300 hover:bg-slate-50/80 transition-all text-left shadow-2xs cursor-pointer"
                  >
                    <img
                      src={avatarUrl}
                      alt={user?.name || "User avatar"}
                      className="h-7 w-7 rounded-md object-cover ring-1 ring-slate-200 bg-slate-100"
                    />
                    <div className="hidden lg:block pr-1 min-w-0">
                      <p className="text-xs font-semibold text-slate-900 max-w-[110px] truncate leading-tight">
                        {user?.name || "Account"}
                      </p>
                      <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                        {user?.role || "Member"}
                      </p>
                    </div>
                    <ChevronDown
                      size={14}
                      className={`text-slate-400 transition-transform duration-150 ${
                        profileOpen ? "rotate-180 text-slate-700" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        {...dropdownMotion}
                        role="menu"
                        className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200/90 bg-white p-1.5 shadow-xl shadow-slate-900/8 z-50"
                      >
                        <Link
                          to={
                            user?.role === "tutor"
                              ? "/tutor/dashboard"
                              : "/parent/dashboard"
                          }
                          role="menuitem"
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                        >
                          <LayoutDashboard size={15} />
                          <span>Dashboard</span>
                        </Link>
                        <Link
                          to={
                            user?.role === "tutor"
                              ? "/tutor/edit-profile"
                              : "/parent/settings"
                          }
                          role="menuitem"
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                        >
                          <Settings size={15} />
                          <span>
                            {user?.role === "tutor" ? "Edit Profile" : "Settings"}
                          </span>
                        </Link>
                        <div className="my-1 border-t border-slate-100" />
                        <button
                          type="button"
                          onClick={handleLogout}
                          role="menuitem"
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                        >
                          <LogOut size={15} />
                          <span>Log out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <div className="flex md:hidden items-center gap-2">
            {isAuthenticated && user?.role === "parent" && (
              <button
                type="button"
                onClick={() => navigate("/parent/saved-tutors")}
                aria-label="Shortlisted Tutors"
                className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-700"
              >
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE SLIDE-IN DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.05 : 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
            />
            <motion.aside
              initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-slate-200/80 px-5">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2"
                >
                  <img src={logo} alt="FastTutors" className="h-7 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
                {!isAuthenticated ? (
                  <>
                    {Object.values(PUBLIC_MEGA_MENUS).map((menu) => {
                      const isExpanded = mobileAccordion === menu.id;
                      return (
                        <div
                          key={menu.id}
                          className="rounded-xl border border-slate-200/70 bg-slate-50/50 overflow-hidden"
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setMobileAccordion(isExpanded ? null : menu.id)
                            }
                            className="flex w-full items-center justify-between px-4 py-3 text-sm font-semibold text-slate-900 cursor-pointer"
                          >
                            <span>{menu.label}</span>
                            <ChevronDown
                              size={16}
                              className={`text-slate-400 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isExpanded && (
                            <div className="border-t border-slate-200/60 bg-white px-2 py-2 space-y-1">
                              {menu.items.map((item) => {
                                const Icon = item.icon;
                                return (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                                  >
                                    <Icon size={16} className="text-slate-500" />
                                    <span>{item.title}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div className="pt-1 space-y-1">
                      {PUBLIC_DIRECT_LINKS.map((link) => (
                        <NavLink
                          key={link.path}
                          to={link.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                              isActive
                                ? "bg-slate-100 text-slate-950"
                                : "text-slate-700 hover:bg-slate-50"
                            }`
                          }
                        >
                          {link.name}
                        </NavLink>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-1">
                    {authNavLinks.map((link) => (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                            isActive
                              ? "bg-slate-100 text-slate-950"
                              : "text-slate-700 hover:bg-slate-50"
                          }`
                        }
                      >
                        {link.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-slate-200/80 p-4 space-y-2.5 bg-slate-50/60">
                {!isAuthenticated ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setLoginDrawerOpen(true);
                      }}
                      className="flex h-11 w-full items-center justify-center rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
                    >
                      Log in
                    </button>
                    <Link
                      to="/tutor-register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-slate-950 text-sm font-semibold text-white hover:bg-slate-800"
                    >
                      <span>Get Started</span>
                      <ArrowRight size={15} />
                    </Link>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 text-sm font-semibold text-rose-600 hover:bg-rose-100 cursor-pointer"
                  >
                    <LogOut size={16} />
                    <span>Log out</span>
                  </button>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* LOGIN ROLE MODAL */}
      <AnimatePresence>
        {loginDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLoginDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            />
            <motion.div
              {...dropdownMotion}
              role="dialog"
              aria-modal="true"
              aria-labelledby="login-modal-title"
              className="relative z-10 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2
                    id="login-modal-title"
                    className="text-lg font-bold text-slate-950"
                  >
                    Log in to FastTutors
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Choose your account type to continue
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLoginDrawerOpen(false)}
                  aria-label="Close login dialog"
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid gap-3">
                <Link
                  to="/parent-login"
                  onClick={() => setLoginDrawerOpen(false)}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-4 hover:border-slate-900 hover:bg-slate-50 transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      Parent / Student
                    </p>
                    <p className="text-xs text-slate-500">
                      Manage tuition posts and shortlisted tutors
                    </p>
                  </div>
                </Link>

                <Link
                  to="/login"
                  onClick={() => setLoginDrawerOpen(false)}
                  className="flex items-center gap-3.5 rounded-xl border border-slate-200 p-4 hover:border-slate-900 hover:bg-slate-50 transition-all"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-900">
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      Tutor
                    </p>
                    <p className="text-xs text-slate-500">
                      Access tuition leads, FastCoins, and profile
                    </p>
                  </div>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
