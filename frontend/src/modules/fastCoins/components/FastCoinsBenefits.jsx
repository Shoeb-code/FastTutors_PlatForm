// src/modules/fastCoins/components/FastCoinsBenefits.jsx

import {
    Rocket,
    Search,
    BadgeCheck,
    Users,
    Sparkles,
    ArrowUpRight,
  } from "lucide-react";
  
  export default function FastCoinsBenefits() {
  
    const benefits = [
      {
        title:
          "Boost Profile Visibility",
  
        description:
          "Appear higher in tutor search results and get discovered faster by parents.",
  
        icon:
          Rocket,
      },
  
      {
        title:
          "Featured Search Ranking",
  
        description:
          "Stand out from other tutors with premium ranking placement.",
  
        icon:
          Search,
      },
  
      {
        title:
          "Premium Tutor Badge",
  
        description:
          "Build trust instantly with a verified premium tutor badge.",
  
        icon:
          BadgeCheck,
      },
  
      {
        title:
          "Priority Parent Leads",
  
        description:
          "Get faster access to serious parent inquiries and tuition requests.",
  
        icon:
          Users,
      },
    ];
  
    return (
      <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.06)] md:p-8">
  
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
  
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2">
              <Sparkles
                size={16}
                className="text-slate-700"
              />
  
              <span className="text-sm font-medium text-slate-700">
                Premium Features
              </span>
            </div>
  
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
              Why use FastCoins?
            </h2>
  
            <p className="mt-2 max-w-2xl text-slate-500">
              FastCoins help
              tutors grow faster,
              get more visibility,
              and connect with
              serious students.
            </p>
          </div>
  
          <button className="inline-flex items-center gap-2 rounded-[22px] border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-50">
            Learn More
  
            <ArrowUpRight
              size={18}
            />
          </button>
        </div>
  
        {/* Benefits Grid */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
  
          {benefits.map(
            (
              item
            ) => {
  
              const Icon =
                item.icon;
  
              return (
                <div
                  key={
                    item.title
                  }
                  className="group rounded-[30px] border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:bg-white hover:shadow-lg"
                >
  
                  {/* Icon */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-white shadow-sm transition group-hover:scale-105">
                    <Icon
                      size={26}
                      className="text-slate-900"
                    />
                  </div>
  
                  {/* Content */}
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {
                      item.title
                    }
                  </h3>
  
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {
                      item.description
                    }
                  </p>
                </div>
              );
            }
          )}
        </div>
      </div>
    );
  }