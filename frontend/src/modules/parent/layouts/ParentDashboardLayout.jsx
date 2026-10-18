import { Outlet } from "react-router-dom";
import Navbar from "../../../shared/components/Navbar";
import Footer from "../../../shared/components/Footer";
import ScrollToTop from "../../../shared/components/ScrollToTop";

export default function ParentDashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-900">
      {/* 1. SINGLE COMMON SITE NAVBAR */}
      <Navbar />

      <ScrollToTop />

      {/* 2. MAIN PAGE CONTENT (FULL WIDTH) */}
      <main className="flex-1 pb-16">
        <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-6 sm:py-8">
          <Outlet />
        </div>
      </main>

      {/* 3. FOOTER */}
      <Footer />
    </div>
  );
}