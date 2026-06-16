// src/modules/fastCoins/pages/FastCoinsPage.jsx

import {
  useEffect,
  useState,
} from "react";

import toast
from "react-hot-toast";

import WalletBalanceCard
from "../components/WalletBalanceCard";

import PricingSection
from "../components/PricingSection";

import FastCoinsBenefits
from "../components/FastCoinsBenefits";

import PurchaseHistory
from "../components/PurchaseHistory";

import { getTutorProfileApi, } from "../../tutors/services/tutorApi.js";

export default function FastCoinsPage() {

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    wallet,
    setWallet,
  ] = useState({
    balance: 0,
  });

  useEffect(() => {

    const fetchWallet = async () => {
        try {
          const response = await getTutorProfileApi();
          setWallet({balance:response?.data?.fastCoins || 0,});
        } catch (
          error
        ) {

          toast.error(error.response
              ?.data?.message ||"Failed to fetch wallet");

        } finally {
          setLoading(false);
        }
      };

    fetchWallet();

  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] text-slate-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">

      <div className="mx-auto max-w-7xl p-5 md:p-8">

        {/* HEADER */}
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

        {/* WALLET */}
        <WalletBalanceCard
          balance={
            wallet.balance
          }
        />

        {/* PACKAGES */}
        <div className="mt-10">
          <PricingSection />
        </div>

        {/* BENEFITS */}
        <div className="mt-10">
          <FastCoinsBenefits />
        </div>

        {/* HISTORY */}
        <div className="mt-10">
          <PurchaseHistory />
        </div>
      </div>
    </div>
  );
}