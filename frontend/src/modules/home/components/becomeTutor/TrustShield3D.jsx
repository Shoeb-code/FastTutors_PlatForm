export default function TrustShield3D({ className = "h-20 w-20" }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="trust-bg" x1="8" y1="8" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EEF2FF" />
          <stop offset="1" stopColor="#E0E7FF" />
        </linearGradient>
        <linearGradient id="trust-shield" x1="20" y1="16" x2="60" y2="66" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4F46E5" />
          <stop offset="1" stopColor="#0606CC" />
        </linearGradient>
      </defs>
      <rect x="6" y="6" width="68" height="68" rx="20" fill="url(#trust-bg)" />
      <rect x="6.5" y="6.5" width="67" height="67" rx="19.5" stroke="#C7D2FE" />
      <path
        d="M40 16L58 23.5V38.5C58 50.5 50.2 60.4 40 64C29.8 60.4 22 50.5 22 38.5V23.5L40 16Z"
        fill="url(#trust-shield)"
      />
      <path
        d="M32.5 40.5L37.5 45.5L48 34.5"
        stroke="#FFFFFF"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="59" cy="21" r="4" fill="#F59E0B" />
    </svg>
  );
}
