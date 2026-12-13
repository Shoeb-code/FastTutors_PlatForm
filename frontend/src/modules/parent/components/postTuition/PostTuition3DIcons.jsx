export default function PostTuition3DIcon({
  iconKey,
  className = "h-10 w-10",
}) {
  switch (iconKey) {
    case "parent":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="pt-parent-card" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DF8C6E" />
              <stop offset="1" stopColor="#B9684D" />
            </linearGradient>
            <linearGradient id="pt-parent-inner" x1="18" y1="16" x2="46" y2="48" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#F3EFE6" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="50" height="46" rx="14" fill="#192B3A" fillOpacity="0.12" />
          <rect x="7" y="7" width="50" height="46" rx="14" fill="url(#pt-parent-card)" />
          <rect x="13" y="13" width="38" height="34" rx="10" fill="url(#pt-parent-inner)" />
          <circle cx="32" cy="25" r="6" fill="#192B3A" />
          <path
            d="M21.5 40.5C21.5 35.8 26.2 33 32 33C37.8 33 42.5 35.8 42.5 40.5"
            stroke="#192B3A"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="47" cy="15" r="4" fill="#DDE5DC" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case "student":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="pt-stu-bg" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B5998" />
              <stop offset="1" stopColor="#192B3A" />
            </linearGradient>
            <linearGradient id="pt-stu-page" x1="16" y1="22" x2="48" y2="46" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#E6E2DA" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="50" height="46" rx="14" fill="#192B3A" fillOpacity="0.14" />
          <rect x="7" y="7" width="50" height="46" rx="14" fill="url(#pt-stu-bg)" />
          {/* 3D Open Book */}
          <path d="M16 24L32 21V43L16 45V24Z" fill="url(#pt-stu-page)" />
          <path d="M48 24L32 21V43L48 45V24Z" fill="#EAE4D8" />
          <path d="M32 21V43" stroke="#C5BEB0" strokeWidth="1.4" />
          {/* Mortarboard cap floating above */}
          <path d="M32 11L47 17.5L32 24L17 17.5L32 11Z" fill="#DF8C6E" />
          <path d="M44 19V27" stroke="#DDE5DC" strokeWidth="2" strokeLinecap="round" />
          <circle cx="44" cy="28.5" r="2.2" fill="#DDE5DC" />
        </svg>
      );

    case "preferences":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="pt-pref-bg" x1="10" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#EAB308" />
              <stop offset="1" stopColor="#B9684D" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="50" height="46" rx="14" fill="#192B3A" fillOpacity="0.12" />
          <rect x="7" y="7" width="50" height="46" rx="14" fill="url(#pt-pref-bg)" />
          {/* Crisp Sliders + Verified Star Tile */}
          <rect x="14" y="15" width="36" height="30" rx="8" fill="#FFFFFF" />
          <path d="M21 24H43" stroke="#E6E2DA" strokeWidth="3" strokeLinecap="round" />
          <circle cx="35" cy="24" r="4" fill="#192B3A" />
          <path d="M21 36H43" stroke="#E6E2DA" strokeWidth="3" strokeLinecap="round" />
          <circle cx="26" cy="36" r="4" fill="#B9684D" />
        </svg>
      );

    case "location":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="pt-loc-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4D8B6F" />
              <stop offset="1" stopColor="#2A5B47" />
            </linearGradient>
            <linearGradient id="pt-loc-pin" x1="24" y1="14" x2="40" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#DDE5DC" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="50" height="46" rx="14" fill="#192B3A" fillOpacity="0.14" />
          <rect x="7" y="7" width="50" height="46" rx="14" fill="url(#pt-loc-bg)" />
          <ellipse cx="32" cy="44.5" rx="11" ry="3.2" fill="#192B3A" fillOpacity="0.25" />
          <path
            d="M32 14C25.9 14 21 18.9 21 25C21 33.2 32 43 32 43C32 43 43 33.2 43 25C43 18.9 38.1 14 32 14Z"
            fill="url(#pt-loc-pin)"
          />
          <circle cx="32" cy="25" r="4.5" fill="#B9684D" />
        </svg>
      );

    case "budget":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="pt-bud-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#6366F1" />
              <stop offset="1" stopColor="#3730A3" />
            </linearGradient>
            <linearGradient id="pt-bud-coin" x1="20" y1="16" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE68A" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="50" height="46" rx="14" fill="#192B3A" fillOpacity="0.14" />
          <rect x="7" y="7" width="50" height="46" rx="14" fill="url(#pt-bud-bg)" />
          <circle cx="32" cy="30" r="14" fill="url(#pt-bud-coin)" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M27.5 24.5H36.5M27.5 29H36.5M29.5 24.5C32.5 24.5 34.2 26.2 34.2 29C34.2 31.8 31.8 33.2 28.5 33.2L35.2 38.5"
            stroke="#192B3A"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "verify":
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="pt-ver-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop stopColor="#264056" />
              <stop offset="1" stopColor="#13212D" />
            </linearGradient>
            <linearGradient id="pt-ver-shield" x1="20" y1="14" x2="44" y2="46" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DDE5DC" />
              <stop offset="1" stopColor="#8FB39A" />
            </linearGradient>
          </defs>
          <rect x="7" y="10" width="50" height="46" rx="14" fill="#192B3A" fillOpacity="0.18" />
          <rect x="7" y="7" width="50" height="46" rx="14" fill="url(#pt-ver-bg)" />
          <path
            d="M32 14L45 19V29.5C45 37.5 39.2 44.3 32 47C24.8 44.3 19 37.5 19 29.5V19L32 14Z"
            fill="url(#pt-ver-shield)"
          />
          <path
            d="M26.5 30.2L30.2 33.9L38 26.1"
            stroke="#192B3A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "hero":
    default:
      return (
        <svg viewBox="0 0 96 96" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id="pt-hero-cover" x1="16" y1="28" x2="80" y2="76" gradientUnits="userSpaceOnUse">
              <stop stopColor="#264056" />
              <stop offset="1" stopColor="#142330" />
            </linearGradient>
            <linearGradient id="pt-hero-cap" x1="26" y1="12" x2="70" y2="42" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DF8C6E" />
              <stop offset="1" stopColor="#B9684D" />
            </linearGradient>
          </defs>
          <ellipse cx="48" cy="83" rx="30" ry="5" fill="#192B3A" fillOpacity="0.12" />
          {/* 3D Open Study Book */}
          <path d="M16 40L48 34V74L16 78V40Z" fill="url(#pt-hero-cover)" />
          <path d="M80 40L48 34V74L80 78V40Z" fill="#1E3345" />
          <path d="M20 37L48 31.5V69L20 73.5V37Z" fill="#FFFFFF" />
          <path d="M76 37L48 31.5V69L76 73.5V37Z" fill="#F3EFE6" />
          <path d="M48 31.5V69" stroke="#D2CBC0" strokeWidth="1.5" />
          <path d="M26 45H41M26 52H41M26 59H36" stroke="#192B3A" strokeOpacity="0.22" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M55 45H70M55 52H66" stroke="#192B3A" strokeOpacity="0.22" strokeWidth="2.2" strokeLinecap="round" />
          {/* Floating Graduation Cap Emblem */}
          <path d="M48 13L72 23.5L48 34L24 23.5L48 13Z" fill="url(#pt-hero-cap)" />
          <path d="M35 28.5V36C35 39 40.8 41.5 48 41.5C55.2 41.5 61 39 61 36V28.5L48 34L35 28.5Z" fill="#192B3A" />
          <path d="M67 26V39" stroke="#DDE5DC" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="67" cy="41.5" r="3" fill="#B9684D" />
        </svg>
      );
  }
}
