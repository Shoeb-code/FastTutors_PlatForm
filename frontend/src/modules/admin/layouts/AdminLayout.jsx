import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Compass,
  CreditCard,
  ExternalLink,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  PanelBottom,
  Search,
  Settings,
  X,
} from "lucide-react";
import { useAuth } from "../../../context/AuthContext.jsx";
import logo from "../../../assets/logo.svg";

const CMS_NAV_ITEMS = [
  { label: "Overview", to: "/admin/cms", icon: LayoutDashboard, end: true },
  { label: "Pages", to: "/admin/cms/pages", icon: FileText },
  { label: "Page Builder", to: "/admin/cms/builder", icon: Layers },
  { label: "Media Library", to: "/admin/cms/media", icon: ImageIcon },
  { label: "Navigation", to: "/admin/cms/navigation", icon: Compass },
  { label: "Footer Manager", to: "/admin/cms/footer", icon: PanelBottom },
  { label: "FAQ Manager", to: "/admin/cms/faqs", icon: HelpCircle },
  { label: "Pricing & Plans", to: "/admin/cms/pricing", icon: CreditCard },
  { label: "SEO Manager", to: "/admin/cms/seo", icon: Search },
  { label: "Global Settings", to: "/admin/cms/settings", icon: Settings },
];

export default function AdminLayout() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login", { replace: true });
  };

  const renderNavLinks = (onNavigate) => (
    <div className="space-y-1">
      <p className="px-3 pb-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#65717C]">
        Website CMS
      </p>
      {CMS_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-[9px] px-3 py-2 text-[13.5px] font-medium transition-colors ${
                isActive
                  ? "bg-[#192B3A] text-white"
                  : "text-[#192B3A]/85 hover:bg-[#EAE6DD]/70 hover:text-[#192B3A]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={16}
                  strokeWidth={1.85}
                  className={isActive ? "text-[#B9684D]" : "text-[#65717C]"}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#192B3A]">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[252px] flex-col border-r border-[#E6E2DA] bg-[#F7F5F0] lg:flex">
        <div className="flex h-[68px] items-center justify-between border-b border-[#E6E2DA] px-5">
          <Link to="/admin/cms" className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="FastTutors"
              className="h-[30px] w-auto object-contain"
            />
            <span className="rounded-md border border-[#E6E2DA] bg-white px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#B9684D]">
              CMS
            </span>
          </Link>
        </div>

        <nav
          aria-label="Admin CMS navigation"
          className="flex-1 overflow-y-auto px-3 py-5"
        >
          {renderNavLinks()}
        </nav>

        <div className="border-t border-[#E6E2DA] p-3.5 space-y-2">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between rounded-[9px] border border-[#E6E2DA] bg-white px-3 py-2 text-[13px] font-medium text-[#192B3A] transition-colors hover:border-[#192B3A]"
          >
            <span>Open Live Website</span>
            <ExternalLink size={14} className="text-[#65717C]" aria-hidden="true" />
          </Link>

          <div className="flex items-center justify-between gap-2 rounded-[9px] bg-white/80 px-3 py-2 border border-[#E6E2DA]">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-[#192B3A]">
                {user?.name || "Admin"}
              </p>
              <p className="truncate text-[11px] text-[#65717C]">
                {user?.email || "Administrator"}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Log out"
              aria-label="Log out"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#B9684D] cursor-pointer"
            >
              <LogOut size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex h-[62px] items-center justify-between border-b border-[#E6E2DA] bg-white px-4 lg:hidden">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open admin navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#192B3A] cursor-pointer"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
          <img src={logo} alt="FastTutors" className="h-[28px] w-auto" />
          <span className="rounded bg-[#F7F5F0] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#B9684D]">
            CMS
          </span>
        </div>

        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#192B3A]"
        >
          <span>Live Site</span>
          <ExternalLink size={13} aria-hidden="true" />
        </Link>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[#192B3A]/40"
          />
          <aside className="fixed inset-y-0 left-0 flex w-72 flex-col border-r border-[#E6E2DA] bg-[#F7F5F0] shadow-xl">
            <div className="flex h-[62px] items-center justify-between border-b border-[#E6E2DA] px-4">
              <span className="text-sm font-bold text-[#192B3A]">Website CMS</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65717C] hover:bg-white cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3 py-4">
              {renderNavLinks(() => setMobileOpen(false))}
            </div>
            <div className="border-t border-[#E6E2DA] p-3">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#E6E2DA] bg-white px-3 py-2 text-xs font-semibold text-[#B9684D] cursor-pointer"
              >
                <LogOut size={14} aria-hidden="true" />
                <span>Log out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="lg:pl-[252px]">
        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
