// src/modules/fastCoins/components/PricingSection.jsx

import { Coins, Check,} from "lucide-react";
import { buyFastCoins } from "../services/fastCoinApi";
import toast from "react-hot-toast";
  
export default function PricingSection() {
    const packages = [
      {
        id: 1,
        coins: 100,
        price: 99,
        popular: false,
      },
  
      {
        id: 2,
        coins: 500,
        price: 399,
        popular: false,
      },
  
      {
        id: 3,
        coins: 1000,
        price: 699,
        popular: true,
      },
  
      {
        id: 4,
        coins: 2500,
        price: 1499,
        popular: false,
      },
    ];

    const handleBuy = async (item) => {
    try {
      const payload = {
          coins:item.coins,
          amount:item.price,
          packageName: `${item.coins} Coins Pack`,
        };

      const response = await buyFastCoins(payload);
      toast.success(`${item.coins} FastCoins added`);
      window.location.reload();

    } catch (error) {

      toast.error(error.response?.data?.message ||"Failed to buy coins"
      );
    }
  };
  
    return (
      <div>
  
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900">
            Buy FastCoins
          </h2>
  
          <p className="mt-2 text-slate-500">
            Choose a plan to boost visibility
            and unlock premium tutor growth.
          </p>
        </div>
  
        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
  
          {packages.map(
            (item) => (
              <div
                key={item.id}
                className={`relative overflow-hidden rounded-[36px] border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  item.popular
                    ? "border-slate-900 shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
                    : "border-slate-200 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
                }`}
              >
  
                {/* Popular Badge */}
                {item.popular && (
                  <div className="absolute right-5 top-5 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white">
                    Most Popular
                  </div>
                )}
  
                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center rounded-[24px] bg-slate-100">
                  <Coins
                    size={30}
                    className="text-slate-800"
                  />
                </div>
  
                {/* Coins */}
                <h3 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">
                  {item.coins}
                </h3>
  
                <p className="mt-1 text-sm text-slate-500">
                  FastCoins
                </p>
  
                {/* Price */}
                <div className="mt-6">
                  <span className="text-4xl font-bold text-slate-900">
                    ₹ {item.price}
                  </span>
  
                  <span className="ml-1 text-slate-500">
                    one time
                  </span>
                </div>
  
                {/* Divider */}
                <div className="my-6 border-t border-slate-100" />
  
                {/* Features */}
                <div className="space-y-4">
  
                  {[
                    "Boost tutor profile",
                    "Better visibility",
                    "Priority parent leads",
                    "Featured search rank",
                  ].map(
                    (feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-900 text-white">
                          <Check
                            size={14}
                          />
                        </div>
  
                        <span className="text-sm text-slate-600">
                          {feature}
                        </span>
                      </div>
                    )
                  )}
                </div>
  
                {/* CTA */}
                <button
                onClick={() => handleBuy(item) }
                  className={`mt-8 w-full rounded-[22px] px-5 py-4 font-semibold transition ${
                    item.popular
                      ? "bg-slate-900 text-white hover:bg-slate-800"
                      : "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  Buy Now
                </button>
              </div>
            )
          )}
        </div>
      </div>
    );
  }