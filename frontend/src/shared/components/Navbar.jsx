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
  Search,
  MapPin,
  FilePlus2,
  Bookmark,
  BookOpen,
  UserPlus,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext.jsx";
import { useCmsBootstrap } from "../../hooks/useCmsBootstrap.js";
import { getLocalSavedTutors } from "../utils/cartManager.js";
import logo from "../../../src/assets/logo.svg";
import TutorNotificationDropdown from "./TutorNotificationDropdown.jsx";
import {
  PUBLIC_MEGA_MENUS,
  PUBLIC_DIRECT_LINKS,
  isPublicMenuActive,
} from "./NavbarMenus.jsx";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logoutUser } = useAuth();
  const cmsBootstrap = useCmsBootstrap();
  const shouldReduceMotion = useReducedMotion();

  const ICON_MAP = {
    Search,
    MapPin,
    FilePlus2,
    Bookmark,
    GraduationCap,
    BookOpen,
    UserPlus,
  };

  const cmsNav = cmsBootstrap?.navigation;
  const effectiveMegaMenus = Array.isArray(cmsNav?.megaMenus)
    ? cmsNav.megaMenus
        .filter((m) => m && m.enabled !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((m) => ({
          ...m,
          items: (m.items || [])
            .filter((it) => it && it.enabled !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((it) => ({
              ...it,
              icon: ICON_MAP[it.iconName] || Search,
            })),
        }))
    : Object.values(PUBLIC_MEGA_MENUS);

  const effectiveDirectLinks = Array.isArray(cmsNav?.directLinks)
    ? cmsNav.directLinks
        .filter((l) => l && l.enabled !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : PUBLIC_DIRECT_LINKS;

  const loginLabel = cmsNav?.loginLabel || "Log in";
  const primaryCtaLabel = cmsNav?.primaryCtaLabel || "Get Started";
  const primaryCtaHref = cmsNav?.primaryCtaHref || "/tutor-register";
  const siteLogoUrl = cmsBootstrap?.settings?.logoUrl || logo;
  const announcementBanner = cmsBootstrap?.settings?.announcementBanner;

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
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  const adminLinks = [
    { name: "CMS Overview", path: "/admin/cms" },
    { name: "Pages", path: "/admin/cms/pages" },
    { name: "Page Builder", path: "/admin/cms/builder" },
    { name: "Media Library", path: "/admin/cms/media" },
  ];

  const authNavLinks =
    user?.role === "admin"
      ? adminLinks
      : user?.role === "tutor"
      ? tutorLinks
      : user?.role === "parent"
      ? parentLinks
      : [];

  const handleLogout = () => {
    logoutUser();
    setProfileOpen(false);
    setMobileMenuOpen(false);
    navigate("/");
  };

  const avatarUrl =
    user?.avatar ||
    user?.profilePhoto ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      user?.name || "User"
    )}&background=192B3A&color=ffffff&bold=true`;

  const dropdownMotion = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.08 },
      }
    : {
        initial: { opacity: 0, y: 6, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 4, scale: 0.985 },
        transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
      };

  const isAuthLinkActive = (linkPath) => {
    if (linkPath === "/find-tutors") {
      return isPublicMenuActive("find-tutors", location.pathname);
    }
    if (linkPath === "/recent-tuitions") {
      return (
        location.pathname.startsWith("/recent-tuitions") ||
        location.pathname.startsWith("/tuition/")
      );
    }
    return (
      location.pathname === linkPath ||
      location.pathname.startsWith(`${linkPath}/`)
    );
  };

  return (
    <>
      {announcementBanner?.enabled && announcementBanner?.text && (
        <div className="border-b border-[#E6E2DA] bg-[#192B3A] px-4 py-2 text-center text-xs font-medium text-white">
          <span>{announcementBanner.text}</span>
          {announcementBanner.ctaLabel && announcementBanner.ctaHref && (
            <Link
              to={announcementBanner.ctaHref}
              className="ml-2.5 font-semibold text-[#F7F5F0] underline decoration-[#B9684D] underline-offset-4 hover:text-white"
            >
              {announcementBanner.ctaLabel}
            </Link>
          )}
        </div>
      )}
      <header
        className={`ft-navbar ${scrolled ? "ft-navbar--scrolled" : ""}`}
      >
        <div ref={navRef} className="ft-navbar-inner">
          {/* LEFT: BRAND LOGO */}
          <div className="flex items-center justify-self-start">
            <Link
              to="/"
              aria-label="FastTutors Home"
              className="inline-flex shrink-0 items-center rounded-md py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2"
            >
              <img
                src={siteLogoUrl}
                alt="FastTutors"
                width={52}
                height={36}
                loading="eager"
                decoding="async"
                className="h-[32px] w-auto object-contain lg:h-[36px]"
              />
            </Link>
          </div>

          {/* CENTER: DESKTOP NAVIGATION (MATHEMATICALLY CENTERED VIA 1FR AUTO 1FR) */}
          {!isAuthenticated ? (
            <nav
              aria-label="Main navigation"
              className="hidden items-center justify-self-center gap-[26px] xl:gap-[32px] lg:flex"
            >
              {effectiveMegaMenus.map((menu) => {
                const isOpen = activeMegaMenu === menu.id;
                const isActive = isPublicMenuActive(menu.id, location.pathname);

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
                      className={`relative inline-flex items-center gap-1.5 whitespace-nowrap py-2 text-[14.5px] font-medium transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-4 ${
                        isActive || isOpen
                          ? "font-semibold text-[#192B3A]"
                          : "text-[#65717C] hover:text-[#192B3A]"
                      }`}
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform duration-150 ${
                          isOpen
                            ? "rotate-180 text-[#192B3A]"
                            : isActive
                            ? "text-[#B9684D]"
                            : "text-[#65717C]/75"
                        }`}
                      />
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 -bottom-[2px] left-0 h-[2px] rounded-full bg-[#B9684D]"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          {...dropdownMotion}
                          role="menu"
                          aria-label={`${menu.label} submenu`}
                          className="absolute left-1/2 top-full z-50 w-[372px] -translate-x-1/2 pt-3"
                        >
                          <div className="rounded-[14px] border border-[#E6E2DA] bg-white p-2 shadow-[0_16px_38px_-14px_rgba(25,43,58,0.16)]">
                            <div className="grid gap-1">
                              {menu.items.map((item) => {
                                const Icon = item.icon;
                                const itemSelected =
                                  location.pathname === item.to ||
                                  location.pathname.startsWith(`${item.to}/`);

                                return (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    role="menuitem"
                                    onClick={() => setActiveMegaMenu(null)}
                                    className={`group flex items-start gap-3 rounded-[10px] p-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] ${
                                      itemSelected
                                        ? "bg-[#F7F5F0]"
                                        : "hover:bg-[#F7F5F0]"
                                    }`}
                                  >
                                    <div
                                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                        itemSelected
                                          ? "border-[#E6E2DA] bg-white text-[#B9684D]"
                                          : "border-[#E6E2DA] bg-[#F7F5F0] text-[#65717C] group-hover:bg-white group-hover:text-[#B9684D]"
                                      }`}
                                    >
                                      <Icon size={17} strokeWidth={1.85} aria-hidden="true" />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-[13.5px] font-semibold text-[#192B3A]">
                                        {item.title}
                                      </p>
                                      <p className="mt-0.5 text-xs leading-relaxed text-[#65717C]">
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

              {effectiveDirectLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative inline-flex items-center whitespace-nowrap py-2 text-[14.5px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-4 ${
                      isActive
                        ? "font-semibold text-[#192B3A]"
                        : "text-[#65717C] hover:text-[#192B3A]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{link.name}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute right-0 -bottom-[2px] left-0 h-[2px] rounded-full bg-[#B9684D]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          ) : (
            <nav
              aria-label="Account navigation"
              className="hidden items-center justify-self-center gap-5 xl:gap-7 lg:flex"
            >
              {authNavLinks.map((link) => {
                const active = isAuthLinkActive(link.path);
                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={`relative inline-flex items-center whitespace-nowrap py-2 text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-4 ${
                      active
                        ? "font-semibold text-[#192B3A]"
                        : "text-[#65717C] hover:text-[#192B3A]"
                    }`}
                  >
                    <span>{link.name}</span>
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 -bottom-[2px] left-0 h-[2px] rounded-full bg-[#B9684D]"
                      />
                    )}
                  </NavLink>
                );
              })}
            </nav>
          )}

          {/* RIGHT: ACCOUNT ACTIONS (DESKTOP >= 1024px) */}
          <div className="hidden items-center justify-self-end gap-3 lg:flex">
            {!isAuthenticated ? (
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setLoginDrawerOpen(true)}
                  className="whitespace-nowrap px-2 py-2 text-[14.5px] font-medium text-[#65717C] transition-colors hover:text-[#192B3A] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2"
                >
                  {loginLabel}
                </button>
                <Link
                  to={primaryCtaHref}
                  className="inline-flex h-[44px] items-center gap-1.5 whitespace-nowrap rounded-[11px] bg-[#192B3A] px-[19px] text-[14.5px] font-semibold text-white transition-colors hover:bg-[#B9684D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2"
                >
                  <span>{primaryCtaLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                {user?.role === "parent" && (
                  <>
                    <Link
                      to="/parent/post-tuition"
                      className="inline-flex h-[40px] items-center gap-1.5 whitespace-nowrap rounded-[10px] bg-[#192B3A] px-3.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#B9684D]"
                    >
                      <Plus size={14} strokeWidth={2.5} aria-hidden="true" />
                      <span>Post Tuition</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => navigate("/parent/saved-tutors")}
                      aria-label="Shortlisted Tutors"
                      className="relative flex h-[40px] w-[40px] items-center justify-center rounded-[10px] border border-[#E6E2DA] bg-white text-[#192B3A] transition-colors hover:border-[#192B3A] cursor-pointer"
                    >
                      <ShoppingCart size={17} strokeWidth={1.85} aria-hidden="true" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B9684D] px-1 text-[10px] font-bold text-white">
                          {cartCount}
                        </span>
                      )}
                    </button>
                  </>
                )}

                {user?.role === "tutor" && (
                  <button
                    type="button"
                    onClick={() => navigate("/tutors/fastcoins")}
                    className="inline-flex h-[40px] items-center gap-2 rounded-[10px] border border-[#E6E2DA] bg-[#F7F5F0] px-3 text-xs font-bold text-[#192B3A] transition-colors hover:border-[#192B3A] cursor-pointer"
                    title="FastCoins Wallet"
                  >
                    <Coins size={15} className="text-[#B9684D]" aria-hidden="true" />
                    <span className="tabular-nums">{user?.fastCoins ?? 0}</span>
                  </button>
                )}

                {user?.role === "tutor" ? (
                  <TutorNotificationDropdown />
                ) : user?.role === "parent" ? (
                  <button
                    type="button"
                    onClick={() => navigate("/parent/dashboard")}
                    aria-label="Dashboard Notifications"
                    className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] border border-[#E6E2DA] bg-white text-[#65717C] transition-colors hover:border-[#192B3A] hover:text-[#192B3A] cursor-pointer"
                  >
                    <Bell size={16} strokeWidth={1.85} aria-hidden="true" />
                  </button>
                ) : null}

                {/* USER PROFILE DROPDOWN */}
                <div className="relative" ref={profileRef}>
                  <button
                    type="button"
                    aria-expanded={profileOpen}
                    aria-haspopup="true"
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex h-[40px] items-center gap-2 rounded-[10px] border border-[#E6E2DA] bg-white px-2 text-left transition-colors hover:border-[#192B3A] cursor-pointer"
                  >
                    <img
                      src={avatarUrl}
                      alt={user?.name || "User avatar"}
                      className="h-7 w-7 rounded-md bg-[#F7F5F0] object-cover ring-1 ring-[#E6E2DA]"
                    />
                    <div className="hidden min-w-0 pr-0.5 xl:block">
                      <p className="max-w-[105px] truncate text-xs font-semibold leading-tight text-[#192B3A]">
                        {user?.name || "Account"}
                      </p>
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#65717C]">
                        {user?.role || "Member"}
                      </p>
                    </div>
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`text-[#65717C] transition-transform duration-150 ${
                        profileOpen ? "rotate-180 text-[#192B3A]" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        {...dropdownMotion}
                        role="menu"
                        className="absolute right-0 z-50 mt-2.5 w-56 rounded-[12px] border border-[#E6E2DA] bg-white p-1.5 shadow-[0_14px_34px_-14px_rgba(25,43,58,0.16)]"
                      >
                        <Link
                          to={
                            user?.role === "admin"
                              ? "/admin/cms"
                              : user?.role === "tutor"
                              ? "/tutor/dashboard"
                              : "/parent/dashboard"
                          }
                          role="menuitem"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#192B3A] transition-colors hover:bg-[#F7F5F0]"
                        >
                          <LayoutDashboard size={15} className="text-[#65717C]" aria-hidden="true" />
                          <span>{user?.role === "admin" ? "Website CMS" : "Dashboard"}</span>
                        </Link>
                        <Link
                          to={
                            user?.role === "admin"
                              ? "/admin/cms/settings"
                              : user?.role === "tutor"
                              ? "/tutor/edit-profile"
                              : "/parent/settings"
                          }
                          role="menuitem"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#192B3A] transition-colors hover:bg-[#F7F5F0]"
                        >
                          <Settings size={15} className="text-[#65717C]" aria-hidden="true" />
                          <span>
                            {user?.role === "tutor" ? "Edit Profile" : "Settings"}
                          </span>
                        </Link>
                        <div className="my-1.5 border-t border-[#E6E2DA]" />
                        <button
                          type="button"
                          onClick={handleLogout}
                          role="menuitem"
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium text-[#B9684D] transition-colors hover:bg-[#F7F5F0] cursor-pointer"
                        >
                          <LogOut size={15} aria-hidden="true" />
                          <span>Log out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* MOBILE & TABLET HEADER CONTROLS (< 1024px) */}
          <div className="flex items-center gap-2 lg:hidden">
            {isAuthenticated && user?.role === "parent" && (
              <button
                type="button"
                onClick={() => navigate("/parent/saved-tutors")}
                aria-label="Shortlisted Tutors"
                className="relative flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#E6E2DA] bg-white text-[#192B3A] hover:bg-[#F7F5F0] cursor-pointer"
              >
                <ShoppingCart size={19} strokeWidth={1.85} aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#B9684D] px-1 text-[10px] font-bold text-white">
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
              className="flex h-11 w-11 items-center justify-center rounded-[10px] border border-[#E6E2DA] bg-white text-[#192B3A] transition-colors hover:bg-[#F7F5F0] cursor-pointer"
            >
              <Menu size={24} strokeWidth={1.85} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE / TABLET SLIDE-IN DRAWER (< 1024px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0.05 : 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#192B3A]/40"
            />
            <motion.aside
              initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
              animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
              transition={{ duration: shouldReduceMotion ? 0.05 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
              className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-[#E6E2DA] bg-white shadow-2xl"
            >
              <div className="flex h-[66px] items-center justify-between border-b border-[#E6E2DA] px-5">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="FastTutors Home"
                  className="inline-flex items-center"
                >
                  <img
                    src={logo}
                    alt="FastTutors"
                    width={47}
                    height={32}
                    className="h-[32px] w-auto object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-[10px] text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#192B3A] cursor-pointer"
                >
                  <X size={22} strokeWidth={1.85} aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 space-y-2.5 overflow-y-auto px-4 py-5">
                {!isAuthenticated ? (
                  <>
                    {effectiveMegaMenus.map((menu) => {
                      const isExpanded = mobileAccordion === menu.id;
                      const menuActive = isPublicMenuActive(menu.id, location.pathname);

                      return (
                        <div
                          key={menu.id}
                          className="overflow-hidden rounded-[12px] border border-[#E6E2DA] bg-[#F7F5F0]/70"
                        >
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            onClick={() =>
                              setMobileAccordion(isExpanded ? null : menu.id)
                            }
                            className={`flex min-h-[48px] w-full items-center justify-between px-4 py-3 text-[15px] font-semibold cursor-pointer ${
                              menuActive ? "text-[#192B3A]" : "text-[#192B3A]"
                            }`}
                          >
                            <span className="flex items-center gap-2">
                              <span>{menu.label}</span>
                              {menuActive && (
                                <span
                                  className="h-1.5 w-1.5 rounded-full bg-[#B9684D]"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                            <ChevronDown
                              size={16}
                              aria-hidden="true"
                              className={`text-[#65717C] transition-transform ${
                                isExpanded ? "rotate-180 text-[#192B3A]" : ""
                              }`}
                            />
                          </button>

                          {isExpanded && (
                            <div className="space-y-1 border-t border-[#E6E2DA] bg-white p-2">
                              {menu.items.map((item) => {
                                const Icon = item.icon;
                                const active =
                                  location.pathname === item.to ||
                                  location.pathname.startsWith(`${item.to}/`);

                                return (
                                  <Link
                                    key={item.to}
                                    to={item.to}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`flex min-h-[44px] items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm font-medium transition-colors ${
                                      active
                                        ? "bg-[#F7F5F0] font-semibold text-[#192B3A]"
                                        : "text-[#65717C] hover:bg-[#F7F5F0] hover:text-[#192B3A]"
                                    }`}
                                  >
                                    <Icon
                                      size={17}
                                      className={active ? "text-[#B9684D]" : "text-[#65717C]"}
                                      aria-hidden="true"
                                    />
                                    <span>{item.title}</span>
                                  </Link>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    <div className="space-y-1 pt-1">
                      {effectiveDirectLinks.map((link) => (
                        <NavLink
                          key={link.path}
                          to={link.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex min-h-[48px] items-center justify-between rounded-[12px] px-4 py-3 text-[15px] font-medium transition-colors ${
                              isActive
                                ? "border-l-2 border-[#B9684D] bg-[#F7F5F0] font-semibold text-[#192B3A]"
                                : "text-[#65717C] hover:bg-[#F7F5F0] hover:text-[#192B3A]"
                            }`
                          }
                        >
                          {link.name}
                        </NavLink>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="space-y-1.5">
                    {authNavLinks.map((link) => {
                      const active = isAuthLinkActive(link.path);
                      return (
                        <NavLink
                          key={link.path}
                          to={link.path}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex min-h-[48px] items-center rounded-[12px] px-4 py-3 text-[15px] font-medium transition-colors ${
                            active
                              ? "border-l-2 border-[#B9684D] bg-[#F7F5F0] font-semibold text-[#192B3A]"
                              : "text-[#65717C] hover:bg-[#F7F5F0] hover:text-[#192B3A]"
                          }`}
                        >
                          {link.name}
                        </NavLink>
                      );
                    })}

                    {user?.role === "parent" && (
                      <Link
                        to="/parent/post-tuition"
                        onClick={() => setMobileMenuOpen(false)}
                        className="mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] bg-[#192B3A] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D]"
                      >
                        <Plus size={16} aria-hidden="true" />
                        <span>Post Tuition</span>
                      </Link>
                    )}

                    <Link
                      to={
                        user?.role === "admin"
                          ? "/admin/cms/settings"
                          : user?.role === "tutor"
                          ? "/tutor/edit-profile"
                          : "/parent/settings"
                      }
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-[48px] items-center gap-2.5 rounded-[12px] px-4 py-3 text-[15px] font-medium text-[#65717C] hover:bg-[#F7F5F0] hover:text-[#192B3A]"
                    >
                      <Settings size={17} aria-hidden="true" />
                      <span>
                        {user?.role === "tutor" ? "Edit Profile" : "Settings"}
                      </span>
                    </Link>
                  </div>
                )}
              </div>

              <div className="space-y-2.5 border-t border-[#E6E2DA] bg-[#F7F5F0]/75 p-4">
                {!isAuthenticated ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setLoginDrawerOpen(true);
                      }}
                      className="flex h-11 w-full items-center justify-center rounded-[11px] border border-[#E6E2DA] bg-white text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] cursor-pointer"
                    >
                      {loginLabel}
                    </button>
                    <Link
                      to={primaryCtaHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-[11px] bg-[#192B3A] text-sm font-semibold text-white transition-colors hover:bg-[#B9684D]"
                    >
                      <span>{primaryCtaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-[11px] border border-[#E6E2DA] bg-white text-sm font-semibold text-[#B9684D] transition-colors hover:border-[#B9684D] cursor-pointer"
                  >
                    <LogOut size={16} aria-hidden="true" />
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
              className="fixed inset-0 bg-[#192B3A]/45"
            />
            <motion.div
              {...dropdownMotion}
              role="dialog"
              aria-modal="true"
              aria-labelledby="login-modal-title"
              className="relative z-10 w-full max-w-md rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2
                    id="login-modal-title"
                    className="text-lg font-bold text-[#192B3A]"
                  >
                    Log in to FastTutors
                  </h2>
                  <p className="mt-0.5 text-xs text-[#65717C]">
                    Choose your account type to continue
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLoginDrawerOpen(false)}
                  aria-label="Close login dialog"
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#192B3A] cursor-pointer"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-3">
                <Link
                  to="/parent-login"
                  onClick={() => setLoginDrawerOpen(false)}
                  className="flex items-center gap-3.5 rounded-xl border border-[#E6E2DA] p-4 transition-colors hover:border-[#192B3A] hover:bg-[#F7F5F0]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] text-[#B9684D]">
                    <User size={20} strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#192B3A]">
                      Parent / Student
                    </p>
                    <p className="text-xs text-[#65717C]">
                      Manage tuition posts and shortlisted tutors
                    </p>
                  </div>
                </Link>

                <Link
                  to="/login"
                  onClick={() => setLoginDrawerOpen(false)}
                  className="flex items-center gap-3.5 rounded-xl border border-[#E6E2DA] p-4 transition-colors hover:border-[#192B3A] hover:bg-[#F7F5F0]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] text-[#192B3A]">
                    <GraduationCap size={20} strokeWidth={1.85} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#192B3A]">Tutor</p>
                    <p className="text-xs text-[#65717C]">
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
