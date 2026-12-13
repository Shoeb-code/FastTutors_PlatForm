export default function TrustShield3D({ className = "h-12 w-12 lg:h-16 lg:w-16" }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      {/* Soft extruded base for 3D depth */}
      <rect x="6" y="10" width="60" height="58" rx="18" fill="#E6E2DA" />
      <rect
        x="6"
        y="6"
        width="60"
        height="58"
        rx="18"
        fill="#F7F5F0"
        stroke="#E6E2DA"
        strokeWidth="1.5"
      />
      {/* Shield depth shadow */}
      <path
        d="M36 17L51 23V35.5C51 45.2 44.5 52.8 36 56C27.5 52.8 21 45.2 21 35.5V23L36 17Z"
        fill="#192B3A"
        opacity="0.14"
        transform="translate(0 2.5)"
      />
      {/* Deep navy shield body */}
      <path
        d="M36 16L51 22V34.5C51 44.2 44.5 51.8 36 55C27.5 51.8 21 44.2 21 34.5V22L36 16Z"
        fill="#192B3A"
      />
      {/* Left half dimensional highlight */}
      <path
        d="M36 16L21 22V34.5C21 44.2 27.5 51.8 36 55V16Z"
        fill="#264056"
      />
      {/* Terracotta badge disc */}
      <circle cx="36" cy="35" r="9.5" fill="#B9684D" stroke="#F7F5F0" strokeWidth="2" />
      {/* Checkmark */}
      <path
        d="M31.8 35.3L34.7 38.2L40.5 32.2"
        stroke="#FFFFFF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrustExpertise3D({ className = "h-12 w-12 lg:h-16 lg:w-16" }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="60" height="58" rx="18" fill="#E6E2DA" />
      <rect
        x="6"
        y="6"
        width="60"
        height="58"
        rx="18"
        fill="#F7F5F0"
        stroke="#E6E2DA"
        strokeWidth="1.5"
      />
      {/* Stacked open book */}
      <path
        d="M17 31C17 29.3 18.3 28 20 28H34C35.1 28 36 28.9 36 30V51C33.8 49.4 31 49 28 49H20C18.3 49 17 47.7 17 46V31Z"
        fill="#FFFFFF"
        stroke="#192B3A"
        strokeWidth="2.2"
      />
      <path
        d="M55 31C55 29.3 53.7 28 52 28H38C36.9 28 36 28.9 36 30V51C38.2 49.4 41 49 44 49H52C53.7 49 55 47.7 55 46V31Z"
        fill="#DDE5DC"
        stroke="#192B3A"
        strokeWidth="2.2"
      />
      {/* Floating 3D Graduation Cap top */}
      <path d="M18 22L36 14L54 22L36 30L18 22Z" fill="#192B3A" />
      <path d="M22 35H31M22 40.5H30" stroke="#B9684D" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M41 35H50M41 40.5H49" stroke="#192B3A" strokeWidth="2.2" strokeLinecap="round" />
      {/* Tassel */}
      <path d="M51 23.5V31.5" stroke="#B9684D" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="51" cy="33" r="2.6" fill="#B9684D" />
    </svg>
  );
}

export function TrustConnection3D({ className = "h-12 w-12 lg:h-16 lg:w-16" }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="60" height="58" rx="18" fill="#E6E2DA" />
      <rect
        x="6"
        y="6"
        width="60"
        height="58"
        rx="18"
        fill="#F7F5F0"
        stroke="#E6E2DA"
        strokeWidth="1.5"
      />
      {/* Connecting arc */}
      <path
        d="M25 27C30.5 21 41.5 21 47 27"
        stroke="#B9684D"
        strokeWidth="2.4"
        strokeDasharray="3.5 3.5"
        strokeLinecap="round"
      />
      {/* Left Mentor Profile Card */}
      <rect x="15" y="25" width="22" height="27" rx="6" fill="#192B3A" />
      <circle cx="26" cy="34.5" r="4.2" fill="#FFFFFF" />
      <path
        d="M19.5 46.5C19.5 43.2 22.4 41 26 41C29.6 41 32.5 43.2 32.5 46.5"
        stroke="#DDE5DC"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Right Learner Profile Card */}
      <rect
        x="35"
        y="29"
        width="22"
        height="25"
        rx="6"
        fill="#FFFFFF"
        stroke="#192B3A"
        strokeWidth="2"
      />
      <circle cx="46" cy="38" r="4" fill="#B9684D" />
      <path
        d="M40 49C40 46 42.6 44 46 44C49.4 44 52 46 52 49"
        stroke="#192B3A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Warm sage accent node */}
      <circle cx="36" cy="22" r="3.5" fill="#DDE5DC" stroke="#192B3A" strokeWidth="1.8" />
    </svg>
  );
}
