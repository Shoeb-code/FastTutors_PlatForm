// src/modules/auth/layouts/AuthLayout.jsx

import AuthBanner from "../components/tutor-register/AuthBanner.jsx";

export default function AuthLayout({children}) {
  return (
    // Reduced outer padding: px-2 on mobile, px-6 on desktop
    <div className="min-h-screen bg-white flex items-center justify-center px-1 sm:px-6 py-4 sm:py-10">
      
      {/* Container card */}
      <div className="w-full max-w-6xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 grid lg:grid-cols-2">
        <AuthBanner />
        
        {/* Reduced inner padding: p-5 on mobile, p-14 on desktop */}
        <div className="p-5 sm:p-14 flex flex-col justify-center">
          {children}
        </div>
      </div>
      
    </div>
  );
}