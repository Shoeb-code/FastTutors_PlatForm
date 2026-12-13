import Value3DIcon from "./Value3DIcons";

const VALUES = [
  {
    number: "01",
    key: "student-first",
    tag: "Learner Focus",
    title: "Student First",
    description: "Every learning journey matters.",
    pillar: "Adapted around individual pace",
    stageBg: "bg-[#EFECE5]/80",
    accentBar: "bg-[#B9684D]",
  },
  {
    number: "02",
    key: "quality-education",
    tag: "Mastery",
    title: "Quality Education",
    description: "Make understanding the priority.",
    pillar: "Clarity over rote memorization",
    stageBg: "bg-[#DDE5DC]/45",
    accentBar: "bg-[#192B3A]",
  },
  {
    number: "03",
    key: "trusted-connections",
    tag: "Trust",
    title: "Trusted Connections",
    description: "Bring learners and educators together.",
    pillar: "Transparent, reliable matching",
    stageBg: "bg-[#EFECE5]/80",
    accentBar: "bg-[#7A947B]",
  },
  {
    number: "04",
    key: "continuous-growth",
    tag: "Momentum",
    title: "Continuous Growth",
    description: "Celebrate every step forward.",
    pillar: "Steady, lasting confidence",
    stageBg: "bg-[#DDE5DC]/45",
    accentBar: "bg-[#B9684D]",
  },
];

export default function AboutValues() {
  return (
    <section
      aria-labelledby="values-heading"
      className="border-t border-b border-[#E6E2DA] bg-[#F7F5F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Left-Aligned Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 bg-[#B9684D]"
              />
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                Our Values
              </p>
            </div>

            <h2
              id="values-heading"
              className="mt-4 text-3xl font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-4xl lg:text-[42px] lg:leading-[1.14]"
            >
              Principles that guide{" "}
              <span className="text-[#B9684D]">every session.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#65717C] sm:text-[15px]">
            Thoughtful standards built around how families seek guidance and how
            educators inspire lasting progress.
          </p>
        </div>

        {/* Dimensional 3D Value Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val) => (
            <article
              key={val.key}
              className="group relative flex flex-col justify-between rounded-[24px] border border-[#E6E2DA] bg-white p-5 shadow-[0_14px_38px_-18px_rgba(25,43,58,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#192B3A]/25 hover:shadow-[0_24px_50px_-18px_rgba(25,43,58,0.18)] motion-reduce:transform-none sm:p-6"
            >
              <div>
                {/* Top Index & Category Label */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs font-semibold tracking-wider text-[#65717C]">
                    {val.number}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#192B3A]">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${val.accentBar}`}
                    />
                    {val.tag}
                  </span>
                </div>

                {/* Sculpted 3D Stage */}
                <div
                  className={`relative mt-5 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-[#E6E2DA]/80 ${val.stageBg}`}
                >
                  {/* Subtle layered grid/floor ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-24 w-24 rounded-full border border-dashed border-[#192B3A]/12"
                  />
                  <div className="transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-105 group-hover:[transform:perspective(600px)_rotateX(5deg)_rotateY(-5deg)] motion-reduce:transform-none">
                    <Value3DIcon valueKey={val.key} className="h-24 w-24" />
                  </div>
                </div>

                {/* Title & Core Description */}
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#192B3A] transition-colors group-hover:text-[#B9684D]">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#65717C]">
                  {val.description}
                </p>
              </div>

              {/* Grounded Architectural Footer */}
              <div className="mt-5 border-t border-[#E6E2DA]/80 pt-3.5">
                <p className="text-[11.5px] font-medium text-[#192B3A]">
                  {val.pillar}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
