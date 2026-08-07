// src/modules/auth/components/login/StatsCard.jsx
export default function StatsCard({ title, subtitle }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 backdrop-blur-md">
      <h3 className="text-2xl sm:text-4xl font-black text-white leading-none">{title}</h3>
      <p className="text-slate-400 text-[10px] sm:text-sm font-semibold uppercase tracking-wider mt-1.5">{subtitle}</p>
    </div>
  );
}