export function Discover3DIcon({ className = "h-28 w-28" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="d3d-card" x1="16" y1="22" x2="86" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EEF2FF" />
        </linearGradient>
        <linearGradient id="d3d-glass" x1="48" y1="28" x2="88" y2="68" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E0E7FF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#DBEAFE" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="d3d-ring" x1="44" y1="24" x2="94" y2="74" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="58" cy="105" rx="36" ry="6" fill="#1E1B4B" fillOpacity="0.08" />

      {/* Background layered tutor profile / book card */}
      <rect x="20" y="28" width="58" height="68" rx="14" fill="#C7D2FE" transform="rotate(-5 20 28)" />
      <rect x="18" y="24" width="60" height="70" rx="14" fill="url(#d3d-card)" stroke="#C7D2FE" strokeWidth="1.5" />

      {/* Card header avatar & lines */}
      <rect x="27" y="34" width="16" height="16" rx="5" fill="#4F46E5" />
      <circle cx="35" cy="40" r="3" fill="#FFFFFF" />
      <path d="M30 47C30 44.8 32.2 43.5 35 43.5C37.8 43.5 40 44.8 40 47" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="48" y="36" width="21" height="4.5" rx="2.25" fill="#312E81" fillOpacity="0.75" />
      <rect x="48" y="43.5" width="14" height="3.5" rx="1.75" fill="#818CF8" fillOpacity="0.6" />

      {/* Book / subject bars */}
      <rect x="27" y="59" width="42" height="5" rx="2.5" fill="#E0E7FF" />
      <rect x="27" y="69" width="34" height="5" rx="2.5" fill="#E0E7FF" />
      <rect x="27" y="79" width="26" height="5" rx="2.5" fill="#C7D2FE" />

      {/* Floating 3D Magnifying Glass */}
      <path d="M84 66L101 83" stroke="#1E1B4B" strokeWidth="10" strokeLinecap="round" />
      <path d="M84 66L101 83" stroke="#6366F1" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="69" cy="50" r="21" fill="url(#d3d-glass)" stroke="url(#d3d-ring)" strokeWidth="5" />
      {/* Specular lens highlight */}
      <path d="M57 42C60 37 66 35 72 36" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

      {/* Small floating amber star badge */}
      <circle cx="96" cy="28" r="7" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="1.5" />
      <circle cx="96" cy="28" r="3" fill="#F59E0B" />
    </svg>
  );
}

export function Connect3DIcon({ className = "h-28 w-28" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="c3d-bubble1" x1="16" y1="22" x2="72" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#312E81" />
        </linearGradient>
        <linearGradient id="c3d-bubble2" x1="46" y1="48" x2="102" y2="94" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F5F3FF" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="105" rx="38" ry="6" fill="#1E1B4B" fillOpacity="0.08" />

      {/* Primary dimensional bubble */}
      <rect x="16" y="24" width="60" height="44" rx="14" fill="url(#c3d-bubble1)" />
      <path d="M28 68L22 77L38 68H28Z" fill="#312E81" />
      <circle cx="34" cy="43" r="6" fill="#FFFFFF" />
      <rect x="45" y="38" width="21" height="4.5" rx="2.25" fill="#E0E7FF" />
      <rect x="45" y="46" width="15" height="3.5" rx="1.75" fill="#A5B4FC" />

      {/* Layered secondary profile & chat card */}
      <rect x="46" y="50" width="58" height="44" rx="14" fill="url(#c3d-bubble2)" stroke="#DDD6FE" strokeWidth="2" />
      <path d="M88 94L96 102L78 94H88Z" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="1.5" />
      <circle cx="64" cy="69" r="6.5" fill="#7C3AED" />
      <path d="M56 83C56 79.5 59.5 77 64 77C68.5 77 72 79.5 72 83" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="76" y="65" width="20" height="4.5" rx="2.25" fill="#4C1D95" fillOpacity="0.7" />
      <rect x="76" y="73" width="14" height="3.5" rx="1.75" fill="#A78BFA" />

      {/* Floating connection spark */}
      <circle cx="92" cy="30" r="8" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
      <path d="M88.5 30L91.5 33L96.5 27.5" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Learn3DIcon({ className = "h-28 w-28" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="l3d-screen" x1="24" y1="22" x2="96" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EFF6FF" />
          <stop offset="1" stopColor="#DBEAFE" />
        </linearGradient>
        <linearGradient id="l3d-book" x1="20" y1="54" x2="98" y2="96" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#EEF2FF" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="105" rx="40" ry="6" fill="#1E1B4B" fillOpacity="0.08" />

      {/* 3D Laptop Display */}
      <rect x="26" y="20" width="68" height="48" rx="10" fill="#1E1B4B" />
      <rect x="31" y="25" width="58" height="38" rx="6" fill="url(#l3d-screen)" />
      {/* Mini UI lesson elements */}
      <rect x="37" y="31" width="24" height="5" rx="2.5" fill="#2563EB" />
      <rect x="37" y="40" width="46" height="4" rx="2" fill="#93C5FD" />
      <rect x="37" y="47" width="34" height="4" rx="2" fill="#BFDBFE" />
      <rect x="70" y="31" width="13" height="13" rx="4" fill="#4F46E5" />
      <path d="M75 35L79.5 37.5L75 40V35Z" fill="#FFFFFF" />

      {/* Dimensional Open Book in Foreground */}
      <path d="M18 62C18 59.8 19.8 58 22 58H55C57.8 58 60 60.2 60 63V96C56 93.5 51 92.5 46 92.5H22C19.8 92.5 18 90.7 18 88.5V62Z" fill="url(#l3d-book)" stroke="#4F46E5" strokeWidth="2.2" />
      <path d="M102 62C102 59.8 100.2 58 98 58H65C62.2 58 60 60.2 60 63V96C64 93.5 69 92.5 74 92.5H98C100.2 92.5 102 90.7 102 88.5V62Z" fill="#E0E7FF" stroke="#312E81" strokeWidth="2.2" />
      <path d="M27 69H49M27 77H45M71 69H92M71 77H88" stroke="#6366F1" strokeWidth="2.2" strokeLinecap="round" />

      {/* Warm bookmark ribbon */}
      <path d="M76 58V70L80 67.5L84 70V58H76Z" fill="#F59E0B" />
    </svg>
  );
}

export function Grow3DIcon({ className = "h-28 w-28" }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="g3d-cup" x1="36" y1="30" x2="84" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FCD34D" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="g3d-cap" x1="22" y1="16" x2="96" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="105" rx="36" ry="6" fill="#1E1B4B" fillOpacity="0.08" />

      {/* Trophy Handles */}
      <path d="M38 42H27C27 53 31 61 39 63" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
      <path d="M82 42H93C93 53 89 61 81 63" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />

      {/* Trophy Cup */}
      <path d="M37 36H83V56C83 68.7 72.7 79 60 79C47.3 79 37 68.7 37 56V36Z" fill="url(#g3d-cup)" />
      {/* Cup highlight */}
      <path d="M45 43V56C45 62 48 67 53 70" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />

      {/* Stem & Pedestal */}
      <rect x="55" y="79" width="10" height="13" fill="#B45309" />
      <rect x="41" y="90" width="38" height="9" rx="4.5" fill="#1E1B4B" />

      {/* Floating 3D Graduation Cap above/accent */}
      <path d="M30 24L60 12L90 24L60 36L30 24Z" fill="url(#g3d-cap)" />
      <path d="M43 30V38C43 41.2 50.6 43.5 60 43.5C69.4 43.5 77 41.2 77 38V30L60 36.8L43 30Z" fill="#6366F1" />
      <path d="M86 25.5V37" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="86" cy="39" r="3" fill="#F59E0B" />
    </svg>
  );
}

const PROCESS_3D_ICONS = {
  discover: Discover3DIcon,
  connect: Connect3DIcon,
  learn: Learn3DIcon,
  grow: Grow3DIcon,
};

export default function ProcessIcon({ stepKey, className = "h-28 w-28" }) {
  const Icon = PROCESS_3D_ICONS[stepKey] || Discover3DIcon;
  return <Icon className={className} />;
}
