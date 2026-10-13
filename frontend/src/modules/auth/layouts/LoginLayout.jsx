// src/modules/auth/layouts/LoginLayout.jsx

export default function LoginLayout({ children }) {
  return (
    <div className="min-h-[calc(100vh-160px)] bg-slate-50 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        {children}
      </div>
    </div>
  );
}