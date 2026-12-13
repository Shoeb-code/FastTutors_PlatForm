import {
  UserCheck,
  Search,
  BookOpen,
  Laptop,
  Award,
  Sliders,
} from "lucide-react";

const BENEFIT_ICONS = {
  identity: UserCheck,
  reach: Search,
  showcase: BookOpen,
  flexible: Laptop,
  journey: Award,
  management: Sliders,
};

function Identity3DMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-12 w-12 shrink-0"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        fill="#FFFFFF"
        stroke="#E6E2DA"
      />
      {/* Isometric Profile Card Layers */}
      <rect x="13" y="16" width="38" height="32" rx="6" fill="#192B3A" />
      <rect x="15" y="14" width="34" height="30" rx="6" fill="#DDE5DC" />
      <circle cx="25" cy="25" r="4.5" fill="#192B3A" />
      <path
        d="M19 36C19 33 21.7 31 25 31C28.3 31 31 33 31 36"
        stroke="#192B3A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <rect x="34" y="21" width="11" height="3" rx="1.5" fill="#B9684D" />
      <rect x="34" y="27" width="9" height="2.5" rx="1.25" fill="#192B3A" fillOpacity="0.45" />
      <rect x="34" y="33" width="11" height="2.5" rx="1.25" fill="#192B3A" fillOpacity="0.3" />
    </svg>
  );
}

function Reach3DMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-12 w-12 shrink-0"
    >
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="14"
        fill="#13222F"
        stroke="#2C4459"
      />
      {/* Orbit Rings & Discovery Signal */}
      <circle
        cx="30"
        cy="30"
        r="15"
        stroke="#DDE5DC"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />
      <circle cx="30" cy="30" r="9.5" fill="#DDE5DC" fillOpacity="0.18" stroke="#DDE5DC" strokeWidth="2" />
      <circle cx="30" cy="30" r="3.5" fill="#B9684D" />
      <path
        d="M37 37L46 46"
        stroke="#B9684D"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="46" cy="18" r="3.2" fill="#DDE5DC" />
    </svg>
  );
}

export default function TutorBenefits({ content }) {
  if (!content) return null;
  const items = content.items || [];
  const featured = items.filter((i) => i.featured);
  const compact = items.filter((i) => !i.featured);

  return (
    <section
      aria-labelledby="tutor-benefits-heading"
      className="border-b border-[#E6E2DA] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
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
            <h2
              id="tutor-benefits-heading"
              className="mt-4 text-3xl leading-[1.13] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-4xl lg:text-[42px]"
            >
              {content.title}
            </h2>
          </div>

          <p className="text-sm leading-relaxed text-[#65717C] sm:text-[15px] lg:col-span-5 lg:pb-1 lg:text-right">
            Tools built to present your expertise clearly and connect directly
            with active student demand.
          </p>
        </div>

        {/* Asymmetric 2 Featured Contrasting Surfaces + 4 Structured Rows */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: 2 CONTRASTING FEATURED PANELS */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {featured.map((item, idx) => {
              const isDarkFeatured = idx === 1;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-200 sm:p-8 ${
                    isDarkFeatured
                      ? "border-[#192B3A] bg-[#192B3A] text-[#F7F5F0]"
                      : "border-[#E6E2DA] bg-[#F7F5F0] text-[#192B3A] hover:border-[#192B3A]/30"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    {isDarkFeatured ? <Reach3DMark /> : <Identity3DMark />}
                    <span
                      className={`font-mono text-xs font-semibold ${
                        isDarkFeatured ? "text-[#DDE5DC]" : "text-[#65717C]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3
                      className={`text-xl font-semibold tracking-tight ${
                        isDarkFeatured ? "text-white" : "text-[#192B3A]"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed sm:text-[15px] ${
                        isDarkFeatured ? "text-[#C7D0D8]" : "text-[#65717C]"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* RIGHT: NUMBERED CAPABILITY LEDGER */}
          <div className="flex flex-col justify-between divide-y divide-[#E6E2DA] rounded-2xl border border-[#E6E2DA] bg-white lg:col-span-6">
            {compact.map((item, idx) => {
              const Icon = BENEFIT_ICONS[item.id] || BookOpen;
              const num = String(featured.length + idx + 1).padStart(2, "0");
              const isSageTint = idx % 2 === 1;

              return (
                <div
                  key={item.id}
                  className="group flex flex-1 items-start gap-4 p-5 transition-colors duration-150 hover:bg-[#F7F5F0]/55 sm:gap-5 sm:p-6"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6E2DA] text-[#192B3A] transition-colors group-hover:border-[#B9684D]/50 group-hover:text-[#B9684D] ${
                      isSageTint ? "bg-[#DDE5DC]/45" : "bg-[#F7F5F0]"
                    }`}
                  >
                    <Icon size={18} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold tracking-tight text-[#192B3A]">
                        {item.title}
                      </h3>
                      <span className="font-mono text-[11px] font-semibold text-[#65717C]">
                        {num}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#65717C]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
