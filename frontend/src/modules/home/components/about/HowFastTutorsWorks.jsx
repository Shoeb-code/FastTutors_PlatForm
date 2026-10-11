// src/modules/home/components/about/HowFastTutorsWorks.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  UserCheck,
  MessageSquare,
  Calendar,
  ShieldCheck,
  GraduationCap,
  UserPlus,
  BadgeCheck,
  SlidersHorizontal,
  Sparkles,
  CheckCircle2,
  Wallet,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  Users,
  Briefcase,
} from "lucide-react";

export default function HowFastTutorsWorks() {
  // 6 Nodes for Parents with distinct color identities
  const parentNodes = [
    {
      step: "01",
      icon: Search,
      title: "Search & Filter",
      badge: "bg-sky-50 text-sky-700 border-sky-200",
      iconBox: "bg-sky-50 text-sky-600 border-sky-200",
      cardBorder: "border-sky-200/90 hover:border-sky-400 hover:ring-2 hover:ring-sky-100",
      accentGlow: "group-hover:shadow-sky-100",
    },
    {
      step: "02",
      icon: UserCheck,
      title: "Compare Profiles",
      badge: "bg-indigo-50 text-indigo-700 border-indigo-200",
      iconBox: "bg-indigo-50 text-indigo-600 border-indigo-200",
      cardBorder: "border-indigo-200/90 hover:border-indigo-400 hover:ring-2 hover:ring-indigo-100",
      accentGlow: "group-hover:shadow-indigo-100",
    },
    {
      step: "03",
      icon: MessageSquare,
      title: "Direct Connect",
      badge: "bg-violet-50 text-violet-700 border-violet-200",
      iconBox: "bg-violet-50 text-violet-600 border-violet-200",
      cardBorder: "border-violet-200/90 hover:border-violet-400 hover:ring-2 hover:ring-violet-100",
      accentGlow: "group-hover:shadow-violet-100",
    },
    {
      step: "04",
      icon: Calendar,
      title: "Book Trial",
      badge: "bg-amber-50 text-amber-700 border-amber-200",
      iconBox: "bg-amber-50 text-amber-600 border-amber-200",
      cardBorder: "border-amber-200/90 hover:border-amber-400 hover:ring-2 hover:ring-amber-100",
      accentGlow: "group-hover:shadow-amber-100",
    },
    {
      step: "05",
      icon: ShieldCheck,
      title: "Secure Payment",
      badge: "bg-rose-50 text-rose-700 border-rose-200",
      iconBox: "bg-rose-50 text-rose-600 border-rose-200",
      cardBorder: "border-rose-200/90 hover:border-rose-400 hover:ring-2 hover:ring-rose-100",
      accentGlow: "group-hover:shadow-rose-100",
    },
    {
      step: "06",
      icon: GraduationCap,
      title: "Start Learning",
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      iconBox: "bg-emerald-50 text-emerald-600 border-emerald-200",
      cardBorder: "border-emerald-300 ring-2 ring-emerald-50 hover:border-emerald-500",
      accentGlow: "group-hover:shadow-emerald-100",
      isFinal: true,
      finalBadge: "bg-emerald-600 text-white",
    },
  ];

  // 6 Nodes for Tutors with distinct color identities
  const tutorNodes = [
    {
      step: "01",
      icon: UserPlus,
      title: "Create Profile",
      badge: "bg-blue-50 text-[#0606cc] border-blue-200",
      iconBox: "bg-[#0606cc]/5 text-[#0606cc] border-[#0606cc]/20",
      cardBorder: "border-blue-200/90 hover:border-[#0606cc] hover:ring-2 hover:ring-[#0606cc]/15",
      accentGlow: "group-hover:shadow-blue-100",
    },
    {
      step: "02",
      icon: BadgeCheck,
      title: "KYC Verification",
      badge: "bg-teal-50 text-teal-700 border-teal-200",
      iconBox: "bg-teal-50 text-teal-600 border-teal-200",
      cardBorder: "border-teal-200/90 hover:border-teal-400 hover:ring-2 hover:ring-teal-100",
      accentGlow: "group-hover:shadow-teal-100",
    },
    {
      step: "03",
      icon: SlidersHorizontal,
      title: "Set Rates & Modes",
      badge: "bg-purple-50 text-purple-700 border-purple-200",
      iconBox: "bg-purple-50 text-purple-600 border-purple-200",
      cardBorder: "border-purple-200/90 hover:border-purple-400 hover:ring-2 hover:ring-purple-100",
      accentGlow: "group-hover:shadow-purple-100",
    },
    {
      step: "04",
      icon: Sparkles,
      title: "Boost Visibility",
      badge: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200",
      iconBox: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-200",
      cardBorder: "border-fuchsia-200/90 hover:border-fuchsia-400 hover:ring-2 hover:ring-fuchsia-100",
      accentGlow: "group-hover:shadow-fuchsia-100",
    },
    {
      step: "05",
      icon: CheckCircle2,
      title: "Accept Bookings",
      badge: "bg-orange-50 text-orange-700 border-orange-200",
      iconBox: "bg-orange-50 text-orange-600 border-orange-200",
      cardBorder: "border-orange-200/90 hover:border-orange-400 hover:ring-2 hover:ring-orange-100",
      accentGlow: "group-hover:shadow-orange-100",
    },
    {
      step: "06",
      icon: Wallet,
      title: "Teach & Earn",
      badge: "bg-amber-50 text-amber-700 border-amber-200",
      iconBox: "bg-amber-50 text-amber-600 border-amber-200",
      cardBorder: "border-amber-300 ring-2 ring-amber-50 hover:border-amber-500",
      accentGlow: "group-hover:shadow-amber-100",
      isFinal: true,
      finalBadge: "bg-amber-600 text-white",
    },
  ];

  // Premium Node Card (No Circle)
  const NodeCard = ({ node, index }) => {
    const Icon = node.icon;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 12 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35, delay: index * 0.05 }}
        whileHover={{ y: -4 }}
        className={`group relative flex w-[130px] sm:w-[155px] md:w-[170px] flex-col justify-between rounded-2xl border bg-white p-3 sm:p-4 shadow-2xs hover:shadow-xl transition-all duration-300 ${node.cardBorder} ${node.accentGlow}`}
      >
        {/* TOP ROW: STEP BADGE + ICON */}
        <div className="flex items-center justify-between">
          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${node.badge}`}
          >
            Step {node.step}
          </span>

          <div
            className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border shadow-2xs transition-transform duration-300 group-hover:scale-110 ${node.iconBox}`}
          >
            <Icon size={16} />
          </div>
        </div>

        {/* BOTTOM: TITLE */}
        <div className="mt-3">
          <h4 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-snug">
            {node.title}
          </h4>
        </div>

        {/* FINAL MILESTONE SUCCESS CHIP */}
        {node.isFinal && (
          <div className="mt-2.5 flex items-center gap-1">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold ${node.finalBadge}`}
            >
              <CheckCircle2 size={10} />
              Goal
            </span>
          </div>
        )}
      </motion.div>
    );
  };

  // Serpentine S-Curve Path:
  // Row 1: Node 1 ────────► Node 2
  //                           │ (vertical down)
  //                           ▼
  // Row 2: Node 4 ◄──────── Node 3
  //          │ (vertical down)
  //          ▼
  // Row 3: Node 5 ────────► Node 6
  const renderSerpentineTrack = (nodes) => {
    return (
      <div className="w-full max-w-[450px] mx-auto flex flex-col py-2">
        {/* ROW 1: Node 1 (left) ───► Node 2 (right) */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center">
          <NodeCard node={nodes[0]} index={0} />

          {/* Premium Gradient Connector Line (Right) */}
          <div className="flex-1 flex items-center justify-center px-1 sm:px-3">
            <div className="relative w-full h-[2px] bg-gradient-to-r from-slate-200 via-[#0606cc]/40 to-slate-200 flex items-center justify-center">
              <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-[#0606cc]/30 shadow-xs text-[#0606cc] transition-transform hover:scale-110">
                <ArrowRight size={12} className="stroke-[2.5]" />
              </div>
            </div>
          </div>

          <NodeCard node={nodes[1]} index={1} />
        </div>

        {/* VERTICAL STEP 1: Dropping Down from Node 2 to Node 3 */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center my-2 sm:my-3">
          {/* Empty left placeholder matching node width */}
          <div className="w-[130px] sm:w-[155px] md:w-[170px]" />
          <div className="flex-1" />
          {/* Vertical stem aligned with Node 2 center */}
          <div className="w-[130px] sm:w-[155px] md:w-[170px] flex justify-center">
            <div className="relative h-9 sm:h-11 w-[2px] bg-gradient-to-b from-slate-200 via-[#0606cc]/40 to-slate-200 flex items-center justify-center">
              <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-[#0606cc]/30 shadow-xs text-[#0606cc] transition-transform hover:scale-110">
                <ArrowDown size={12} className="stroke-[2.5]" />
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Node 4 (left) ◄─── Node 3 (right) */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center">
          <NodeCard node={nodes[3]} index={3} />

          {/* Premium Gradient Connector Line (Left) */}
          <div className="flex-1 flex items-center justify-center px-1 sm:px-3">
            <div className="relative w-full h-[2px] bg-gradient-to-r from-slate-200 via-[#0606cc]/40 to-slate-200 flex items-center justify-center">
              <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-[#0606cc]/30 shadow-xs text-[#0606cc] transition-transform hover:scale-110">
                <ArrowLeft size={12} className="stroke-[2.5]" />
              </div>
            </div>
          </div>

          <NodeCard node={nodes[2]} index={2} />
        </div>

        {/* VERTICAL STEP 2: Dropping Down from Node 4 to Node 5 */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center my-2 sm:my-3">
          {/* Vertical stem aligned with Node 4 center */}
          <div className="w-[130px] sm:w-[155px] md:w-[170px] flex justify-center">
            <div className="relative h-9 sm:h-11 w-[2px] bg-gradient-to-b from-slate-200 via-[#0606cc]/40 to-slate-200 flex items-center justify-center">
              <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-[#0606cc]/30 shadow-xs text-[#0606cc] transition-transform hover:scale-110">
                <ArrowDown size={12} className="stroke-[2.5]" />
              </div>
            </div>
          </div>
          <div className="flex-1" />
          {/* Empty right placeholder matching node width */}
          <div className="w-[130px] sm:w-[155px] md:w-[170px]" />
        </div>

        {/* ROW 3: Node 5 (left) ───► Node 6 (right) */}
        <div className="grid grid-cols-[auto_1fr_auto] items-center">
          <NodeCard node={nodes[4]} index={4} />

          {/* Premium Gradient Connector Line (Right) */}
          <div className="flex-1 flex items-center justify-center px-1 sm:px-3">
            <div className="relative w-full h-[2px] bg-gradient-to-r from-slate-200 via-[#0606cc]/40 to-slate-200 flex items-center justify-center">
              <div className="relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white border border-[#0606cc]/30 shadow-xs text-[#0606cc] transition-transform hover:scale-110">
                <ArrowRight size={12} className="stroke-[2.5]" />
              </div>
            </div>
          </div>

          <NodeCard node={nodes[5]} index={5} />
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      {/* HEADER SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.02em] text-slate-900 leading-[1.2]">
          Step-by-step pathway for{" "}
          <span className="text-[#0606cc]">better learning</span>
        </h2>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-500 max-w-xl mx-auto font-normal">
          An interactive, seamless roadmap connecting parents and students with vetted educators.
        </p>
      </motion.div>

      {/* DUAL PREMIUM SERPENTINE CARDS GRID */}
      <div className="mt-10 sm:mt-12 grid gap-8 lg:gap-10 lg:grid-cols-2">
        {/* LEFT COLUMN: PARENT & STUDENT ROADMAP */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col items-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0606cc]/20 bg-[#0606cc]/5 px-4 py-1.5 shadow-2xs">
            <Users size={15} className="text-[#0606cc]" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0606cc]">
              For Parents & Students
            </h3>
          </div>

          {renderSerpentineTrack(parentNodes)}
        </div>

        {/* RIGHT COLUMN: TUTOR & EDUCATOR ROADMAP */}
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col items-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0606cc]/20 bg-[#0606cc]/5 px-4 py-1.5 shadow-2xs">
            <Briefcase size={15} className="text-[#0606cc]" />
            <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#0606cc]">
              For Tutors & Educators
            </h3>
          </div>

          {renderSerpentineTrack(tutorNodes)}
        </div>
      </div>
    </div>
  );
}