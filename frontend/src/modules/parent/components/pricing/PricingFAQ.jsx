import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function PricingFAQ({ content }) {
  const [openIndex, setOpenIndex] = useState(0);
  if (!content) return null;
  const items = content.items || [];

  return (
    <section
      aria-labelledby="pricing-faq-heading"
      className="border-b border-[#E6E2DA] bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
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
          <h2
            id="pricing-faq-heading"
            className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#192B3A] sm:text-4xl"
          >
            {content.title}
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E6E2DA] rounded-2xl border border-[#E6E2DA] bg-white">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `pricing-faq-panel-${idx}`;
            const buttonId = `pricing-faq-button-${idx}`;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F7F5F0]/60 focus:outline-none focus-visible:bg-[#F7F5F0] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#192B3A] sm:px-6 sm:py-5"
                  >
                    <span className="text-sm font-semibold text-[#192B3A] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className={`shrink-0 text-[#65717C] transition-transform duration-200 motion-reduce:transition-none ${
                        isOpen ? "rotate-180 text-[#B9684D]" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#65717C] sm:px-6">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
