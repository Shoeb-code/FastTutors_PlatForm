import { Rocket, Search, BadgeCheck, Users, Sparkles, ArrowUpRight } from "lucide-react";

export default function FastCoinsBenefits() {
  const benefits = [
    {
      title: "Boost Profile Visibility",
      description: "Appear higher in tutor search results and get discovered faster by parents.",
      icon: Rocket,
    },
    {
      title: "Featured Search Ranking",
      description: "Stand out from other tutors with premium ranking placement.",
      icon: Search,
    },
    {
      title: "Premium Tutor Badge",
      description: "Build trust instantly with a verified premium tutor badge.",
      icon: BadgeCheck,
    },
    {
      title: "Priority Parent Leads",
      description: "Get faster access to serious parent inquiries and tuition requests.",
      icon: Users,
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 mb-4">
            <Sparkles size={14} />
            Premium Benefits
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">
            Why use FastCoins?
          </h2>
          <p className="mt-2 text-slate-500 max-w-xl">
            FastCoins help tutors grow faster, increase visibility, and connect with serious students.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-50 transition active:scale-95 whitespace-nowrap">
          Learn More
          <ArrowUpRight size={16} />
        </button>
      </div>

      {/* Benefits Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {benefits.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="group rounded-xl border border-slate-100 bg-slate-50 p-6 transition-all duration-300 hover:bg-white hover:border-slate-200 hover:shadow-md"
            >
              {/* Icon Container */}
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white shadow-sm border border-slate-100 mb-5 group-hover:scale-105 transition-transform duration-300">
                <Icon size={22} className="text-slate-900" />
              </div>

              {/* Content */}
              <h3 className="font-bold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}