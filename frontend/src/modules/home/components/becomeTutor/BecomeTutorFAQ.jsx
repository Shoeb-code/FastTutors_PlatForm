import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function BecomeTutorFAQ({ content }) {
  const [openIndex, setOpenIndex] = useState(0);
  if (!content) return null;
  const items = content.items || [];

  return (
    <section
      aria-labelledby="become-tutor-faq-heading"
      className="bg-slate-50/70 py-16 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="become-tutor-faq-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-200/90 bg-white divide-y divide-slate-200/70">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `become-faq-panel-${idx}`;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer hover:bg-slate-50/60 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-950">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={17}
                    aria-hidden="true"
                    className={`shrink-0 text-slate-400 transition-transform duration-150 ${
                      isOpen ? "rotate-180 text-[#0606cc]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    className="px-5 pb-5 sm:px-6 text-sm leading-relaxed text-slate-600"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
