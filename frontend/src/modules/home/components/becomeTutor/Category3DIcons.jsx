function School3D({ className = "h-14 w-14" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="52" height="50" rx="16" fill="#EEF2FF" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#C7D2FE" />
      <rect x="16" y="20" width="24" height="28" rx="4" fill="#FFFFFF" stroke="#0606CC" strokeWidth="2.2" />
      <path d="M22 28H34M22 34H31" stroke="#4F46E5" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="24" y="16" width="24" height="28" rx="4" fill="#E0E7FF" stroke="#0606CC" strokeWidth="2" />
      <circle cx="43" cy="23" r="3" fill="#F59E0B" />
    </svg>
  );
}

function College3D({ className = "h-14 w-14" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="52" height="50" rx="16" fill="#F0F9FF" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#BAE6FD" />
      <rect x="16" y="20" width="32" height="21" rx="4" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.2" />
      <path d="M12 44H52" stroke="#0369A1" strokeWidth="3" strokeLinecap="round" />
      <path d="M23 28H41M23 33H35" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function Exams3D({ className = "h-14 w-14" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="52" height="50" rx="16" fill="#FFFBEB" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#FDE68A" />
      <circle cx="32" cy="33" r="14" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
      <circle cx="32" cy="33" r="8" stroke="#F59E0B" strokeWidth="2.2" />
      <circle cx="32" cy="33" r="3" fill="#B45309" />
      <path d="M41 24L49 16" stroke="#0606CC" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function Language3D({ className = "h-14 w-14" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="52" height="50" rx="16" fill="#ECFDF5" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#A7F3D0" />
      <rect x="15" y="19" width="24" height="18" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
      <rect x="25" y="29" width="24" height="18" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="2.2" />
      <path d="M22 30L25 24L28 30M23 28.5H27" stroke="#047857" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Coding3D({ className = "h-14 w-14" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="52" height="50" rx="16" fill="#F5F3FF" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#DDD6FE" />
      <rect x="15" y="19" width="34" height="26" rx="6" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.2" />
      <path d="M25 28L20 32L25 36M39 28L44 32L39 36M34 26L30 38" stroke="#5B21B6" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Creative3D({ className = "h-14 w-14" }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="8" width="52" height="50" rx="16" fill="#FFF1F2" />
      <rect x="6.5" y="8.5" width="51" height="49" rx="15.5" stroke="#FECDD3" />
      <circle cx="24" cy="40" r="5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2.3" />
      <circle cx="40" cy="37" r="5" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2.3" />
      <path d="M29 40V23L45 20V37" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CATEGORY_3D_MAP = {
  school: School3D,
  college: College3D,
  exams: Exams3D,
  languages: Language3D,
  coding: Coding3D,
  creative: Creative3D,
};

export default function Category3DIcon({ categoryKey, className = "h-14 w-14" }) {
  const Icon = CATEGORY_3D_MAP[categoryKey] || School3D;
  return <Icon className={className} />;
}
