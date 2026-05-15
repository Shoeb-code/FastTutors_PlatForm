// src/modules/auth/layouts/AuthLayout.jsx

import AuthBanner from "../components/tutor-register/AuthBanner.jsx";

export default function AuthLayout({
  children,
}) {
  return (
    <div className="
      min-h-screen
      bg-white
      flex
      items-center
      justify-center
      px-6
      py-10
    ">

      <div className="
        w-full
        max-w-6xl
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-2xl
        border
        border-slate-200
        grid
        lg:grid-cols-2
      ">

        <AuthBanner />

        <div className="
          p-8
          lg:p-14
          flex
          flex-col
          justify-center
        ">
          {children}
        </div>
      </div>
    </div>
  );
}