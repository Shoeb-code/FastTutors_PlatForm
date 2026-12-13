import { Check, Layers, ShieldCheck } from "lucide-react";

export default function PricingHero({ content }) {
  if (!content) return null;

  return (
    <header className="border-b border-[#E6E2DA] bg-white">
      <div className="mx-auto max-w-[1300px] px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: EDITORIAL INTRODUCTION */}
          <div className="lg:col-span-7">
            {content.eyebrow && (
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 bg-[#B9684D]"
                />
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                  {content.eyebrow}
                </p>
              </div>
            )}

            <h1 className="mt-4 max-w-[600px] text-[32px] leading-[1.12] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-[42px] lg:text-[46px]">
              {content.title}{" "}
              {content.titleHighlight && (
                <span className="text-[#B9684D]">{content.titleHighlight}</span>
              )}
            </h1>

            {content.description && (
              <p className="mt-4 max-w-[520px] text-base leading-[1.68] text-[#65717C]">
                {content.description}
              </p>
            )}
          </div>

          {/* RIGHT: SUBTLE MEMBERSHIP PASS SUMMARY */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="ml-auto max-w-[420px] rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-4">
              <div className="rounded-xl border border-[#E6E2DA] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#192B3A] text-[#F7F5F0]">
                      <Layers size={16} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#192B3A]">
                        30-Day Parent Pass
                      </p>
                      <p className="text-[11px] text-[#65717C]">
                        Direct phone &amp; WhatsApp access
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#DDE5DC] px-2.5 py-1 text-[10.5px] font-semibold text-[#192B3A]">
                    <ShieldCheck size={11} aria-hidden="true" />
                    0% Commission
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-3 gap-2 border-t border-[#E6E2DA] pt-3 text-[11px]">
                  {["3 Contacts", "10 Contacts", "25 Contacts"].map(
                    (tier, idx) => (
                      <div
                        key={tier}
                        className={`flex items-center justify-center gap-1 rounded-lg border py-1.5 font-medium ${
                          idx === 1
                            ? "border-[#B9684D]/45 bg-[#F7F5F0] text-[#192B3A]"
                            : "border-[#E6E2DA] bg-white text-[#65717C]"
                        }`}
                      >
                        <Check
                          size={11}
                          className={
                            idx === 1 ? "text-[#B9684D]" : "text-[#192B3A]"
                          }
                          aria-hidden="true"
                        />
                        <span>{tier}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
