export function LocationPin3D({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="16" fill="#FFF1F2" />
      <rect x="6.5" y="6.5" width="51" height="51" rx="15.5" stroke="#FECDD3" />
      <ellipse cx="32" cy="47" rx="9" ry="2.8" fill="#FDA4AF" opacity="0.7" />
      <path d="M32 16C25.4 16 20 21.4 20 28C20 36.8 32 46 32 46C32 46 44 36.8 44 28C44 21.4 38.6 16 32 16Z" fill="#F43F5E" />
      <circle cx="32" cy="27.5" r="4.8" fill="#FFFFFF" />
    </svg>
  );
}

export function CitySkylineIllustration({ className = "h-16 w-16", accent = "indigo" }) {
  const palette = {
    indigo: { bg: "#EEF2FF", border: "#C7D2FE", main: "#4F46E5", light: "#818CF8", pin: "#F43F5E" },
    blue: { bg: "#EFF6FF", border: "#BFDBFE", main: "#2563EB", light: "#60A5FA", pin: "#F59E0B" },
    violet: { bg: "#F5F3FF", border: "#DDD6FE", main: "#6D28D9", light: "#A78BFA", pin: "#EC4899" },
    amber: { bg: "#FFFBEB", border: "#FDE68A", main: "#D97706", light: "#FBBF24", pin: "#4F46E5" },
  };
  const c = palette[accent] || palette.indigo;

  return (
    <svg viewBox="0 0 80 64" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="6" width="72" height="52" rx="14" fill={c.bg} stroke={c.border} />
      <rect x="16" y="28" width="14" height="22" rx="3" fill={c.light} />
      <rect x="33" y="18" width="16" height="32" rx="3" fill={c.main} />
      <rect x="52" y="24" width="12" height="26" rx="3" fill={c.light} />
      <rect x="37" y="24" width="3" height="3" rx="0.8" fill="#FFFFFF" />
      <rect x="42" y="24" width="3" height="3" rx="0.8" fill="#FFFFFF" />
      <rect x="37" y="31" width="3" height="3" rx="0.8" fill="#FFFFFF" />
      <rect x="42" y="31" width="3" height="3" rx="0.8" fill="#FFFFFF" />
      <circle cx="58" cy="16" r="5" fill={c.pin} />
      <circle cx="58" cy="16" r="2" fill="#FFFFFF" />
    </svg>
  );
}

export function Compass3D({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="6" width="52" height="52" rx="16" fill="#EFF6FF" />
      <rect x="6.5" y="6.5" width="51" height="51" rx="15.5" stroke="#BFDBFE" />
      <circle cx="32" cy="32" r="15" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
      <path d="M38 26L34.5 34.5L26 38L29.5 29.5L38 26Z" fill="#4F46E5" />
      <circle cx="32" cy="32" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export function CityMapIllustration({ featuredCity, previewTutors = [] }) {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-[0_20px_50px_-15px_rgba(30,27,75,0.12)] sm:p-6">
        {/* Top map grid header */}
        <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-[#F8FAFC] p-5">
          <svg
            viewBox="0 0 400 210"
            fill="none"
            className="h-44 w-full sm:h-48"
            aria-hidden="true"
          >
            {/* Subtle grid lines */}
            <path d="M0 42H400M0 84H400M0 126H400M0 168H400" stroke="#E2E8F0" strokeWidth="1" />
            <path d="M66 0V210M133 0V210M200 0V210M266 0V210M333 0V210" stroke="#E2E8F0" strokeWidth="1" />

            {/* Connecting discovery curves */}
            <path
              d="M78 148C130 112 165 65 218 78C262 88 290 54 334 62"
              stroke="#6366F1"
              strokeWidth="2.5"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
            <path
              d="M110 72C155 128 228 156 305 138"
              stroke="#93C5FD"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />

            {/* Soft radius rings */}
            <circle cx="218" cy="78" r="36" fill="#6366F1" fillOpacity="0.08" />
            <circle cx="218" cy="78" r="18" fill="#6366F1" fillOpacity="0.14" />

            {/* Pin 1 (Primary) */}
            <path
              d="M218 46C207.5 46 199 54.5 199 65C199 79 218 94 218 94C218 94 237 79 237 65C237 54.5 228.5 46 218 46Z"
              fill="#1E1B4B"
            />
            <circle cx="218" cy="64" r="6.5" fill="#FFFFFF" />

            {/* Pin 2 */}
            <path
              d="M84 118C76.8 118 71 123.8 71 131C71 140.5 84 150 84 150C84 150 97 140.5 97 131C97 123.8 91.2 118 84 118Z"
              fill="#4F46E5"
            />
            <circle cx="84" cy="130" r="4.5" fill="#FFFFFF" />

            {/* Pin 3 */}
            <path
              d="M326 42C319.4 42 314 47.4 314 54C314 62.8 326 72 326 72C326 72 338 62.8 338 54C338 47.4 332.6 42 326 42Z"
              fill="#F43F5E"
            />
            <circle cx="326" cy="53.5" r="4" fill="#FFFFFF" />
          </svg>

          {featuredCity && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 shadow-2xs">
              <div>
                <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Active Location
                </p>
                <p className="text-sm font-bold text-slate-900">
                  {featuredCity.city}
                  {featuredCity.state ? `, ${featuredCity.state}` : ""}
                </p>
              </div>
              <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                {featuredCity.count} {featuredCity.count === 1 ? "Tutor" : "Tutors"}
              </span>
            </div>
          )}
        </div>

        {/* Real tutor mini previews from API */}
        {previewTutors.length > 0 && (
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {previewTutors.slice(0, 2).map((tutor) => {
              const name = tutor?.userId?.name || tutor?.name || "Tutor";
              const city = tutor?.location?.city;
              const subject = Array.isArray(tutor?.subjects)
                ? tutor.subjects[0]
                : null;
              return (
                <div
                  key={tutor._id}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
                >
                  {tutor?.profilePhoto ? (
                    <img
                      src={tutor.profilePhoto}
                      alt={name}
                      className="h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1E1B4B] text-xs font-bold text-white">
                      {name.slice(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900">
                      {name}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {[subject, city].filter(Boolean).join(" · ") || "FastTutors Educator"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
