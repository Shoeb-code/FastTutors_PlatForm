import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const footerLinks = {
  menu: [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Find Tutors", path: "/find-tutors" },
    { name: "Recent Tuitions", path: "/recent-tuitions" },
    { name: "Become Tutor", path: "/become-tutor" },
  ],
  useful: [
    { name: "Login", path: "/login" },
    { name: "Register", path: "/tutor-register" },
    { name: "Hire Tutor", path: "/post-tuition" },
    { name: "Parent Login", path: "/parent-login" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ],
  cities: [
    { name: "Delhi", path: "/find-tutors?city=Delhi" },
    { name: "Mumbai", path: "/find-tutors?city=Mumbai" },
    { name: "Bengaluru", path: "/find-tutors?city=Bengaluru" },
    { name: "Hyderabad", path: "/find-tutors?city=Hyderabad" },
    { name: "Pune", path: "/find-tutors?city=Pune" },
  ],
  tuition: [
    { name: "Math Tutors", path: "/find-tutors?subject=Math" },
    { name: "Coding Tutors", path: "/find-tutors?subject=Coding" },
    { name: "Music Tutors", path: "/find-tutors?subject=Music" },
    { name: "English Tutors", path: "/find-tutors?subject=English" },
    { name: "Science Tutors", path: "/find-tutors?subject=Science" },
  ],
};

const bottomLinks = [
  { name: "Terms of Service", path: "/terms" },
  { name: "Refund Policy", path: "/refund-policy" },
  { name: "Privacy Policy", path: "/privacy-policy" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 px-4 pt-14 sm:pt-16 lg:pt-24 text-white md:px-6">
      
      {/* Premium Ambient Light Cones */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px]">
        
        {/* TOP BRAND HIGHLIGHT CARD */}
        <div className="overflow-hidden rounded-[32px] border border-white/[0.06] bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-6 sm:p-8 lg:p-12 shadow-2xl shadow-black/50">
          <div className="grid gap-8 lg:gap-12 md:grid-cols-2">
            
            {/* BRAND DETAILS */}
            <div>
              <Link to="/" className="flex items-center gap-3.5 group">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg shadow-blue-600/20 transition-transform duration-300 group-hover:scale-105">
                  <span className="text-xl font-black text-white">F</span>
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
                    FastTutors
                  </h2>
                  <p className="text-xs text-slate-400 font-medium">
                    Education with innovation
                  </p>
                </div>
              </Link>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                Connect seamlessly with trusted subject educators for academic excellence, coding, languages, and professional training parameters.
              </p>

              {/* SOCIAL HANDLES */}
              <div className="mt-6 flex items-center gap-3">
                {[
                  { icon: FaInstagram, href: "https://instagram.com" },
                  { icon: FaTwitter, href: "https://twitter.com" },
                  { icon: FaLinkedinIn, href: "https://linkedin.com" }
                ].map((social, idx) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={idx}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-blue-600"
                    >
                      <Icon size={16} className="text-slate-400 transition-colors duration-300 group-hover:text-white" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* DIRECT CONNECTINF INFRASTRUCTURE */}
            <div className="flex flex-col justify-center">
              <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                Feel free to contact us
              </h3>
              
              <div className="mt-6 space-y-4">
                <a href="tel:+919266201211" className="flex items-start gap-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white sm:text-base transition-colors group-hover:text-blue-400">
                      +91 9266201211
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">Mon to Sun • 9AM - 6PM</p>
                  </div>
                </a>

                <a href="mailto:support@fasttutors.com" className="flex items-start gap-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-blue-400 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white sm:text-base transition-colors group-hover:text-blue-400">
                      support@fasttutors.com
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">Send us your query anytime</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 group">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04] text-blue-400">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white sm:text-base">
                      Available Across India
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">Delhi, Mumbai, Bengaluru & more</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* METADATA DIRECTORY LINKS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 border-b border-white/[0.06] py-12 lg:py-16">
          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                {key === "tuition" ? "Popular Subjects"
                  : key === "cities" ? "Tutors By City"
                  : key === "useful" ? "Useful Links"
                  : "Menu"}
              </h3>
              <div className="mt-5 space-y-3.5">
                {links.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="group flex items-center text-xs font-medium text-slate-400 transition-colors hover:text-white sm:text-sm"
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
          <p className="text-xs text-slate-600">
            &copy; 2026 FastTutors. All rights reserved. Powered by premium match infrastructure.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            {bottomLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-xs text-slate-600 transition-colors hover:text-slate-400"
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