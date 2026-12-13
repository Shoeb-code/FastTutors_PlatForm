export default function Value3DIcon({ valueKey, className = "h-24 w-24" }) {
  switch (valueKey) {
    case "student-first":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id="v1-base" x1="20" y1="20" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#263E52" />
              <stop offset="1" stopColor="#13212D" />
            </linearGradient>
            <linearGradient id="v1-ring" x1="28" y1="26" x2="92" y2="94" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6F0E5" />
              <stop offset="1" stopColor="#BACAB9" />
            </linearGradient>
            <linearGradient id="v1-star" x1="42" y1="32" x2="78" y2="86" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DF8C6E" />
              <stop offset="0.55" stopColor="#B9684D" />
              <stop offset="1" stopColor="#8E4730" />
            </linearGradient>
            <filter id="v1-shadow" x="14" y="18" width="92" height="92" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#192B3A" floodOpacity="0.22" />
            </filter>
          </defs>

          {/* Ground reflection */}
          <ellipse cx="60" cy="103" rx="30" ry="5.5" fill="#192B3A" fillOpacity="0.12" />

          {/* Tilted 3D Compass Disc */}
          <g filter="url(#v1-shadow)">
            <circle cx="60" cy="58" r="34" fill="url(#v1-base)" />
            <circle cx="60" cy="56" r="32" stroke="url(#v1-ring)" strokeWidth="2.5" strokeOpacity="0.45" />
            <circle cx="60" cy="56" r="24" fill="#1E3345" stroke="#DDE5DC" strokeOpacity="0.28" strokeWidth="1.2" />
          </g>

          {/* Specular top rim */}
          <path
            d="M35 41C41 31 51 26 62 26"
            stroke="#FFFFFF"
            strokeOpacity="0.32"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* 3D Faceted Guiding Star */}
          <path
            d="M60 33L66.8 49.2L83 56L66.8 62.8L60 79L53.2 62.8L37 56L53.2 49.2L60 33Z"
            fill="url(#v1-star)"
          />
          <path
            d="M60 33L60 79L53.2 62.8L37 56L53.2 49.2L60 33Z"
            fill="#FFFFFF"
            fillOpacity="0.16"
          />
          <circle cx="60" cy="56" r="5" fill="#F7F5F0" />
          <circle cx="60" cy="56" r="2.2" fill="#192B3A" />

          {/* Orbit accent dot */}
          <circle cx="89" cy="31" r="4.5" fill="#B9684D" />
          <circle cx="87.8" cy="29.8" r="1.4" fill="#FFFFFF" fillOpacity="0.7" />
        </svg>
      );

    case "quality-education":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id="v2-cover" x1="20" y1="36" x2="100" y2="94" gradientUnits="userSpaceOnUse">
              <stop stopColor="#263E52" />
              <stop offset="1" stopColor="#12202C" />
            </linearGradient>
            <linearGradient id="v2-page-l" x1="25" y1="34" x2="60" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FFFFFF" />
              <stop offset="1" stopColor="#EAE5DA" />
            </linearGradient>
            <linearGradient id="v2-page-r" x1="60" y1="34" x2="95" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FAF8F4" />
              <stop offset="1" stopColor="#E1DBD0" />
            </linearGradient>
            <linearGradient id="v2-ribbon" x1="70" y1="42" x2="80" y2="92" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DF8C6E" />
              <stop offset="1" stopColor="#A6553B" />
            </linearGradient>
            <filter id="v2-shadow" x="14" y="26" width="94" height="76" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="8" stdDeviation="5.5" floodColor="#192B3A" floodOpacity="0.2" />
            </filter>
          </defs>

          <ellipse cx="60" cy="102" rx="34" ry="5.5" fill="#192B3A" fillOpacity="0.12" />

          <g filter="url(#v2-shadow)">
            {/* Hardcover base */}
            <path
              d="M20 44C20 41 22.5 39 25.5 39H55C57.8 39 60 41 60 43.5C60 41 62.2 39 65 39H94.5C97.5 39 100 41 100 44V83C100 86 97.5 88 94.5 88H64C61.8 88 60 89.5 60 91C60 89.5 58.2 88 56 88H25.5C22.5 88 20 86 20 83V44Z"
              fill="url(#v2-cover)"
            />
            {/* Stacked bottom page thickness */}
            <path
              d="M24 79L60 84L96 79V83.5L60 88.5L24 83.5V79Z"
              fill="#DDE5DC"
            />
            {/* Left & Right dimensional open pages */}
            <path
              d="M25 36C25 33.8 26.8 32 29 32H54C57.3 32 60 34.7 60 38V82C56.5 79.5 52 78.5 47 78.5H29C26.8 78.5 25 76.7 25 74.5V36Z"
              fill="url(#v2-page-l)"
            />
            <path
              d="M95 36C95 33.8 93.2 32 91 32H66C62.7 32 60 34.7 60 38V82C63.5 79.5 68 78.5 73 78.5H91C93.2 78.5 95 76.7 95 74.5V36Z"
              fill="url(#v2-page-r)"
            />
            {/* Center gutter crease */}
            <path d="M60 38V82" stroke="#CFC8BA" strokeWidth="1.4" />
          </g>

          {/* Page lines */}
          <path d="M33 44H51M33 52H51M33 60H46" stroke="#192B3A" strokeOpacity="0.22" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M69 44H87M69 52H84" stroke="#192B3A" strokeOpacity="0.22" strokeWidth="2.2" strokeLinecap="round" />

          {/* Floating Terracotta Ribbon Bookmark */}
          <path
            d="M72 32H81V70L76.5 65.5L72 70V32Z"
            fill="url(#v2-ribbon)"
          />
          <path d="M72 32H76.5V65.5L72 70V32Z" fill="#FFFFFF" fillOpacity="0.14" />
        </svg>
      );

    case "trusted-connections":
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id="v3-shield" x1="28" y1="22" x2="92" y2="94" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2A4358" />
              <stop offset="1" stopColor="#142330" />
            </linearGradient>
            <linearGradient id="v3-inner" x1="38" y1="32" x2="82" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DDE5DC" />
              <stop offset="1" stopColor="#B8C8B7" />
            </linearGradient>
            <linearGradient id="v3-core" x1="46" y1="45" x2="74" y2="73" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DF8C6E" />
              <stop offset="1" stopColor="#A9583D" />
            </linearGradient>
            <filter id="v3-shadow" x="20" y="18" width="80" height="86" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="8" stdDeviation="5.5" floodColor="#192B3A" floodOpacity="0.22" />
            </filter>
          </defs>

          <ellipse cx="60" cy="103" rx="28" ry="5" fill="#192B3A" fillOpacity="0.12" />

          {/* Dimensional Shield */}
          <g filter="url(#v3-shadow)">
            <path
              d="M60 22L89 32.5V56.5C89 74.2 76.4 89.2 60 95C43.6 89.2 31 74.2 31 56.5V32.5L60 22Z"
              fill="url(#v3-shield)"
            />
            {/* Bevel highlight on left half */}
            <path
              d="M60 22L31 32.5V56.5C31 74.2 43.6 89.2 60 95V22Z"
              fill="#FFFFFF"
              fillOpacity="0.06"
            />
            {/* Inset Sage Facet */}
            <path
              d="M60 30L81 37.8V56.2C81 69.5 71.7 80.9 60 85.6C48.3 80.9 39 69.5 39 56.2V37.8L60 30Z"
              fill="url(#v3-inner)"
              fillOpacity="0.2"
              stroke="#DDE5DC"
              strokeOpacity="0.45"
              strokeWidth="1.3"
            />
          </g>

          {/* 3D Verified Terracotta Medallion + Crisp Check */}
          <circle cx="60" cy="57" r="14.5" fill="url(#v3-core)" />
          <circle cx="60" cy="57" r="14.5" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.2" />
          <path
            d="M53.8 57.2L58 61.4L66.8 52.6"
            stroke="#F7F5F0"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Orbit connection nodes */}
          <circle cx="28" cy="40" r="4" fill="#DDE5DC" stroke="#192B3A" strokeWidth="1.5" />
          <circle cx="92" cy="40" r="4" fill="#B9684D" stroke="#F7F5F0" strokeWidth="1.5" />
        </svg>
      );

    case "continuous-growth":
    default:
      return (
        <svg
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <linearGradient id="v4-step1" x1="22" y1="68" x2="44" y2="92" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E6EFE5" />
              <stop offset="1" stopColor="#BACAB9" />
            </linearGradient>
            <linearGradient id="v4-step2" x1="48" y1="54" x2="70" y2="92" gradientUnits="userSpaceOnUse">
              <stop stopColor="#324D64" />
              <stop offset="1" stopColor="#192B3A" />
            </linearGradient>
            <linearGradient id="v4-step3" x1="74" y1="36" x2="96" y2="92" gradientUnits="userSpaceOnUse">
              <stop stopColor="#DF8C6E" />
              <stop offset="1" stopColor="#A6553B" />
            </linearGradient>
            <filter id="v4-shadow" x="18" y="22" width="84" height="78" filterUnits="userSpaceOnUse">
              <feDropShadow dx="0" dy="8" stdDeviation="5" floodColor="#192B3A" floodOpacity="0.18" />
            </filter>
          </defs>

          <ellipse cx="60" cy="103" rx="34" ry="5.5" fill="#192B3A" fillOpacity="0.12" />

          <g filter="url(#v4-shadow)">
            {/* Step 1: Sage Milestone Block */}
            <rect x="24" y="68" width="19" height="24" rx="5" fill="url(#v4-step1)" />
            <rect x="24" y="68" width="19" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.45" />

            {/* Step 2: Deep Ink Milestone Block */}
            <rect x="50" y="53" width="19" height="39" rx="5" fill="url(#v4-step2)" />
            <rect x="50" y="53" width="19" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.18" />

            {/* Step 3: Terracotta Peak Milestone Block */}
            <rect x="76" y="36" width="19" height="56" rx="5" fill="url(#v4-step3)" />
            <rect x="76" y="36" width="19" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.28" />
          </g>

          {/* Ascending Momentum Curve & Peak Spark */}
          <path
            d="M27 56C43 52 57 40 76 26"
            stroke="#192B3A"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M68 25L77.5 24.5L76.5 34"
            stroke="#192B3A"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="85.5" cy="24" r="4" fill="#B9684D" />
          <circle cx="84.5" cy="23" r="1.2" fill="#FFFFFF" fillOpacity="0.8" />
        </svg>
      );
  }
}
