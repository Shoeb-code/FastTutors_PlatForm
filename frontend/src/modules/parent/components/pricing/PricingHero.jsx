import { Check, Layers, ShieldCheck } from "lucide-react";

export default function PricingHero({ content }) {
  if (!content) return null;

  return (
    <header className="relative overflow-hidden bg-white border-b border-slate-200/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-12 sm:pb-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT: COMPACT HERO MESSAGING */}
          <div className="lg:col-span-7">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
                {content.eyebrow}
              </p>
            )}
            <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] text-slate-950 leading-[1.08]">
              {content.title}
            </h1>
            {content.description && (
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                {content.description}
              </p>
            )}
          </div>

          {/* RIGHT: SUBTLE LAYERED 3D SUBSCRIPTION UI COMPOSITION */}
          <div className="hidden lg:block lg:col-span-5 [perspective:1200px]">
            <div className="relative mx-auto max-w-[420px] rounded-2xl border border-slate-200/90 bg-slate-50/75 p-4 shadow-[0_18px_44px_-14px_rgba(15,23,42,0.08)]">
              <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0606cc] text-white">
                      <Layers size={16} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-950">
                        30-Day Parent Pass
                      </p>
                      <p className="text-[11px] text-slate-500">
                        Direct phone &amp; WhatsApp access
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    <ShieldCheck size={11} aria-hidden="true" />
                    0% Commission
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
                  {["3 Contacts", "10 Contacts", "25 Contacts"].map((tier, idx) => (
                    <div
                      key={tier}
                      className={`flex items-center justify-center gap-1 rounded-lg border py-1.5 font-semibold ${
                        idx === 1
                          ? "border-[#0606cc]/30 bg-indigo-50/60 text-[#0606cc]"
                          : "border-slate-200/80 bg-slate-50/60 text-slate-700"
                      }`}
                    >
                      <Check size={11} aria-hidden="true" />
                      <span>{tier}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
