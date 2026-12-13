import { Compass3D, LocationPin3D } from "./City3DIcons";
import { SubjectsBook3D } from "../tutorProfile/TutorProfile3DIcons";

const STEP_ICONS = [LocationPin3D, SubjectsBook3D, Compass3D];

export default function CityProcessTimeline({ processCopy }) {
  const steps = Array.isArray(processCopy?.steps) ? processCopy.steps : [];
  if (steps.length === 0) return null;

  return (
    <section
      aria-labelledby="city-process-heading"
      className="border-t border-slate-200/80 bg-white py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <span className="text-xs font-semibold tracking-wider text-indigo-700 uppercase">
            {processCopy?.eyebrow || "HOW IT WORKS"}
          </span>
          <h2
            id="city-process-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl"
          >
            {processCopy?.heading || "How Location-Based Discovery Works"}
          </h2>
        </div>

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-7 right-16 left-16 hidden h-0.5 bg-gradient-to-r from-indigo-200 via-blue-200 to-indigo-200 md:block"
          />

          {steps.map((step, index) => {
            const IconComp = STEP_ICONS[index % STEP_ICONS.length];
            return (
              <div
                key={step.number}
                className="relative flex items-start gap-4 md:flex-col md:items-start"
              >
                <div className="relative z-10 flex shrink-0 items-center gap-3 rounded-2xl border border-slate-200/90 bg-white p-1.5 shadow-xs">
                  <IconComp className="h-11 w-11" />
                  <span className="pr-2 font-mono text-xs font-bold text-indigo-700">
                    {step.number}
                  </span>
                </div>

                <div className="pt-1 md:pt-2">
                  <h3 className="text-base font-bold text-slate-950 sm:text-lg">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
