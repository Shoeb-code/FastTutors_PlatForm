import {
  Coins,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

import {
  useNavigate,
} from "react-router-dom";

export default function TutorHeroCard({
  tutor = {},
}) {

  const navigate =
    useNavigate();

  return (
    <div className="relative overflow-hidden rounded-[42px] bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-8 text-white shadow-[0_25px_80px_rgba(15,23,42,0.18)] lg:p-10">

      {/* Glow Effects */}
      <div className="absolute -right-20 -top-20 h-[280px] w-[280px] rounded-full bg-fuchsia-500/10 blur-[110px]" />

      <div className="absolute bottom-0 left-0 h-[220px] w-[220px] rounded-full bg-violet-500/10 blur-[100px]" />

      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

        {/* Left Content */}
        <div className="max-w-3xl">

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm backdrop-blur-md">
            <Sparkles
              size={16}
              className="text-yellow-300"
            />

            <span className="text-slate-200">
              Welcome back
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight lg:text-5xl">
            Hi,{" "}
            <span className="bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
              {
                tutor?.name
              }
            </span>{" "}
            👋
          </h1>

          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            Manage your
            teaching profile,
            students,
            availability,
            and grow your
            tutoring career
            with FastTutors.
          </p>
        </div>

        {/* FastCoins Card */}
        <div
          onClick={() =>navigate("/tutors/fastcoins") }
          className="group relative cursor-pointer overflow-hidden rounded-[34px] border border-white/10 bg-white/5 p-[1px] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-fuchsia-400/30"
        >
          <div className="relative overflow-hidden rounded-[33px]  p-6 text-white">

            {/* Glow */}
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-[60px]" />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between">

              <div>
                <div className="flex items-center gap-2 text-white/80">
                  <Coins
                    size={18}
                    className="text-yellow-500"
                  />

                  <span className="text-sm font-medium">
                    FastCoins
                  </span>
                </div>

                <h3 className="mt-3 text-5xl font-bold tracking-tight">
                  {
                    tutor?.fastCoins ||
                    0
                  }
                </h3>

                <p className="mt-2 text-sm text-white/75">
                  Premium wallet
                  balance
                </p>
              </div>

              {/* Icon */}
              <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-white/15 backdrop-blur-xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Coins
                  size={36}
                  className="text-yellow-400"
                />
              </div>
            </div>

            {/* CTA */}
            <div className="relative z-10 mt-5 flex items-center justify-between rounded-[20px] bg-white/10 px-4 py-3 backdrop-blur-md transition-all group-hover:bg-white/20">
              <span className="text-sm  font-medium">
                Buy More Coins
              </span>

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}