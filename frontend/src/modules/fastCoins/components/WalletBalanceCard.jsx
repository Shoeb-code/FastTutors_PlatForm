// src/modules/fastCoins/components/WalletBalanceCard.jsx

import {
    Coins,
    ArrowUpRight,
    TrendingUp,
  } from "lucide-react";
  
  export default function WalletBalanceCard({
    balance = 0,
  }) {
    return (
      <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">
  
        <div className="grid gap-8 p-6 lg:grid-cols-2 lg:p-8">
  
          {/* Left */}
          <div className="flex flex-col justify-between">
  
            <div>
  
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2">
                <Coins
                  size={16}
                  className="text-slate-700"
                />
  
                <span className="text-sm font-medium text-slate-700">
                  FastCoins Wallet
                </span>
              </div>
  
              <h2 className="mt-6 text-5xl font-bold tracking-tight text-slate-900">
                {balance}
              </h2>
  
              <p className="mt-2 text-slate-500">
                Available coin balance
              </p>
            </div>
  
            <div className="mt-8 flex flex-wrap items-center gap-4">
  
              <button className="group inline-flex items-center gap-2 rounded-[22px] bg-slate-900 px-6 py-4 font-semibold text-white transition hover:bg-slate-800">
                Buy Coins
  
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
  
              <div className="inline-flex items-center gap-2 rounded-[20px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                <TrendingUp
                  size={16}
                />
  
                Earn more with
                referrals
              </div>
            </div>
          </div>
  
          {/* Right */}
          <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-6">
  
            <h3 className="text-lg font-semibold text-slate-900">
              What can you do with FastCoins?
            </h3>
  
            <div className="mt-6 space-y-4">
  
              {[
                "Boost tutor profile visibility",
                "Get featured in search results",
                "Unlock premium tutor badge",
                "Receive priority parent leads",
              ].map(
                (
                  item
                ) => (
                  <div
                    key={
                      item
                    }
                    className="flex items-start gap-3 rounded-[22px] bg-white p-4 shadow-sm"
                  >
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-slate-900" />
  
                    <p className="text-sm leading-6 text-slate-600">
                      {
                        item
                      }
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }