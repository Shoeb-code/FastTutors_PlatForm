import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, Coins, Receipt } from "lucide-react";
import toast from "react-hot-toast";
import { getPurchaseHistory } from "../services/fastCoinApi";

export default function PurchaseHistory() {
  const [loading, setLoading] = useState(true);
  const [purchases, setPurchases] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await getPurchaseHistory();
        setPurchases(response.data || []);
      } catch (error) {
        toast.error(error.message || "Failed to fetch purchase history");
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center shadow-sm">
        <div className="animate-pulse text-slate-400">Loading history...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Purchase History</h2>
          <p className="text-sm text-slate-500">View your recent FastCoins transactions</p>
        </div>
        <div className="hidden md:block text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
          {purchases.length} Transactions
        </div>
      </div>

      {/* Content */}
      {!purchases.length ? (
        <div className="flex flex-col items-center justify-center p-12 text-center">
          <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <Receipt className="text-slate-300" size={32} />
          </div>
          <h3 className="font-semibold text-slate-900">No purchases yet</h3>
          <p className="text-sm text-slate-500 max-w-xs mt-1">
            Buy FastCoins to unlock premium tutor features and boost your visibility.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Package</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Coins</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {purchases.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-slate-700 whitespace-nowrap">
                    {new Date(item.purchasedAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-900 font-medium whitespace-nowrap">
                    {item.packageName}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-700 whitespace-nowrap font-medium">
                    <span className="inline-flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-md text-slate-700">
                      <Coins size={14} />
                      {item.coins}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900 whitespace-nowrap">
                    ₹{item.amount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {item.paymentStatus === "success" ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <CheckCircle2 size={14} />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-full">
                        <Clock3 size={14} />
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
}