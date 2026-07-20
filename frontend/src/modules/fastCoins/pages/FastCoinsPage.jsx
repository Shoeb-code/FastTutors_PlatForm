import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import WalletBalanceCard from "../components/WalletBalanceCard";
import PricingSection from "../components/PricingSection";
import FastCoinsBenefits from "../components/FastCoinsBenefits";
import PurchaseHistory from "../components/PurchaseHistory";
import { getTutorProfileApi } from "../../tutors/services/tutorApi.js";

export default function FastCoinsPage() {
  const [loading, setLoading] = useState(true);
  const [wallet, setWallet] = useState({ balance: 0 });

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const response = await getTutorProfileApi();
        setWallet({ balance: response?.data?.fastCoins || 0 });
      } catch (error) {
        toast.error(error.response?.data?.message || "Failed to fetch wallet");
      } finally {
        setLoading(false);
      }
    };
    fetchWallet();
  }, []);

if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            FastCoins Dashboard
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            Manage your credits and boost your tutor visibility.
          </p>
        </div>

        {/* 1. WALLET CARD (Hero Section) */}
        <section className="mb-12">
           <WalletBalanceCard balance={wallet.balance} />
        </section>

        {/* 2. PRICING SECTION (Full Width) */}
        {/* Giving this full width ensures the 4 cards have enough space to look clean */}
        <section className="mb-16">
          <PricingSection />
        </section>

        {/* 3. BENEFITS SECTION (Full Width - cleaner 4-column layout) */}
        <section className="mb-16 border-t border-slate-200 pt-16">
          <FastCoinsBenefits />
        </section>

        {/* 4. HISTORY (Bottom focus) */}
        <section>
           <h2 className="text-xl font-bold text-slate-900 mb-6">Transaction History</h2>
           <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
             <PurchaseHistory />
           </div>
        </section>

      </div>
    </div>
  );
}