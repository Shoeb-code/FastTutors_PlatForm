import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube, FaFacebookF } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../../../src/assets/logo.svg";
import { useCmsBootstrap } from "../../hooks/useCmsBootstrap.js";

const DEFAULT_GROUPS = [
  {
    key: "menu",
    heading: "Menu",
    links: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "Find Tutors", path: "/find-tutors" },
      { name: "Recent Tuitions", path: "/recent-tuitions" },
      { name: "Become Tutor", path: "/become-tutor" },
    ],
  },
  {
    key: "useful",
    heading: "Useful Links",
    links: [
      { name: "Login", path: "/login" },
      { name: "Register", path: "/tutor-register" },
      { name: "Hire Tutor", path: "/post-tuition" },
      { name: "Parent Login", path: "/parent-login" },
      { name: "Privacy Policy", path: "/privacy-policy" },
    ],
  },
  {
    key: "cities",
    heading: "Tutors By City",
    links: [
      { name: "Delhi", path: "/tutors/city/delhi" },
      { name: "Mumbai", path: "/tutors/city/mumbai" },
      { name: "Bengaluru", path: "/tutors/city/bengaluru" },
      { name: "Hyderabad", path: "/tutors/city/hyderabad" },
      { name: "Pune", path: "/tutors/city/pune" },
    ],
  },
  {
    key: "tuition",
    heading: "Popular Subjects",
    links: [
      { name: "Math Tutors", path: "/find-tutors?subject=Math" },
      { name: "Coding Tutors", path: "/find-tutors?subject=Coding" },
      { name: "Music Tutors", path: "/find-tutors?subject=Music" },
      { name: "English Tutors", path: "/find-tutors?subject=English" },
      { name: "Science Tutors", path: "/find-tutors?subject=Science" },
    ],
  },
];

const DEFAULT_BOTTOM_LINKS = [
  { name: "Terms of Service", path: "/terms" },
  { name: "Refund Policy", path: "/refund-policy" },
  { name: "Privacy Policy", path: "/privacy-policy" },
];

const DEFAULT_SOCIALS = [
  { platform: "instagram", href: "https://instagram.com", enabled: true },
  { platform: "twitter", href: "https://twitter.com", enabled: true },
  { platform: "linkedin", href: "https://linkedin.com", enabled: true },
];

const SOCIAL_ICON_MAP = {
  instagram: FaInstagram,
  twitter: FaTwitter,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube,
  facebook: FaFacebookF,
};

export default function Footer() {
  const cmsBootstrap = useCmsBootstrap();
  const cmsFooter = cmsBootstrap?.footer;

  const logoSrc = cmsFooter?.logoUrl || logo;
  const brandDescription =
    cmsFooter?.brandDescription ||
    "Connect seamlessly with trusted subject educators for academic excellence, coding, languages, and professional training parameters.";
  const contactHeading = cmsFooter?.contactHeading || "Feel free to contact us";
  const contactPhone = cmsFooter?.contactPhone || "+91 9266201211";
  const contactPhoneHours = cmsFooter?.contactPhoneHours || "Mon to Sun • 9AM - 6PM";
  const contactEmail = cmsFooter?.contactEmail || "support@fasttutors.com";
  const contactEmailNote = cmsFooter?.contactEmailNote || "Send us your query anytime";
  const locationTitle = cmsFooter?.locationTitle || "Available Across India";
  const locationSubtitle =
    cmsFooter?.locationSubtitle || "Delhi, Mumbai, Bengaluru & more";
  const socialLinks = (cmsFooter?.socialLinks || DEFAULT_SOCIALS).filter(
    (s) => s && s.enabled !== false
  );
  const groups = cmsFooter?.groups?.length ? cmsFooter.groups : DEFAULT_GROUPS;
  const bottomLinks = (cmsFooter?.bottomLinks || DEFAULT_BOTTOM_LINKS).filter(
    (b) => b && b.enabled !== false
  );
  const copyrightText =
    cmsFooter?.copyrightText ||
    "© 2026 FastTutors. All rights reserved. Powered by premium match infrastructure.";

  return (
    <footer className="relative overflow-hidden bg-slate-950 px-4 pt-14 sm:pt-16 lg:pt-24 text-white md:px-6">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* TOP BRAND HIGHLIGHT CARD */}
        <div className="overflow-hidden rounded-[32px] border border-white/[0.06] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 lg:p-12 shadow-2xl shadow-black/50">
          <div className="grid gap-8 lg:gap-12 md:grid-cols-2">
            {/* BRAND DETAILS */}
            <div>
              <Link to="/" className="flex items-center">
                <img
                  src={logoSrc}
                  alt="FastTutors"
                  width={93}
                  height={64}
                  loading="lazy"
                  decoding="async"
                  className="h-16 w-auto object-contain"
                />
              </Link>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                {brandDescription}
              </p>

              {/* SOCIAL HANDLES */}
              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map((social, idx) => {
                  const Icon = SOCIAL_ICON_MAP[social.platform] || FaLinkedinIn;
                  return (
                    <a
                      key={social.platform || idx}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.platform}
                      className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-blue-600"
                    >
                      <Icon
                        size={16}
                        className="text-slate-400 transition-colors duration-300 group-hover:text-white"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* DIRECT CONTACT */}
            <div className="flex flex-col justify-center">
              <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                {contactHeading}
              </h3>

              <div className="mt-6 space-y-4">
                <a
                  href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                  className="flex items-start gap-4 group"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white sm:text-base transition-colors group-hover:text-blue-400">
                      {contactPhone}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{contactPhoneHours}</p>
                  </div>
                </a>

                <a href={`mailto:${contactEmail}`} className="flex items-start gap-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white sm:text-base transition-colors group-hover:text-blue-400">
                      {contactEmail}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{contactEmailNote}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-blue-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white sm:text-base">
                      {locationTitle}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{locationSubtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* METADATA DIRECTORY LINKS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 border-b border-white/[0.06] py-12 lg:py-16">
          {groups.map((group) => (
            <div key={group.key}>
              <h3 className="font-eyebrow text-slate-300">{group.heading}</h3>
              <div className="mt-5 space-y-3.5">
                {(group.links || [])
                  .filter((item) => item && item.enabled !== false)
                  .map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="group flex items-center text-sm font-normal text-slate-400 transition-colors hover:text-white"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-1 flex items-center gap-1.5">
                        <ArrowUpRight size={12} className="text-blue-500 opacity-80" />
                        {item.name}
                      </span>
                    </Link>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* COMPLIANCE FOOTER FOOTNOTE */}
        <div className="flex flex-col items-center justify-between gap-4 py-6 text-center md:flex-row md:text-left">
          <p className="text-xs font-normal text-slate-500">{copyrightText}</p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            {bottomLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-xs font-normal text-slate-500 transition-colors hover:text-slate-300"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
