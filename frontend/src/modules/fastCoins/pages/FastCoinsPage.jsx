// src/modules/fastCoins/pages/FastCoinsPage.jsx

import WalletBalanceCard from "../components/WalletBalanceCard";
import PricingSection from "../components/PricingSection";
import FastCoinsBenefits from "../components/FastCoinsBenefits";
import PurchaseHistory from "../components/PurchaseHistory";

export default function FastCoinsPage() {
  const wallet = {
    balance: 1250,
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl p-5 md:p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900">
            FastCoins
          </h1>

          <p className="mt-2 text-slate-500">
            Manage your wallet
            and boost your tutor
            visibility.
          </p>
        </div>

        {/* Wallet */}
        <WalletBalanceCard
          balance={
            wallet.balance
          }
        />

        {/* Packages */}
        <div className="mt-10">
          <PricingSection />
        </div>

        {/* Benefits */}
        <div className="mt-10">
          <FastCoinsBenefits />
        </div>

        {/* History */}
        <div className="mt-10">
          <PurchaseHistory />
        </div>
      </div>
    </div>
  );
}