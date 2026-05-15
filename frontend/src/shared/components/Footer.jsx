import {
    Phone,
    Mail,
    MapPin,
    ArrowUpRight,
  } from "lucide-react";
  
  import {
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
  } from "react-icons/fa";

  const footerLinks = {
    menu: [
      "Home",
      "About Us",
      "Find Tutors",
      "Become Tutor",
      "Contact",
    ],
  
    useful: [
      "Login",
      "Register",
      "Hire Tutor",
      "Student Reviews",
      "Privacy Policy",
    ],
  
    cities: [
      "Delhi",
      "Mumbai",
      "Bengaluru",
      "Hyderabad",
      "Pune",
    ],
  
    tuition: [
      "Math Tutors",
      "Coding Tutors",
      "Music Tutors",
      "English Tutors",
      "Science Tutors",
    ],
  };
  
  export default function Footer() {
    return (
      <footer className="relative overflow-hidden bg-[#0a0a0a] px-4 pt-24 text-white md:px-6">
        
        {/* Background Glow */}
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />
  
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
  
        <div className="relative mx-auto max-w-7xl">
          
          {/* TOP CARD */}
          <div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#111111] to-[#0d0d0d] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.6)] md:p-12">
            
            <div className="grid gap-12 md:grid-cols-2">
              
              {/* LEFT */}
              <div>
                
                {/* Logo */}
                <div className="flex items-center gap-3">
                  
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-400 shadow-lg shadow-orange-500/20">
                    <span className="text-2xl font-black text-white">
                      F
                    </span>
                  </div>
  
                  <div>
                    <h2 className="text-3xl font-black tracking-tight">
                      FastTutors
                    </h2>
  
                    <p className="mt-1 text-sm text-slate-400">
                      Education with innovation
                    </p>
                  </div>
                </div>
  
                {/* Description */}
                <p className="mt-8 max-w-xl text-lg leading-[2rem] text-slate-400">
                  FastTutors is a modern tutoring platform
                  connecting students with expert mentors across
                  academics, coding, music, fitness, and
                  professional skills.
                </p>
  
                {/* Socials */}
                <div className="mt-8 flex items-center gap-4">
                  
                  {[
                 FaInstagram,
                FaTwitter,
                 FaLinkedinIn,
                 ].map((Icon, index) => (
                    <button
                      key={index}
                      className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/30 hover:bg-orange-500"
                    >
                      <Icon
                        size={20}
                        className="text-slate-300 transition-colors duration-300 group-hover:text-white"
                      />
                    </button>
                  ))}
                </div>
              </div>
  
              {/* RIGHT */}
              <div className="flex flex-col justify-center">
                
                <h3 className="text-2xl font-black text-white">
                  Feel free to contact us
                </h3>
  
                <div className="mt-8 space-y-6">
                  
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5">
                      <Phone
                        size={20}
                        className="text-orange-400"
                      />
                    </div>
  
                    <div>
                      <p className="text-lg font-semibold text-white">
                        +91 9266201211
                      </p>
  
                      <p className="mt-1 text-slate-400">
                        Mon to Sun • 9AM - 6PM
                      </p>
                    </div>
                  </div>
  
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5">
                      <Mail
                        size={20}
                        className="text-orange-400"
                      />
                    </div>
  
                    <div>
                      <p className="text-lg font-semibold text-white">
                        support@fasttutors.com
                      </p>
  
                      <p className="mt-1 text-slate-400">
                        Send us your query anytime
                      </p>
                    </div>
                  </div>
  
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5">
                      <MapPin
                        size={20}
                        className="text-orange-400"
                      />
                    </div>
  
                    <div>
                      <p className="text-lg font-semibold text-white">
                        Available Across India
                      </p>
  
                      <p className="mt-1 text-slate-400">
                        Delhi, Mumbai, Bengaluru & more
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          {/* LINKS */}
          <div className="grid gap-12 border-b border-white/10 py-20 md:grid-cols-4">
            
            {/* Menu */}
            <div>
              <h3 className="text-xl font-black text-white">
                Menu
              </h3>
  
              <div className="mt-8 space-y-4">
                {footerLinks.menu.map((item) => (
                  <button
                    key={item}
                    className="group flex items-center gap-2 text-left text-lg text-slate-400 transition-colors duration-300 hover:text-white"
                  >
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
  
                    {item}
                  </button>
                ))}
              </div>
            </div>
  
            {/* Useful */}
            <div>
              <h3 className="text-xl font-black text-white">
                Useful Links
              </h3>
  
              <div className="mt-8 space-y-4">
                {footerLinks.useful.map((item) => (
                  <button
                    key={item}
                    className="group flex items-center gap-2 text-left text-lg text-slate-400 transition-colors duration-300 hover:text-white"
                  >
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
  
                    {item}
                  </button>
                ))}
              </div>
            </div>
  
            {/* Cities */}
            <div>
              <h3 className="text-xl font-black text-white">
                Tutors By City
              </h3>
  
              <div className="mt-8 space-y-4">
                {footerLinks.cities.map((item) => (
                  <button
                    key={item}
                    className="group flex items-center gap-2 text-left text-lg text-slate-400 transition-colors duration-300 hover:text-white"
                  >
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
  
                    {item}
                  </button>
                ))}
              </div>
            </div>
  
            {/* Tuition */}
            <div>
              <h3 className="text-xl font-black text-white">
                Popular Subjects
              </h3>
  
              <div className="mt-8 space-y-4">
                {footerLinks.tuition.map((item) => (
                  <button
                    key={item}
                    className="group flex items-center gap-2 text-left text-lg text-slate-400 transition-colors duration-300 hover:text-white"
                  >
                    <ArrowUpRight
                      size={16}
                      className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
  
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
  
          {/* BOTTOM */}
          <div className="flex flex-col items-center justify-between gap-6 py-8 text-center md:flex-row md:text-left">
            
            <p className="text-base text-slate-500">
              © 2026 FastTutors. All rights reserved.
            </p>
  
            <div className="flex flex-wrap items-center justify-center gap-6">
              {[
                "Terms of Service",
                "Refund Policy",
                "Privacy Policy",
              ].map((item) => (
                <button
                  key={item}
                  className="text-base text-slate-500 transition-colors duration-300 hover:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }