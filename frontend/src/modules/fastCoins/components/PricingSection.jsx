// src/modules/fastCoins/components/PricingSection.jsx

import { useState } from "react";
import { Coins, Loader2, Sparkles, Check } from "lucide-react";
import toast from "react-hot-toast";
import { buyFastCoins } from "../services/fastCoinApi";

export default function PricingSection({ onPurchaseSuccess }) {
  const [buyingId, setBuyingId] = useState(null);

  const packages = [
    {
      id: "starter",
      name: "Starter Pack",
      coins: 100,
      price: 99,
      unitPrice: "₹0.99",
      popular: false,
      tag: "Basic",
    },
    {
      id: "growth",
      name: "Growth Pack",
      coins: 500,
      price: 399,
      unitPrice: "₹0.80",
      popular: false,
      tag: "Save 20%",
    },
    {
      id: "popular",
      name: "Pro Pack",
      coins: 1000,
      price: 699,
      unitPrice: "₹0.70",
      popular: true,
      tag: "Most Popular",
    },
    {
      id: "pro",
      name: "Elite Pack",
      coins: 2500,
      price: 1499,
      unitPrice: "₹0.60",
      popular: false,
      tag: "Best Value",
    },
  ];

  const handleBuy = async (item) => {
    try {
      setBuyingId(item.id);
      const res = await buyFastCoins({
        packageName: item.name,
        coins: item.coins,
        amount: item.price,
      });

      toast.success(`🎉 ${item.coins} FastCoins added successfully!`);
      if (onPurchaseSuccess) {
        onPurchaseSuccess(res?.data?.fastCoins || res?.fastCoins);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Failed to process payment");
    } finally {
      setBuyingId(null);
    }
  };

  return (
    <section id="pricing-packages">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          Select a Package
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Top up FastCoins instantly to submit applications and unlock parent leads.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {packages.map((item) => {
          const isBuying = buyingId === item.id;
          return (
            <div
              key={item.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-5 sm:p-6 transition-all duration-150 ${
                item.popular
                  ? "border-blue-500 bg-white shadow-md ring-2 ring-blue-500/20"
                  : "border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-xs"
              }`}
            >
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                    item.popular
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {item.popular && <Sparkles size={11} />}
                  {item.tag}
                </span>

                <span className="text-[11px] font-semibold text-slate-400">
                  {item.unitPrice} / coin
                </span>
              </div>

              {/* Coins & Pricing */}
              <div className="space-y-1.5 my-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 border border-amber-200/60 text-amber-600">
                    <Coins size={18} />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                      {item.coins.toLocaleString()}
                    </h3>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      FastCoins
                    </p>
                  </div>
                </div>

                <div className="pt-3">
                  <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    ₹{item.price}
                  </span>
                  <span className="text-xs text-slate-400 font-medium ml-1">one-time</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-5 pt-3 border-t border-slate-100">
                <button
                  onClick={() => handleBuy(item)}
                  disabled={isBuying}
                  className={`w-full flex items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer active:scale-[0.98] disabled:opacity-50 ${
                    item.popular
                      ? "bg-blue-600 hover:bg-blue-500 text-white shadow-blue-600/25"
                      : "bg-slate-900 hover:bg-slate-800 text-white"
                  }`}
                >
                  {isBuying ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>Add {item.coins.toLocaleString()} Coins</span>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}