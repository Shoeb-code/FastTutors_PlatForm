function Account3D({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ob1-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EEF2FF" />
          <stop offset="1" stopColor="#DBEAFE" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#ob1-bg)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#C7D2FE" />
      <circle cx="30" cy="25" r="7.5" fill="#0606CC" />
      <path d="M18 44C18 37.5 23.2 33.5 30 33.5C36.8 33.5 42 37.5 42 44" fill="#FFFFFF" stroke="#0606CC" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="45.5" cy="21.5" r="6.5" fill="#10B981" />
      <path d="M45.5 18.5V24.5M42.5 21.5H48.5" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Profile3D({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ob2-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F3FF" />
          <stop offset="1" stopColor="#EDE9FE" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#ob2-bg)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#DDD6FE" />
      <rect x="16" y="16" width="32" height="34" rx="8" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="2.2" />
      <circle cx="25" cy="25" r="3.5" fill="#7C3AED" />
      <path d="M32 23.5H42M32 27.5H39M22 34.5H42M22 39.5H37" stroke="#6D28D9" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function Discovered3D({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ob3-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFBEB" />
          <stop offset="1" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#ob3-bg)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#FDE68A" />
      <circle cx="29" cy="29" r="11" fill="#FFFFFF" stroke="#D97706" strokeWidth="3" />
      <circle cx="29" cy="29" r="5" fill="#F59E0B" fillOpacity="0.35" />
      <path d="M37.5 37.5L46 46" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="46" cy="18" r="3" fill="#0606CC" />
    </svg>
  );
}

function Teach3D({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ob4-bg" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ECFDF5" />
          <stop offset="1" stopColor="#D1FAE5" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#ob4-bg)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#A7F3D0" />
      <path d="M32 19L16 26L32 33L48 26L32 19Z" fill="#047857" />
      <path d="M21 29V39C21 41.5 26 44 32 44C38 44 43 41.5 43 39V29" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M46 27.5V37" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="46" cy="39" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

const ONBOARDING_ICONS = {
  account: Account3D,
  profile: Profile3D,
  discover: Discovered3D,
  connect: Teach3D,
};

export default function OnboardingIcon({ stepKey, className = "h-16 w-16" }) {
  const Icon = ONBOARDING_ICONS[stepKey] || Account3D;
  return <Icon className={className} />;
}
