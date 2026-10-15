// src/modules/fastCoins/pages/FastCoinsPage.jsx

import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, LayoutDashboard } from "lucide-react";
import toast from "react-hot-toast";

import WalletBalanceCard from "../components/WalletBalanceCard";
import PricingSection from "../components/PricingSection";
import FastCoinsBenefits from "../components/FastCoinsBenefits";
import PurchaseHistory from "../components/PurchaseHistory";
import { getTutorProfileApi } from "../../tutors/services/tutorApi.js";
import { useAuth } from "../../../context/AuthContext.jsx";

export default function FastCoinsPage() {
  const { updateFastCoins, refreshUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [wallet, setWallet] = useState({ balance: 0 });
  const historyRef = useRef(null);

  useEffect(() => {
    fetchWallet();
  }, []);

  const fetchWallet = async () => {
    try {
      const response = await getTutorProfileApi();
      const currentCoins = response?.data?.fastCoins || 0;
      setWallet({ balance: currentCoins });
      if (updateFastCoins) updateFastCoins(currentCoins);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load wallet balance");
    } finally {
      setLoading(false);
    }
  };

  const handlePurchaseSuccess = (newBalance) => {
    if (newBalance !== undefined && newBalance !== null) {
      setWallet({ balance: newBalance });
      if (updateFastCoins) updateFastCoins(newBalance);
    } else {
      fetchWallet();
      if (refreshUser) refreshUser();
    }
    // Refresh history
    historyRef.current?.refresh();
  };

  const handleScrollToPricing = () => {
    const el = document.getElementById("pricing-packages");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-200 border-t-slate-900" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 pb-28 lg:pb-20">
      <div className="w-full max-w-[1720px] mx-auto px-4 pt-6 sm:px-6 md:px-8 lg:px-10 xl:px-12 space-y-6 sm:space-y-8">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              FastCoins Wallet
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Top up credits to unlock parent inquiries and apply for tuition requests
            </p>
          </div>

          <Link
            to="/tutor/dashboard"
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs"
          >
            <LayoutDashboard size={14} />
            <span>Dashboard</span>
          </Link>
        </div>

        {/* 1. WALLET HERO CARD */}
        <WalletBalanceCard
          balance={wallet.balance}
          onScrollToPricing={handleScrollToPricing}
        />

        {/* 2. PACKAGES PRICING SECTION */}
        <PricingSection onPurchaseSuccess={handlePurchaseSuccess} />

        {/* 3. BENEFITS ROW */}
        <FastCoinsBenefits />

        {/* 4. PURCHASE HISTORY */}
        <PurchaseHistory ref={historyRef} />

      </div>
    </div>
  );
}