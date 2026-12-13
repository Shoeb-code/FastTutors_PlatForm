import { Suspense } from "react";
import Footer from "../shared/components/Footer";
import Navbar from "../shared/components/Navbar";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../shared/components/ScrollToTop";
import SeoManager from "../shared/seo/SeoManager";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SeoManager />
      <Navbar />
      <ScrollToTop />
      <main className="min-h-[70vh]">
        <Suspense
          fallback={<div className="min-h-screen bg-white" aria-busy="true" />}
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}