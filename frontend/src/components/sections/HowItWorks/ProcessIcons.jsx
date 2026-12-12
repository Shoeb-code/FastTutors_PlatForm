export function Discover3DIcon({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="p1-base" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EEF2FF" />
          <stop offset="1" stopColor="#DBEAFE" />
        </linearGradient>
        <linearGradient id="p1-lens" x1="18" y1="16" x2="38" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#0606CC" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#p1-base)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#C7D2FE" />
      <circle cx="48" cy="18" r="3" fill="#F59E0B" fillOpacity="0.8" />
      <circle cx="29" cy="29" r="11" fill="#FFFFFF" stroke="url(#p1-lens)" strokeWidth="3.2" />
      <circle cx="29" cy="29" r="6" fill="#E0E7FF" />
      <path d="M37.5 37.5L46 46" stroke="#0606CC" strokeWidth="3.8" strokeLinecap="round" />
    </svg>
  );
}

export function Connect3DIcon({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="p2-base" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0F9FF" />
          <stop offset="1" stopColor="#E0E7FF" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#p2-base)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#BAE6FD" />
      <circle cx="24" cy="26" r="5.5" fill="#0606CC" />
      <circle cx="40" cy="26" r="5.5" fill="#0284C7" />
      <path d="M15 43C15 38 19 34.5 24 34.5C29 34.5 33 38 33 43" fill="#FFFFFF" stroke="#0606CC" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M31 43C31 38 35 34.5 40 34.5C45 34.5 49 38 49 43" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="18" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

export function Learn3DIcon({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="p3-base" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFBEB" />
          <stop offset="1" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#p3-base)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#FDE68A" />
      <path d="M32 18L16 25L32 32L48 25L32 18Z" fill="#0606CC" />
      <path d="M21 28.5V39C21 41.5 26 44 32 44C38 44 43 41.5 43 39V28.5" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M46 26.5V37" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="46" cy="39" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

export function Grow3DIcon({ className = "h-16 w-16" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="p4-base" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ECFDF5" />
          <stop offset="1" stopColor="#D1FAE5" />
        </linearGradient>
      </defs>
      <rect x="6" y="8" width="52" height="50" rx="16" fill="url(#p4-base)" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#A7F3D0" />
      <rect x="17" y="34" width="7" height="11" rx="2.5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
      <rect x="28.5" y="27" width="7" height="18" rx="2.5" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
      <rect x="40" y="19" width="7" height="26" rx="2.5" fill="#10B981" />
      <path d="M18 27L28 20L36 23L46 14" stroke="#047857" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="46" cy="14" r="2.5" fill="#F59E0B" />
    </svg>
  );
}

const PROCESS_3D_ICONS = {
  discover: Discover3DIcon,
  connect: Connect3DIcon,
  learn: Learn3DIcon,
  grow: Grow3DIcon,
};

export default function ProcessIcon({ stepKey, className = "h-16 w-16" }) {
  const Icon = PROCESS_3D_ICONS[stepKey] || Discover3DIcon;
  return <Icon className={className} />;
}
