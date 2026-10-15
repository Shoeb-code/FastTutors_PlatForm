// src/modules/fastCoins/components/PurchaseHistory.jsx

import { useEffect, useState, forwardRef, useImperativeHandle } from "react";
import { CheckCircle2, Clock3, Coins, Receipt, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import { getPurchaseHistory } from "../services/fastCoinApi";

const PurchaseHistory = forwardRef(function PurchaseHistory(props, ref) {
  const [loading, setLoading] = useState(true);
  const [purchases, setPurchases] = useState([]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await getPurchaseHistory();
      setPurchases(response.data || []);
    } catch (error) {
      toast.error(error.message || "Failed to fetch purchase history");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  useImperativeHandle(ref, () => ({
    refresh: fetchHistory,
  }));

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white shadow-2xs overflow-hidden">
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/40">
        <div>
          <h3 className="text-sm font-bold text-slate-900 tracking-tight">
            Transaction History
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Log of coin top-ups and packages
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchHistory}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
            title="Refresh transactions"
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
          </button>
          <span className="text-[11px] font-semibold bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200">
            {purchases.length} Transactions
          </span>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="p-8 text-center">
          <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-slate-200 border-t-slate-800" />
          <p className="text-xs text-slate-400 mt-2 font-medium">Loading history...</p>
        </div>
      ) : !purchases.length ? (
        <div className="flex flex-col items-center justify-center p-10 text-center">
          <div className="h-12 w-12 bg-slate-100 rounded-2xl flex items-center justify-center mb-3 text-slate-400">
            <Receipt size={22} />
          </div>
          <p className="text-sm font-bold text-slate-800">No transactions recorded</p>
          <p className="text-xs text-slate-500 mt-0.5 max-w-xs">
            Your coin purchase history will appear here once you top up.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/80 border-b border-slate-100">
              <tr>
                <th className="px-5 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-5 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Package</th>
                <th className="px-5 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Coins</th>
                <th className="px-5 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-5 py-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {purchases.map((item, index) => (
                <tr key={item._id || index} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-3 font-medium text-slate-600 whitespace-nowrap">
                    {new Date(item.purchasedAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-3 text-slate-900 font-semibold whitespace-nowrap">
                    {item.packageName}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-800 px-2 py-0.5 rounded-md font-semibold border border-slate-200">
                      <Coins size={12} className="text-amber-500" />
                      {item.coins}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-bold text-slate-900 whitespace-nowrap">
                    ₹{item.amount}
                  </td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    {item.paymentStatus === "success" ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-md">
                        <CheckCircle2 size={12} />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
                        <Clock3 size={12} />
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
});

export default PurchaseHistory;