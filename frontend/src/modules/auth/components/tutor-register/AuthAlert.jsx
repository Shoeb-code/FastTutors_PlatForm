// src/modules/auth/components/AuthAlert.jsx

export default function AuthAlert({ type, message }) {
  
  // High-performance semantic configuration mapping
  const styles = {
    error: "bg-rose-50 border-rose-100 text-rose-700 shadow-xs shadow-rose-500/5",
    success: "bg-emerald-50 border-emerald-100 text-emerald-700 shadow-xs shadow-emerald-500/5",
  };

  return (
    <div className={`border rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-xs sm:text-sm font-medium leading-relaxed tracking-wide transition-all ${styles[type] || styles.error}`}>
      <div className="flex items-center gap-2">
        {/* Dynamic visual placeholder for injecting micro-indicators if needed later */}
        <span className="flex-1">{message}</span>
      </div>
    </div>
  );
}