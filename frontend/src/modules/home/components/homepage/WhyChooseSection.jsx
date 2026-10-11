import {
  ShieldCheck,
  BadgeCheck,
  CheckCircle2,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function WhyChooseSection() {
  const navigate = useNavigate();

  return (
    <section className="overflow-hidden bg-[#f8f9fb] px-4 py-16 sm:py-24 md:px-6">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:gap-20 md:grid-cols-2">
        
        {/* GRAPHIC SIDE - Rearranged to load secondary on mobile, primary on desktop */}
        <div className="relative order-last md:order-first flex flex-col items-center">
          
          {/* Desktop Visual Stack - Hidden on Mobile to prevent massive vertical empty spaces */}
          <div className="relative w-full hidden md:flex justify-center items-center h-[680px]">
            {/* Orange Circle Backdrop */}
            <div className="absolute top-24 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-orange-400 to-orange-500 blur-[2px]" />

            {/* Main Student Image */}
            <img
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200"
              alt="Student studying with FastTutors"
              className="relative z-10 h-[600px] object-contain select-none pointer-events-none"
            />

            {/* Floating Desktop Card 1 */}
            <div className="absolute left-0 top-16 z-20 rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50">
                  <ShieldCheck size={24} className="text-red-500" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Safe & Secure</h4>
                  <p className="text-xs text-slate-500 font-medium">Verified Tutors</p>
                </div>
              </div>
            </div>

            {/* Floating Desktop Card 2 */}
            <div className="absolute right-0 top-24 z-20 rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50">
                  <BadgeCheck size={24} className="text-violet-600" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Qualified Tutors</h4>
                  <p className="text-xs text-slate-500 font-medium">Top Professionals</p>
                </div>
              </div>
            </div>

            {/* Floating Desktop Card 3 */}
            <div className="absolute bottom-16 left-4 z-20 rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
              <div>
                <p className="text-sm font-bold text-slate-900">Total Students</p>
                <div className="mt-2.5 flex -space-x-2.5">
                  <img className="h-9 w-9 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" alt="User avatar" />
                  <img className="h-9 w-9 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200" alt="User avatar" />
                  <img className="h-9 w-9 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200" alt="User avatar" />
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-orange-500 text-xs font-bold text-white">25K+</div>
                </div>
              </div>
            </div>

            {/* Floating Desktop Card 4 */}
            <div className="absolute bottom-8 right-4 z-20 rounded-2xl border border-white/60 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50">
                  <CheckCircle2 size={24} className="text-green-600" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">Quality Education</h4>
                  <p className="text-xs text-slate-500 font-medium">Trusted Learning</p>
                </div>
              </div>
            </div>
          </div>

          {/* Native Mobile Features Micro-Grid (Replaces messy absolute scaling) */}
          <div className="grid grid-cols-2 gap-3 w-full md:hidden mt-4">
            <div className="rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm flex items-center gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-red-50">
                <ShieldCheck size={20} className="text-red-500" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">Safe & Secure</h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Verified Tutors</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm flex items-center gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-violet-50">
                <BadgeCheck size={20} className="text-violet-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">Top Experts</h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Qualified Tutors</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm flex items-center gap-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-50">
                <CheckCircle2 size={20} className="text-green-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">Premium Ed</h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">Trusted Scale</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm flex flex-col justify-center">
              <p className="text-xs font-bold text-slate-800 leading-none">Joined Platform</p>
              <div className="mt-2 flex -space-x-2">
                <img className="h-6 w-6 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100" alt="Avatar" />
                <img className="h-6 w-6 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100" alt="Avatar" />
                <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white bg-orange-500 text-[10px] font-bold text-white">25K+</div>
              </div>
            </div>
          </div>

        </div>

        {/* TEXT CONTENT SIDE */}
        <div className="text-left">
          <span className="inline-flex rounded-full bg-orange-50 px-3.5 py-1 text-[12px] font-semibold tracking-[0.07em] text-orange-600 uppercase">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-[24px] sm:text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-slate-900 leading-[1.25]">
            Why Choose FastTutors?
          </h2>

          <p className="mt-4 text-[16px] font-normal leading-[1.6] text-slate-600">
            FastTutors provides students with a seamless way to connect with expert tutors across academics, music, coding, fitness, and more. Our platform ensures verified teachers, flexible scheduling, and a premium educational experience.
          </p>

          {/* Bullet Features Block */}
          <div className="mt-6 sm:mt-8 space-y-3.5">
            {[
              "Affordable Learning Experience",
              "Fast & Reliable Tutor Matching",
              "Verified & Qualified Tutors",
              "Flexible Online & Offline Classes",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-100">
                  <CheckCircle2 size={14} className="text-orange-600" />
                </div>
                <p className="text-[15px] sm:text-[16px] font-medium text-slate-800 tracking-tight">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* Native Conversion CTA Button */}
          <button 
            onClick={() => navigate('/about')}
            className="mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-slate-950 px-8 h-12 sm:h-14 text-[15px] sm:text-[16px] font-semibold text-white shadow-md transition-all active:scale-[0.98] hover:bg-slate-900"
          >
            <span>Learn More About Us</span>
            <Users size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}