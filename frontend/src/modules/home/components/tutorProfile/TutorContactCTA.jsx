import { ArrowRight, Phone } from "lucide-react";

export default function TutorContactCTA({ ctaCopy, onContactClick }) {
  return (
    <section
      aria-labelledby="tutor-contact-cta-heading"
      className="rounded-2xl border border-slate-800 bg-[#1E1B4B] px-6 py-8 text-white shadow-md sm:px-10 sm:py-10"
    >
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2
            id="tutor-contact-cta-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {ctaCopy?.heading || "Interested in Learning with This Tutor?"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-indigo-100/85 sm:text-base">
            {ctaCopy?.description ||
              "Connect with the tutor to discuss your learning requirements, schedule, and subject goals."}
          </p>
        </div>

        <button
          type="button"
          onClick={onContactClick}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-[#1E1B4B] shadow-sm transition-colors hover:bg-indigo-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1B4B]"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{ctaCopy?.buttonLabel || "Contact Tutor"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
