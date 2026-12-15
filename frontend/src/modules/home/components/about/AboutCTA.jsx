import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function Discovery3DMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-13 w-13 shrink-0"
    >
      {/* Pedestal surface */}
      <rect x="6" y="6" width="52" height="52" rx="14" fill="#FFFFFF" stroke="#E6E2DA" />
      {/* 3D Open Book (Isometric Flat-Shaded Planes) */}
      <path d="M14 23L31 20V42L14 45V23Z" fill="#192B3A" />
      <path d="M47 23L31 20V42L47 45V23Z" fill="#2A4358" />
      <path d="M16.5 22L31 19.5V39.5L16.5 42V22Z" fill="#F7F5F0" />
      <path d="M44.5 22L31 19.5V39.5L44.5 42V22Z" fill="#EAE4D8" />
      {/* Book Spine & Terracotta Bookmark */}
      <path d="M31 19.5V41" stroke="#D3CCC0" strokeWidth="1.2" />
      <path d="M36 20.4H40.5V34L38.25 32L36 34V20.4Z" fill="#B9684D" />
      {/* Magnifying Lens Accent */}
      <circle cx="43" cy="39" r="8.5" fill="#DDE5DC" stroke="#192B3A" strokeWidth="2.4" />
      <circle cx="41" cy="37" r="2.2" fill="#FFFFFF" />
      <path d="M49 45L53.5 49.5" stroke="#B9684D" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function Mentorship3DMark() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="h-13 w-13 shrink-0"
    >
      {/* Pedestal surface */}
      <rect x="6" y="6" width="52" height="52" rx="14" fill="#F7F5F0" stroke="#E6E2DA" />
      {/* 3D Mortarboard Cap (Flat-Shaded Architectural Planes) */}
      <path d="M32 16L50 24L32 32L14 24L32 16Z" fill="#192B3A" />
      <path d="M32 16L50 24L32 24V16Z" fill="#284054" />
      {/* Cap Crown Base */}
      <path d="M22 27.6V37C22 39.8 26.5 42 32 42C37.5 42 42 39.8 42 37V27.6L32 32L22 27.6Z" fill="#243B4E" />
      <path d="M32 32V42C37.5 42 42 39.8 42 37V27.6L32 32Z" fill="#192B3A" />
      {/* Sage Highlight Ribbon & Terracotta Tassel */}
      <circle cx="32" cy="24" r="2.3" fill="#DDE5DC" />
      <path d="M47 25.5V37" stroke="#B9684D" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="47" cy="39" r="3.2" fill="#B9684D" />
      {/* Secondary Knowledge Block */}
      <rect x="17" y="45" width="30" height="4.5" rx="2.25" fill="#DDE5DC" />
    </svg>
  );
}

export default function AboutCTA({ content }) {
  const eyebrow = content?.eyebrow || "Your Journey Starts Here";
  const title = content?.title || "Your next learning journey starts here.";
  const description =
    content?.description ||
    "Find the right tutor for your goals or turn your knowledge into meaningful learning experiences. Take your next step with FastTutors.";

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="bg-white py-16 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Editorial Header (Primary Visual Focus) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 bg-[#B9684D]"
              />
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                {eyebrow}
              </p>
            </div>

            <h2
              id="about-cta-heading"
              className="mt-5 max-w-[600px] text-[32px] leading-[1.13] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-[42px] lg:text-[46px]"
            >
              {title}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="max-w-[460px] text-base leading-[1.68] text-[#65717C]">
              {description}
            </p>
          </div>
        </div>

        {/* Two Elegant Horizontal Action Pathways */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {/* Pathway 1: Find Your Tutor */}
          <div className="group flex flex-col justify-between gap-6 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-6 transition-colors duration-200 hover:border-[#192B3A]/35 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <Discovery3DMark />
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#B9684D] uppercase">
                  For Learners &amp; Parents
                </p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#192B3A]">
                  Find Your Tutor
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#65717C]">
                  Connect with experienced educators who understand your
                  learning goals.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#E6E2DA] pt-5 sm:pl-[72px]">
              <Link
                to="/find-tutors"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-5 text-sm font-semibold text-[#F7F5F0] transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:w-auto"
              >
                <span>Explore Tutors</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          </div>

          {/* Pathway 2: Become a Tutor */}
          <div className="group flex flex-col justify-between gap-6 rounded-2xl border border-[#E6E2DA] bg-white p-6 transition-colors duration-200 hover:border-[#B9684D]/55 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <Mentorship3DMark />
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#65717C] uppercase">
                  For Educators
                </p>
                <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[#192B3A]">
                  Become a Tutor
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#65717C]">
                  Share your expertise, inspire learners, and build your
                  teaching journey.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[#E6E2DA] pt-5 sm:pl-[72px]">
              <Link
                to="/become-tutor"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#192B3A]/25 bg-[#F7F5F0] px-5 text-sm font-semibold text-[#192B3A] transition-colors duration-200 hover:border-[#192B3A] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-auto"
              >
                <span>Start Teaching</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
