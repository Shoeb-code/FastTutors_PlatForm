import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Lock,
  MapPin,
  Mail,
  FileText,
  Coins,
  EyeOff,
  UserCheck,
  Bell,
  Database,
  CheckCircle2,
  Printer,
  Search,
  ChevronRight,
  Clock,
  Sparkles,
  Phone,
  HelpCircle,
  KeyRound,
  Layers,
  ArrowUpRight,
} from "lucide-react";

export default function PrivacyPolicyPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("overview");

  const lastUpdated = "October 14, 2026";
  const effectiveDate = "January 1, 2026";

  const sections = [
    { id: "overview", title: "1. Overview & Commitment" },
    { id: "information-collected", title: "2. Information We Collect" },
    { id: "location-data", title: "3. Location Data & GPS Precision" },
    { id: "how-we-use", title: "4. How We Use Information" },
    { id: "contact-privacy", title: "5. Contact Privacy & FastCoins" },
    { id: "email-alerts", title: "6. Email Notifications & Alerts" },
    { id: "data-security", title: "7. Security & Encryption Standards" },
    { id: "data-sharing", title: "8. Third Parties & Data Sharing" },
    { id: "children-privacy", title: "9. Children's Privacy Protection" },
    { id: "your-rights", title: "10. Your Rights & Data Choices" },
    { id: "retention-deletion", title: "11. Data Retention & Deletion" },
    { id: "policy-changes", title: "12. Changes to This Policy" },
    { id: "contact-us", title: "13. Grievance Officer & Contact" },
  ];

  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;
    const q = searchQuery.toLowerCase();
    return sections.filter((s) => s.title.toLowerCase().includes(q));
  }, [searchQuery]);

  const handlePrint = () => {
    window.print();
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-800">
      
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white py-14 sm:py-18 lg:py-20">
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
            <Link to="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="text-slate-400">Legal</span>
            <ChevronRight size={13} className="text-slate-400" />
            <span className="text-indigo-600 font-bold">Privacy Policy</span>
          </nav>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-bold text-indigo-700 shadow-xs">
                <ShieldCheck size={14} className="text-indigo-600" />
                <span>FastTutors Trust & Transparency</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
                Privacy Policy
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                We believe in total transparency. Learn how FastTutors collects, protects, and handles your personal data, residential preferences, and contact details with enterprise-grade privacy safeguards.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Clock size={14} className="text-slate-400" />
                  Last Updated: <strong className="text-slate-800">{lastUpdated}</strong>
                </span>
                <span className="text-slate-300">•</span>
                <span>Effective Date: {effectiveDate}</span>
                <span className="text-slate-300">•</span>
                <span className="text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full font-bold">
                  DPDP Act (India) Compliant
                </span>
              </div>
            </div>

            {/* Quick Action Button */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:text-slate-900 active:scale-95 transition-all"
                title="Print this policy"
              >
                <Printer size={15} />
                <span>Print Document</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE PRIVACY PILLARS (HIGHLIGHT TILES) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-3 border border-indigo-100">
              <EyeOff size={20} />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Protected Contacts</h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              Parent phone numbers and emails are hidden and only revealed to verified tutors who unlock the post with FastCoins.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-3 border border-blue-100">
              <MapPin size={20} />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Precision Location</h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              GPS coordinates and PIN codes are used strictly to match nearby educators within your travel radius without public exposure.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-3 border border-emerald-100">
              <Lock size={20} />
            </div>
            <h3 className="text-sm font-bold text-slate-900">Zero Data Selling</h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              We never sell or rent your student, guardian, or tutor data to advertisers or third-party marketing brokers.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 mb-3 border border-amber-100">
              <Bell size={20} />
            </div>
            <h3 className="text-sm font-bold text-slate-900">1-Click Unsubscribe</h3>
            <p className="mt-1 text-xs text-slate-500 leading-relaxed">
              Location tuition alert emails include a transparent 1-click unsubscribe link to manage alert preferences anytime.
            </p>
          </div>
        </div>
      </section>

      {/* 3. MAIN POLICY CONTENT & STICKY SIDEBAR */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* STICKY SIDEBAR TABLE OF CONTENTS */}
          <aside className="lg:col-span-4 sticky top-24 space-y-4">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Contents
                </span>
                <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  13 Clauses
                </span>
              </div>

              {/* Search Filter */}
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  placeholder="Filter topics..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-3 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                />
              </div>

              {/* Nav links */}
              <nav className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
                {filteredSections.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left rounded-xl px-3 py-2 text-xs font-medium transition-all flex items-center justify-between ${
                      activeSection === item.id
                        ? "bg-indigo-50 text-indigo-700 font-bold"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <span className="truncate">{item.title}</span>
                    <ChevronRight size={13} className="shrink-0 text-slate-400" />
                  </button>
                ))}
              </nav>

              {/* Need Help Box */}
              <div className="pt-3 border-t border-slate-100">
                <div className="rounded-xl bg-slate-50 p-3 text-xs space-y-1.5 border border-slate-100">
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <HelpCircle size={14} className="text-indigo-600" />
                    <span>Privacy Questions?</span>
                  </div>
                  <p className="text-slate-500 leading-relaxed text-[11px]">
                    Have questions about your personal data or FastCoins?
                  </p>
                  <a
                    href="mailto:privacy@fasttutors.com"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline pt-0.5"
                  >
                    <span>privacy@fasttutors.com</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* POLICY TEXT CLAUSES */}
          <main className="lg:col-span-8 space-y-10 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs">
            
            {/* CLAUSE 1 */}
            <article id="overview" className="space-y-3.5 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <ShieldCheck size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  1. Overview & Commitment
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Welcome to <strong>FastTutors</strong> (&quot;FastTutors&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;). FastTutors is a premier educational matching platform connecting parents and students with verified, independent tutors across India.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you access or use our website, mobile interface, APIs, and associated tuition enquiry services. By creating an account, browsing listings, registering as a tutor, or posting a tuition requirement, you acknowledge and agree to the data practices described in this policy.
              </p>
              <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-4 text-xs text-indigo-900 space-y-1">
                <span className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-indigo-600" />
                  Key Commitment:
                </span>
                <p className="leading-relaxed">
                  We collect only the information necessary to facilitate safe, reliable, and hyper-local tutor-parent connections. We operate with strict adherence to the Indian Digital Personal Data Protection Act (DPDP Act 2023) and global information security practices.
                </p>
              </div>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 2 */}
            <article id="information-collected" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <FileText size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  2. Information We Collect
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                The information we gather depends on whether you interact with FastTutors as a Parent/Student Guardian or as a Tutor/Educator:
              </p>

              <div className="space-y-3 text-sm text-slate-600">
                <h3 className="font-bold text-slate-900 text-sm">
                  A. Information from Parents & Student Guardians
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>
                    <strong>Contact Credentials:</strong> Full name, verified email address, and mobile phone number for OTP verification.
                  </li>
                  <li>
                    <strong>Tuition Requirements:</strong> Academic grade (class), school board (CBSE, ICSE, State Boards), subjects needed, classes per week, preferred tutor gender, and budget (monthly fee).
                  </li>
                  <li>
                    <strong>Address & Locality:</strong> City, state, postal PIN code, residential area/locality, and optional GPS coordinates to calculate local travel distance for tutors.
                  </li>
                </ul>

                <h3 className="font-bold text-slate-900 text-sm pt-2">
                  B. Information from Tutors & Educators
                </h3>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>
                    <strong>Profile & Qualifications:</strong> Full name, email, phone number, gender, educational degrees, teaching experience, biography, and subject expertise.
                  </li>
                  <li>
                    <strong>Location & Service Preferences:</strong> Preferred travel cities, operational PIN codes, locality areas, and maximum travel radius.
                  </li>
                  <li>
                    <strong>Verification & Compliance:</strong> Identity proofs, degree certificates, and background verification records where required for platform verification badges.
                  </li>
                  <li>
                    <strong>FastCoins Ledger:</strong> Transaction records of coin purchases, promotional coin bonuses, and tuition contact unlocks.
                  </li>
                </ul>

                <h3 className="font-bold text-slate-900 text-sm pt-2">
                  C. Technical & Diagnostic Information
                </h3>
                <p className="text-xs sm:text-sm">
                  When you access the platform, our servers automatically log technical metadata including IP addresses, browser types, operating systems, referring URLs, timestamps, and error logs for diagnostic optimization.
                </p>
              </div>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 3 */}
            <article id="location-data" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <MapPin size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  3. Location Data & GPS Precision
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Hyper-local discovery is fundamental to connecting parents with nearby tutors. Here is how your location data is collected and protected:
              </p>

              <div className="space-y-3">
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    GPS Coordinates Detection
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    When you click &quot;Use Current Location&quot; on your profile or when creating a tuition post, the browser requests one-time geolocation permission. We use latitude and longitude coordinates exclusively to reverse-geocode your postal code and city, and to calculate proximity to nearby eligible tutors.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Public Privacy Safeguards
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    We never display exact house numbers, floor details, or precise GPS pin drops to unverified public visitors. Only high-level locality landmarks (e.g., &quot;Okhla, New Delhi 110025&quot;) are shown on public tuition cards.
                  </p>
                </div>
              </div>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 4 */}
            <article id="how-we-use" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <Layers size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  4. How We Use Your Information
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We use collected information strictly to deliver, optimize, and protect our educational matchmaking platform:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  <strong>Matchmaking & Recommendations:</strong> Automatically pairing parents with verified tutors possessing matching subject, grade, and locality preferences.
                </li>
                <li>
                  <strong>Automated Tuition Alerts:</strong> Dispatching real-time notifications to nearby registered tutors when a matching tuition requirement is published.
                </li>
                <li>
                  <strong>Identity & Trust Verification:</strong> Validating tutor qualifications and ensuring parents are genuine student guardians through OTP verification.
                </li>
                <li>
                  <strong>Platform Communications:</strong> Sending essential administrative receipts, password resets, security advisories, and service updates.
                </li>
                <li>
                  <strong>Fraud Prevention & Abuse Detection:</strong> Monitoring suspicious behavior, unauthorized scraping, duplicate account manipulation, and coin exploit attempts.
                </li>
              </ul>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 5 */}
            <article id="contact-privacy" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <Coins size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  5. Contact Privacy & FastCoins Unlock Mechanism
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                FastTutors operates a proprietary <strong>FastCoins Protection Model</strong> designed specifically to shield parents from spam, unsolicited bulk calls, and automated crawlers:
              </p>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
                <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm">
                  <KeyRound size={16} />
                  <span>How Contact Unlocking Works:</span>
                </div>
                <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
                  <li>
                    When a parent posts a tuition, the contact details (mobile phone and email) are stored in an encrypted database field accessible only by the posting parent.
                  </li>
                  <li>
                    Tutors view the requirement details (class, subject, locality, budget) without direct parent phone numbers.
                  </li>
                  <li>
                    To connect, an eligible, verified tutor must spend FastCoins to unlock the parent contact information.
                  </li>
                  <li>
                    Every unlock event is permanently logged with timestamps, tutor ID, and tuition ID for accountability and dispute resolution.
                  </li>
                </ol>
              </div>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 6 */}
            <article id="email-alerts" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <Mail size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  6. Email Notifications & Instant Alerts
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                To help tutors never miss teaching opportunities in their neighborhood, FastTutors dispatches automated email alerts via our verified delivery provider (Brevo):
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  <strong>Match Criteria:</strong> Emails are sent only when a newly posted tuition aligns with the tutor&apos;s saved PIN codes, city, or teaching subjects.
                </li>
                <li>
                  <strong>Anti-Spam Throttling:</strong> We enforce deduplication and rate-limiting to prevent multiple identical notifications for the same enquiry.
                </li>
                <li>
                  <strong>1-Click Unsubscribe:</strong> Every automated tuition alert includes a direct, signed link allowing the tutor to instantly opt out of tuition emails or modify location radius preferences.
                </li>
              </ul>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 7 */}
            <article id="data-security" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <Lock size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  7. Security & Encryption Standards
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We maintain robust technical, physical, and administrative safeguards to protect your personal data from accidental loss, theft, and unauthorized alteration:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50 space-y-1">
                  <span className="font-bold text-slate-900 block">End-to-End TLS / HTTPS</span>
                  <p>All traffic between your browser and our servers is encrypted using modern TLS 1.3 cryptographic protocols.</p>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50 space-y-1">
                  <span className="font-bold text-slate-900 block">Salted Password Hashing</span>
                  <p>User credentials are encrypted using bcrypt hashing; plain-text passwords are never stored or accessible by staff.</p>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50 space-y-1">
                  <span className="font-bold text-slate-900 block">JWT Token Authentication</span>
                  <p>Sessions use secure, tamper-proof JSON Web Tokens with strict expiration timeouts and role validation.</p>
                </div>
                <div className="p-3.5 rounded-xl border border-slate-100 bg-slate-50 space-y-1">
                  <span className="font-bold text-slate-900 block">Database Isolation</span>
                  <p>Database clusters reside behind secure private networks with automated daily backups and automated intrusion monitoring.</p>
                </div>
              </div>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 8 */}
            <article id="data-sharing" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <UserCheck size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  8. Third Parties & Data Sharing
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                FastTutors does not sell your personal data. We disclose information only under the following limited circumstances:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-600">
                <li>
                  <strong>Tutor-Parent Facilitation:</strong> When a tutor unlocks a tuition post, the parent&apos;s phone number and email are shared directly with that tutor to initiate academic tutoring discussions.
                </li>
                <li>
                  <strong>Operational Service Providers:</strong> Trusted third-party vendors who provide infrastructure (cloud hosting, Brevo email services, Mapbox geolocation APIs, and SMS OTP gateways) bound by non-disclosure agreements.
                </li>
                <li>
                  <strong>Legal Requirements:</strong> Where required by valid law, judicial subpoena, or official Indian governmental regulatory authority for law enforcement investigations.
                </li>
              </ul>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 9 */}
            <article id="children-privacy" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <ShieldCheck size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  9. Children&apos;s Privacy Protection
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                The safety of minors and students is of paramount importance to FastTutors:
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                FastTutors is designed for use by adult parents, legal guardians, and adult educators. We do not knowingly collect personal registration information directly from unaccompanied children under 18 years of age. Tuition requirements must be created and supervised by a parent or legal guardian. If we learn that personal data of a minor was submitted without parental consent, we will promptly delete such records.
              </p>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 10 */}
            <article id="your-rights" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <CheckCircle2 size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  10. Your Rights & Data Choices
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Under Indian data protection laws and international best practices, you retain comprehensive rights over your personal information:
              </p>
              <div className="space-y-2 text-xs sm:text-sm text-slate-600">
                <p>
                  <strong>• Right to Access & Review:</strong> You can view all profile information, tuition listings, and coin transaction histories within your dashboard.
                </p>
                <p>
                  <strong>• Right to Rectification:</strong> You can edit and update your name, phone, address, and academic preferences anytime in your Profile settings.
                </p>
                <p>
                  <strong>• Right to Withdraw Consent:</strong> You can toggle off email alerts, turn off location tracking, or request account closure.
                </p>
                <p>
                  <strong>• Right to Data Portability:</strong> You may request an export of your personal profile data in a structured, machine-readable format.
                </p>
              </div>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 11 */}
            <article id="retention-deletion" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <Database size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  11. Data Retention & Deletion
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We retain your account details as long as your account remains active. If you close your account or request data erasure, we permanently delete or anonymize your personal identifying information within thirty (30) days, except where retention is strictly required to comply with statutory taxation, accounting, or legal compliance mandates.
              </p>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 12 */}
            <article id="policy-changes" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <Clock size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  12. Changes to This Privacy Policy
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                We may periodically update this policy to reflect changes in our platform features, legal obligations, or technical architecture. When material modifications occur, we will notify registered users via email notification or by publishing a prominent advisory banner on our portal. Your continued use of FastTutors after the effective date constitutes acceptance of the revised terms.
              </p>
            </article>

            <div className="border-t border-slate-100" />

            {/* CLAUSE 13 */}
            <article id="contact-us" className="space-y-4 scroll-mt-24">
              <div className="flex items-center gap-2 text-indigo-600">
                <Phone size={20} />
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                  13. Grievance Officer & Contact Information
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                In compliance with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023, the details of our designated Data Protection & Grievance Officer are provided below:
              </p>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 space-y-2 text-xs sm:text-sm text-slate-700">
                <p>
                  <strong>Designation:</strong> Data Protection & Grievance Officer
                </p>
                <p>
                  <strong>Platform:</strong> FastTutors Educational Services Platform
                </p>
                <p>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:privacy@fasttutors.com"
                    className="text-indigo-600 font-bold hover:underline"
                  >
                    privacy@fasttutors.com
                  </a>
                </p>
                <p>
                  <strong>General Support:</strong>{" "}
                  <a
                    href="mailto:support@fasttutors.com"
                    className="text-indigo-600 font-bold hover:underline"
                  >
                    support@fasttutors.com
                  </a>
                </p>
                <p>
                  <strong>Office Location:</strong> New Delhi, India
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  We strive to respond to and resolve all data privacy enquiries and grievances within 48 business hours.
                </p>
              </div>
            </article>

          </main>
        </div>
      </section>

      {/* 4. BOTTOM CTA BANNER */}
      <section className="border-t border-slate-200/80 bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 text-center space-y-4">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Sparkles size={22} />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Learn More About FastTutors
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Ready to find certified home and online educators or discover teaching opportunities in your city?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/find-tutors"
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
            >
              Find Tutors
            </Link>
            <Link
              to="/become-tutor"
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 transition-colors"
            >
              Become a Tutor
            </Link>
            <Link
              to="/about"
              className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 transition-colors"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
