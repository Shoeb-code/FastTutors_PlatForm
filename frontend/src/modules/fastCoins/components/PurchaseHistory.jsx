// src/modules/fastCoins/components/PurchaseHistory.jsx

import {
  useEffect,
  useState,
} from "react";

import {
  CheckCircle2,
  Clock3,
  Coins,
} from "lucide-react";

import toast from "react-hot-toast";

import {
  getPurchaseHistory,
} from "../services/fastCoinApi";

export default function PurchaseHistory() {

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    purchases,
    setPurchases,
  ] = useState([]);

  useEffect(() => {

    const fetchHistory =
      async () => {

        try {

          const response =
            await getPurchaseHistory();

          console.log(
            "purchase history -->",
            response
          );

          setPurchases(
            response.data ||
              []
          );

        } catch (
          error
        ) {

          toast.error(
            error.message ||
            "Failed to fetch purchase history"
          );

        } finally {

          setLoading(
            false
          );
        }
      };

    fetchHistory();

  }, []);

  if (loading) {
    return (
      <div className="rounded-[36px] border border-slate-200 bg-white p-12 text-center shadow-sm">
        Loading...
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,0.06)]">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5 md:px-8">

        <div>

          <h2 className="text-2xl font-bold text-slate-900">
            Purchase History
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            View your recent
            FastCoins purchases
          </p>
        </div>

        <div className="hidden rounded-[18px] border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 md:block">

          {
            purchases.length
          }{" "}
          Transactions
        </div>
      </div>

      {/* EMPTY */}
      {!purchases.length ? (

        <div className="flex flex-col items-center justify-center p-14 text-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-slate-100">

            <Coins
              size={34}
              className="text-slate-400"
            />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            No purchases yet
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Buy FastCoins to
            unlock premium
            tutor features.
          </p>
        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="min-w-full">

            <thead className="border-b border-slate-100 bg-slate-50/70">

              <tr>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Date
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Package
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Coins
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Amount
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>

              {purchases.map(
                (
                  item,
                  index
                ) => (

                  <tr
                    key={index}
                    className="border-b border-slate-100 transition hover:bg-slate-50"
                  >

                    {/* DATE */}
                    <td className="px-6 py-5 text-sm font-medium text-slate-700">

                      {new Date(
                        item.purchasedAt
                      ).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month:
                            "short",
                          year:
                            "numeric",
                        }
                      )}
                    </td>

                    {/* PACKAGE */}
                    <td className="px-6 py-5 font-medium text-slate-900">

                      {
                        item.packageName
                      }
                    </td>

                    {/* COINS */}
                    <td className="px-6 py-5">

                      <div className="inline-flex items-center gap-2 rounded-[16px] bg-slate-100 px-3 py-2 font-medium text-slate-700">

                        <Coins
                          size={16}
                        />

                        {
                          item.coins
                        }
                      </div>
                    </td>

                    {/* AMOUNT */}
                    <td className="px-6 py-5 font-semibold text-slate-900">

                      ₹
                      {
                        item.amount
                      }
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-5">

                      {item.paymentStatus ===
                      "success" ? (

                        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">

                          <CheckCircle2
                            size={16}
                          />

                          Completed
                        </div>

                      ) : (

                        <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">

                          <Clock3
                            size={16}
                          />

                          Pending
                        </div>
                      )}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}