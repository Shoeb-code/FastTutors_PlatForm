// src/modules/fastCoins/components/WalletBalanceCard.jsx

import { Coins, Plus, ShieldCheck, Zap } from "lucide-react";

export default function WalletBalanceCard({ balance = 0, onScrollToPricing }) {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 xl:p-10 shadow-2xs">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left: Balance telemetry */}
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200/70 px-3 py-1 text-xs font-semibold text-amber-900">
            <Coins size={13} className="text-amber-600" />
            <span>FastCoins Balance</span>
          </div>

          <div className="mt-3 flex items-baseline gap-3">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 tabular-nums">
              {balance}
            </h2>
            <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
              Coins Available
            </span>
          </div>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-xl">
            Use FastCoins to apply directly to student tuition postings and unlock verified parent contacts.
          </p>
        </div>

        {/* Right: Quick action & telemetry */}
        <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 shrink-0">
          <button
            onClick={onScrollToPricing}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 text-xs sm:text-sm font-bold shadow-md shadow-blue-600/25 transition-all active:scale-[0.98] cursor-pointer"
          >
            <Plus size={16} />
            <span>Add FastCoins</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-slate-500 pt-1">
            <span className="flex items-center gap-1">
              <Zap size={13} className="text-amber-500" />
              <span>Instant credit</span>
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck size={13} className="text-blue-600" />
              <span>Secure checkout</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}