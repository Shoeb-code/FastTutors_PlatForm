import { Coins, ArrowUpRight, TrendingUp, CheckCircle2 } from "lucide-react";

export default function WalletBalanceCard({ balance = 0 }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
      <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
        
        {/* Left Column: Balance & Actions */}
        <div className="p-6 lg:p-8 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              <Coins size={14} />
              FastCoins Balance
            </div>
            
            <div className="mt-4">
              <h2 className="text-5xl font-extrabold tracking-tight text-slate-900">
                {balance}
              </h2>
              <p className="text-sm text-slate-500 font-medium mt-1">Available coins</p>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white transition hover:bg-slate-800 shadow-sm active:scale-95">
              Buy Coins
              <ArrowUpRight size={16} />
            </button>
            
            <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-50 transition active:scale-95">
              <TrendingUp size={16} />
              Referrals
            </button>
          </div>
        </div>

        {/* Right Column: Benefits (Cleaned up for better readability) */}
        <div className="p-6 lg:p-8 bg-slate-50/50">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">
            Unlock These Features
          </h3>

          <div className="space-y-4">
            {[
              "Boost tutor profile visibility",
              "Get featured in search results",
              "Unlock premium tutor badge",
              "Receive priority parent leads",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />
                <p className="text-sm text-slate-600 font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}