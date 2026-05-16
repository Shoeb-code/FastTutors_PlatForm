// src/modules/tutors/components/TutorEarnings.jsx

import {
    Wallet,
    TrendingUp,
    CircleDollarSign,
    CreditCard,
  } from "lucide-react";
  
  export default function TutorEarnings({
    earnings = {},
  }) {
    const {
      totalEarnings = 24500,
      monthlyEarnings = 12400,
      pendingPayout = 3500,
      completedPayout = 21000,
      transactions = [],
    } = earnings;
  
    return (
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
  
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-emerald-50 p-3">
              <Wallet
                size={22}
                className="text-emerald-600"
              />
            </div>
  
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Earnings Overview
              </h2>
  
              <p className="text-sm text-slate-500">
                Your payments and revenue
              </p>
            </div>
          </div>
  
          <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
            View All
          </button>
        </div>
  
        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
  
          {/* Total */}
          <div className="rounded-[28px] bg-gradient-to-br from-blue-600 to-cyan-500 p-5 text-white">
            <div className="flex items-center justify-between">
              <CircleDollarSign
                size={24}
              />
  
              <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs">
                <TrendingUp
                  size={14}
                />
                +12%
              </div>
            </div>
  
            <p className="mt-6 text-sm text-white/80">
              Total Earnings
            </p>
  
            <h3 className="mt-1 text-3xl font-bold">
              ₹
              {totalEarnings.toLocaleString()}
            </h3>
          </div>
  
          {/* Monthly */}
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm text-slate-500">
              This Month
            </p>
  
            <h3 className="mt-2 text-3xl font-bold text-slate-900">
              ₹
              {monthlyEarnings.toLocaleString()}
            </h3>
  
            <p className="mt-2 text-sm font-medium text-emerald-600">
              +18% this month
            </p>
          </div>
  
          {/* Pending */}
          <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-center gap-2">
              <CreditCard
                size={18}
                className="text-amber-500"
              />
  
              <p className="text-sm text-slate-500">
                Pending Payout
              </p>
            </div>
  
            <h3 className="mt-3 text-3xl font-bold text-slate-900">
              ₹
              {pendingPayout.toLocaleString()}
            </h3>
  
            <p className="mt-2 text-sm text-slate-500">
              Will be credited soon
            </p>
          </div>
        </div>
  
        {/* Transactions */}
        <div className="mt-8">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">
              Recent Transactions
            </h3>
  
            <p className="text-sm text-slate-500">
              ₹
              {completedPayout.toLocaleString()}{" "}
              paid
            </p>
          </div>
  
          {!transactions.length ? (
            <div className="rounded-3xl border border-dashed border-slate-200 py-12 text-center">
              <Wallet
                size={34}
                className="mx-auto text-slate-300"
              />
  
              <h4 className="mt-4 font-semibold text-slate-700">
                No transactions yet
              </h4>
  
              <p className="mt-1 text-sm text-slate-500">
                Earnings history will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {transactions.map(
                (item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between rounded-[24px] border border-slate-200 p-4 transition hover:bg-slate-50"
                  >
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {
                          item.student
                        }
                      </h4>
  
                      <p className="text-sm text-slate-500">
                        {
                          item.date
                        }
                      </p>
                    </div>
  
                    <div className="text-right">
                      <h4 className="font-bold text-emerald-600">
                        +₹
                        {
                          item.amount
                        }
                      </h4>
  
                      <span className="text-xs text-slate-500">
                        {
                          item.status
                        }
                      </span>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
