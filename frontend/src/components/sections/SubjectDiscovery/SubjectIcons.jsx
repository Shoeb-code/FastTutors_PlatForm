export function MathsIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="maths-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EEF2FF" />
          <stop offset="1" stopColor="#E0E7FF" />
        </linearGradient>
        <linearGradient id="maths-accent" x1="14" y1="14" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0606CC" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#maths-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#C7D2FE" />
      <path d="M15 17H33M18 17V31M29 17V27.5C29 29.5 30.2 31 32 31" stroke="url(#maths-accent)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="33" cy="17" r="2.2" fill="#F59E0B" />
    </svg>
  );
}

export function PhysicsIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="phys-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0F9FF" />
          <stop offset="1" stopColor="#E0F2FE" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#phys-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#BAE6FD" />
      <ellipse cx="24" cy="24" rx="13" ry="5.5" transform="rotate(35 24 24)" stroke="#0284C7" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="13" ry="5.5" transform="rotate(-35 24 24)" stroke="#0606CC" strokeWidth="2" />
      <circle cx="24" cy="24" r="3.2" fill="#0606CC" />
    </svg>
  );
}

export function ChemistryIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="chem-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ECFDF5" />
          <stop offset="1" stopColor="#D1FAE5" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#chem-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#A7F3D0" />
      <path d="M20 13H28M21.5 13V20L15.5 31.2C14.8 32.5 15.7 34 17.2 34H30.8C32.3 34 33.2 32.5 32.5 31.2L26.5 20V13" stroke="#047857" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.6 28H30.4L31.7 30.6C32.1 31.4 31.5 32.5 30.5 32.5H17.5C16.5 32.5 15.9 31.4 16.3 30.6L17.6 28Z" fill="#10B981" fillOpacity="0.35" />
      <circle cx="23" cy="24" r="1.5" fill="#059669" />
    </svg>
  );
}

export function BiologyIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bio-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F0FDF4" />
          <stop offset="1" stopColor="#DCFCE7" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#bio-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#BBF7D0" />
      <path d="M18 13C18 18.5 30 19.5 30 24C30 28.5 18 29.5 18 35" stroke="#15803D" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M30 13C30 18.5 18 19.5 18 24C18 28.5 30 29.5 30 35" stroke="#0D9488" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M20 17H28M20 31H28" stroke="#16A34A" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function EnglishIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="eng-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFBEB" />
          <stop offset="1" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#eng-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#FDE68A" />
      <path d="M24 16.5C21.5 15 17.5 14.5 14 15.5V32C17.5 31 21.5 31.5 24 33C26.5 31.5 30.5 31 34 32V15.5C30.5 14.5 26.5 15 24 16.5Z" fill="#FFFFFF" stroke="#B45309" strokeWidth="2" strokeLinejoin="round" />
      <path d="M24 16.5V33" stroke="#B45309" strokeWidth="2" />
      <path d="M17.5 20.5H21M17.5 24.5H20.5M27 20.5H30.5M27.5 24.5H30.5" stroke="#D97706" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function ComputerIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="cs-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F5F3FF" />
          <stop offset="1" stopColor="#EDE9FE" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#cs-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#DDD6FE" />
      <rect x="13" y="15" width="22" height="18" rx="4" fill="#FFFFFF" stroke="#5B21B6" strokeWidth="2" />
      <path d="M20 21L17 24L20 27M28 21L31 24L28 27M25 20L23 28" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HistoryIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="hist-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFF7ED" />
          <stop offset="1" stopColor="#FFEDD5" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#hist-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#FED7AA" />
      <path d="M14 19L24 13.5L34 19H14Z" fill="#FFFFFF" stroke="#C2410C" strokeWidth="2" strokeLinejoin="round" />
      <path d="M17.5 19V30M24 19V30M30.5 19V30M14 33H34" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function GeographyIcon({ className = "h-11 w-11" }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="geo-bg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ECFEFF" />
          <stop offset="1" stopColor="#CFFAFE" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#geo-bg)" />
      <rect x="4.5" y="4.5" width="39" height="39" rx="11.5" stroke="#A5F3FC" />
      <circle cx="24" cy="24" r="10" fill="#FFFFFF" stroke="#0E7490" strokeWidth="2" />
      <ellipse cx="24" cy="24" rx="4.5" ry="10" stroke="#0891B2" strokeWidth="1.7" />
      <path d="M14.5 24H33.5" stroke="#0891B2" strokeWidth="1.7" />
    </svg>
  );
}

import { BookOpen } from "lucide-react";

const SUBJECT_CUSTOM_ICONS = {
  maths: MathsIcon,
  physics: PhysicsIcon,
  chemistry: ChemistryIcon,
  biology: BiologyIcon,
  english: EnglishIcon,
  computer: ComputerIcon,
  history: HistoryIcon,
  geography: GeographyIcon,
};

export default function SubjectIcon({ slug, className = "h-11 w-11" }) {
  const Icon = SUBJECT_CUSTOM_ICONS[slug];
  if (Icon) {
    return <Icon className={className} />;
  }
  return (
    <div className={`flex items-center justify-center rounded-xl bg-slate-100 text-slate-700 ${className}`}>
      <BookOpen size={20} aria-hidden="true" />
    </div>
  );
}
