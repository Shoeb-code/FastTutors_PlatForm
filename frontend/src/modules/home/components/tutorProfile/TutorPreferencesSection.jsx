import { Phone, Sparkles } from "lucide-react";
import {
  LocationPin3D,
  PricingWallet3D,
  ScheduleCalendar3D,
  TeachingLaptop3D,
} from "./TutorProfile3DIcons";

function formatDayName(day = "") {
  if (!day) return "";
  return day.charAt(0).toUpperCase() + day.slice(1);
}

export default function TutorPreferencesSection({
  tutor = {},
  sectionCopy,
  onContactClick,
}) {
  const teachingModes = Array.isArray(tutor?.teachingModes)
    ? tutor.teachingModes.filter(Boolean)
    : [];
  const classes = Array.isArray(tutor?.classes)
    ? tutor.classes.filter(Boolean)
    : [];
  const areas = Array.isArray(tutor?.location?.areas)
    ? tutor.location.areas.filter(Boolean)
    : [];
  const locationParts = [
    ...areas,
    tutor?.location?.city,
    tutor?.location?.state,
    tutor?.location?.pincode,
  ].filter(Boolean);
  const locationSummary =
    locationParts.length > 0
      ? locationParts.join(", ")
      : tutor?.location?.country || "";

  const availabilityList = Array.isArray(tutor?.availability)
    ? tutor.availability.filter((slot) => slot?.day)
    : [];

  const hourlyRate = Number(tutor?.pricing?.hourlyRate || 0);
  const monthlyRate = Number(tutor?.pricing?.monthlyRate || 0);
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);

  const preferenceItems = [
    teachingModes.length > 0 && {
      key: "modes",
      icon: TeachingLaptop3D,
      label: "Online / Offline Teaching",
      value: teachingModes
        .map((m) => m.charAt(0).toUpperCase() + m.slice(1))
        .join(", "),
    },
    locationSummary && {
      key: "location",
      icon: LocationPin3D,
      label: "Service Location",
      value: locationSummary,
    },
    classes.length > 0 && {
      key: "classes",
      icon: ScheduleCalendar3D,
      label: "Student Grade / Class Levels",
      value: classes.join(", "),
    },
  ].filter(Boolean);

  return (
    <section
      id="preferences"
      aria-labelledby="teaching-preferences-heading"
      className="scroll-mt-32 grid grid-cols-1 gap-8 lg:grid-cols-12"
    >
      {/* Teaching Preferences & Availability */}
      <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8 lg:col-span-7">
        <div className="flex items-center gap-3.5">
          <ScheduleCalendar3D className="h-11 w-11 shrink-0" />
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
              Availability &amp; Location
            </p>
            <h2
              id="teaching-preferences-heading"
              className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl"
            >
              {sectionCopy?.preferencesTitle || "Teaching Preferences"}
            </h2>
          </div>
        </div>

        {preferenceItems.length > 0 ? (
          <div className="mt-6 space-y-3.5">
            {preferenceItems.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.key}
                  className="flex items-start gap-3.5 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/65 p-4"
                >
                  <IconComp className="h-10 w-10 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#65717C]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#192B3A]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="mt-5 text-sm text-[#65717C]">
            No specific teaching preferences listed yet.
          </p>
        )}

        {availabilityList.length > 0 && (
          <div className="mt-6 border-t border-[#E6E2DA] pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#65717C]">
              Available Time Slots
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {availabilityList.map((slot, index) => (
                <div
                  key={slot._id || index}
                  className="flex items-center justify-between rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2.5 text-xs sm:text-sm"
                >
                  <span className="font-semibold text-[#192B3A]">
                    {formatDayName(slot.day)}
                  </span>
                  <span className="font-medium text-[#65717C] tabular-nums">
                    {slot.startTime && slot.endTime
                      ? `${slot.startTime} – ${slot.endTime}`
                      : slot.startTime
                      ? `From ${slot.startTime}`
                      : slot.endTime
                      ? `Until ${slot.endTime}`
                      : "Flexible"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Pricing Summary */}
      <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8 lg:col-span-5">
        <div className="flex items-center gap-3.5">
          <PricingWallet3D className="h-11 w-11 shrink-0" />
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
              Fees Set by Tutor
            </p>
            <h2 className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl">
              {sectionCopy?.pricingTitle || "Tuition Fee & Pricing"}
            </h2>
          </div>
        </div>

        <div className="mt-6 space-y-3.5">
          {hourlyRate > 0 && (
            <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 p-4">
              <p className="text-xs font-medium text-[#65717C]">Hourly Rate</p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#192B3A] tabular-nums sm:text-3xl">
                ₹{hourlyRate.toLocaleString("en-IN")}
                <span className="ml-1 text-sm font-medium text-[#65717C]">
                  / hour
                </span>
              </p>
            </div>
          )}

          {monthlyRate > 0 && (
            <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 p-4">
              <p className="text-xs font-medium text-[#65717C]">
                Monthly Package
              </p>
              <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#192B3A] tabular-nums sm:text-3xl">
                ₹{monthlyRate.toLocaleString("en-IN")}
                <span className="ml-1 text-sm font-medium text-[#65717C]">
                  / month
                </span>
              </p>
            </div>
          )}

          {hourlyRate === 0 && monthlyRate === 0 && (
            <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 p-4">
              <p className="text-xs font-medium text-[#65717C]">Fee Structure</p>
              <p className="mt-1 text-lg font-bold text-[#192B3A]">
                Fee on Request / Negotiable
              </p>
            </div>
          )}

          {freeDemo && (
            <div className="flex items-center gap-2 rounded-xl border border-[#DDE5DC] bg-[#DDE5DC]/60 px-4 py-3 text-xs font-semibold text-[#192B3A] sm:text-sm">
              <Sparkles className="h-4 w-4 shrink-0 text-[#B9684D]" aria-hidden="true" />
              <span>Free introductory demo class offered</span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onContactClick}
          className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 cursor-pointer"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Contact Tutor</span>
        </button>
      </div>
    </section>
  );
}
