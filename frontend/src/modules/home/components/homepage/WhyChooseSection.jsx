import {
    ShieldCheck,
    BadgeCheck,
    CheckCircle2,
    Users,
  } from "lucide-react";
import { useNavigate } from "react-router-dom";

  
  export default function WhyChooseSection() {

    const navigate= useNavigate()
    return (
      <section className="overflow-hidden bg-[#f8f9fb] px-4 py-24 md:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-20 md:grid-cols-2">
          
          {/* LEFT SIDE */}
          <div className="relative flex justify-center">
            
            {/* Orange Circle */}
            <div className="absolute top-20 h-[420px] w-[420px] rounded-full bg-gradient-to-br from-orange-400 to-orange-500 blur-[2px]" />
  
            {/* Main Image */}
            <img
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200"
              alt="Student"
              className="relative z-10 h-[650px] object-contain"
            />
  
            {/* Floating Card 1 */}
            <div className="absolute left-0 top-20 z-20 rounded-3xl border border-white/60 bg-white/90 px-6 py-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100">
                  <ShieldCheck
                    size={28}
                    className="text-red-500"
                  />
                </div>
  
                <div>
                  <h4 className="text-xl font-bold text-slate-900">
                    Safe & Secure
                  </h4>
  
                  <p className="mt-1 text-sm text-slate-500">
                    Verified Tutors
                  </p>
                </div>
              </div>
            </div>
  
            {/* Floating Card 2 */}
            <div className="absolute right-0 top-28 z-20 rounded-3xl border border-white/60 bg-white/90 px-6 py-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100">
                  <BadgeCheck
                    size={28}
                    className="text-violet-600"
                  />
                </div>
  
                <div>
                  <h4 className="text-xl font-bold text-slate-900">
                    Qualified Tutors
                  </h4>
  
                  <p className="mt-1 text-sm text-slate-500">
                    Top Professionals
                  </p>
                </div>
              </div>
            </div>
  
            {/* Floating Card 3 */}
            <div className="absolute bottom-10 left-10 z-20 rounded-3xl border border-white/60 bg-white/90 px-6 py-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-5">
                <div>
                  <p className="text-lg font-bold text-slate-900">
                    Total Students
                  </p>
  
                  <div className="mt-4 flex -space-x-3">
                    <img
                      className="h-12 w-12 rounded-full border-4 border-white object-cover"
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200"
                      alt=""
                    />
  
                    <img
                      className="h-12 w-12 rounded-full border-4 border-white object-cover"
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
                      alt=""
                    />
  
                    <img
                      className="h-12 w-12 rounded-full border-4 border-white object-cover"
                      src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200"
                      alt=""
                    />
  
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-orange-500 text-sm font-bold text-white">
                      25K+
                    </div>
                  </div>
                </div>
              </div>
            </div>
  
            {/* Floating Card 4 */}
            <div className="absolute bottom-0 right-8 z-20 rounded-3xl border border-white/60 bg-white/90 px-6 py-5 shadow-2xl backdrop-blur-xl">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">
                  <CheckCircle2
                    size={28}
                    className="text-green-600"
                  />
                </div>
  
                <div>
                  <h4 className="text-xl font-bold text-slate-900">
                    Quality Education
                  </h4>
  
                  <p className="mt-1 text-sm text-slate-500">
                    Trusted Learning
                  </p>
                </div>
              </div>
            </div>
          </div>
  
          {/* RIGHT SIDE */}
          <div>
            <p className="inline-flex rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-600">
              Why Choose Us
            </p>
  
            <h2 className="mt-6 text-5xl font-black leading-tight tracking-tight text-slate-900 md:text-6xl">
              Why Choose FastTutors?
            </h2>
  
            <p className="mt-8 text-lg leading-[2rem] text-slate-600">
              FastTutors provides students with a seamless way to
              connect with expert tutors across academics, music,
              coding, fitness, and more. Our platform ensures
              verified teachers, flexible scheduling, personalized
              learning, and a premium educational experience.
            </p>
  
            {/* Features */}
            <div className="mt-10 space-y-6">
              {[
                "Affordable Learning Experience",
                "Fast & Reliable Tutor Matching",
                "Verified & Qualified Tutors",
                "Flexible Online & Offline Classes",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100">
                    <CheckCircle2
                      size={20}
                      className="text-orange-500"
                    />
                  </div>
  
                  <p className="text-xl font-semibold text-slate-800">
                    {item}
                  </p>
                </div>
              ))}
            </div>
  
            {/* Button */}
            <button 
             onClick={()=> navigate('/about')}
            className="mt-12 inline-flex items-center gap-3 rounded-2xl bg-slate-900 px-8 py-4 text-lg font-semibold text-white shadow-2xl transition-all duration-300 hover:scale-[1.03] hover:bg-slate-800">
              Learn More
  
              <Users size={20} />
            </button>
          </div>
        </div>
      </section>
    );
  }