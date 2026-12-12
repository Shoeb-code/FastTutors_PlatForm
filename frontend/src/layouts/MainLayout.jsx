import Footer from "../shared/components/Footer";
import Navbar from "../shared/components/Navbar";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../shared/components/ScrollToTop";
import SeoManager from "../shared/seo/SeoManager";

export default function MainLayout() {
  return (
    <div className="min-h-screen  text-white">
      <SeoManager />
      <Navbar />
        <ScrollToTop />
      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}