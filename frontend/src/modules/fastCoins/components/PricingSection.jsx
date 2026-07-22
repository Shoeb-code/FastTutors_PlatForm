import { Coins, Check } from "lucide-react";
import { buyFastCoins } from "../services/fastCoinApi";
import toast from "react-hot-toast";

export default function PricingSection() {
  const packages = [
    { id: 1, coins: 100, price: 99, popular: false },
    { id: 2, coins: 500, price: 399, popular: false },
    { id: 3, coins: 1000, price: 699, popular: true },
    { id: 4, coins: 2500, price: 1499, popular: false },
  ];

  const handleBuy = async (item) => {
    try {
      const payload = {
        coins: item.coins,
        amount: item.price,
        packageName: `${item.coins} Coins Pack`,
      };
      await buyFastCoins(payload);
      toast.success(`${item.coins} FastCoins added`);
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to buy coins");
    }
  };

  return (
    <section>
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
          Purchase FastCoins
        </h2>
        <p className="mt-2 text-slate-500">
          Choose the perfect plan to grow your tutor profile.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {packages.map((item) => (
          <div
            key={item.id}
            className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-300 ${
              item.popular
                ? "border-indigo-600 bg-white shadow-lg ring-2 ring-indigo-600"
                : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
            }`}
          >
            {item.popular && (
              <span className="absolute -top-3 left-6 rounded-full bg-indigo-600 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                Most Popular
              </span>
            )}

            {/* Header Area */}
            <div className="mb-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Coins size={24} />
              </div>
              <h3 className="mt-4 text-3xl font-extrabold text-slate-900">
                {item.coins}
              </h3>
              <p className="text-sm font-medium text-slate-500">FastCoins</p>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-slate-900">
                ₹{item.price}
              </span>
            </div>

            {/* Features List */}
            <ul className="mb-8 flex-1 space-y-3">
              {[
                "Boost tutor visibility",
                "Featured search ranking",
                "Priority parent leads",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-slate-600">
                  <Check size={16} className="text-emerald-500 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              onClick={() => handleBuy(item)}
              className={`w-full rounded-lg py-3 font-semibold transition ${
                item.popular
                  ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 shadow-lg"
                  : "bg-slate-900 text-white hover:bg-slate-800"
              }`}
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}