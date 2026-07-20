// src/modules/auth/layouts/AuthLayout.jsx

import LoginBanner from '../components/login/LoginBanner.jsx';

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 grid lg:grid-cols-2">
        
        {/* VISUAL SPOTLIGHT SPLIT BANNER */}
        <LoginBanner />
        
        {/* FORMS INLET CARRIER */}
        <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-center bg-white">
          {children}
        </div>

      </div>
    </div>
  );
}