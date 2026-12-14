import { ArrowRight, Phone } from "lucide-react";

export default function TutorContactCTA({ ctaCopy, onContactClick }) {
  return (
    <section
      aria-labelledby="tutor-contact-cta-heading"
      className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] px-6 py-8 sm:px-10 sm:py-10"
    >
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B9684D]">
            Direct Enquiry
          </p>
          <h2
            id="tutor-contact-cta-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl"
          >
            {ctaCopy?.heading || "Interested in Learning with This Tutor?"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#65717C] sm:text-base">
            {ctaCopy?.description ||
              "Connect with the tutor to discuss your learning requirements, schedule, and subject goals."}
          </p>
        </div>

        <button
          type="button"
          onClick={onContactClick}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 cursor-pointer"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>{ctaCopy?.buttonLabel || "Contact Tutor"}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
