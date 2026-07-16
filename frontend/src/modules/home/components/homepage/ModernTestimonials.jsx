import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Yash Singh",
    role: "B.Tech Student",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    review: "FastTutors completely transformed my learning experience. The platform feels modern, smooth, and genuinely premium.",
  },
  {
    id: 2,
    name: "Sarah Khan",
    role: "Medical Student",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    review: "The tutors are incredibly professional and the one-to-one sessions helped me improve much faster than expected.",
  },
  {
    id: 3,
    name: "Rahul Verma",
    role: "Software Engineer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
    review: "Probably the best tutoring experience I've had online. Everything feels polished and beautifully designed.",
  },
];

export default function PremiumTestimonials() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // Mobile horizontal swipe gesture handler
  const handleDragEnd = (event, info) => {
    if (info.offset.x < -50) {
      nextSlide();
    } else if (info.offset.x > 50) {
      prevSlide();
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#fafafa] px-4 py-16 sm:py-24 md:px-6">
      
      {/* Background Flow Glow */}
      <div className="absolute left-1/2 top-0 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] -translate-x-1/2 rounded-full bg-orange-100/40 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-4xl">
        
        {/* Heading */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold text-slate-600">
              Testimonials
            </span>
          </div>

          <h2 className="mx-auto mt-5 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Students love FastTutors
          </h2>
        </div>

        {/* Testimonial Stage Wrapper */}
        <div className="relative mx-auto mt-10 sm:mt-16 px-1 max-w-2xl">
          
          {/* Accent Backdrop Lighting Glow */}
          <div className="absolute inset-0 rounded-[2rem] sm:rounded-[3rem] bg-gradient-to-br from-orange-200/20 via-pink-100/10 to-blue-200/20 blur-2xl pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[current].id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, x: 15, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -15, scale: 0.98 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] border border-white/60 bg-white/70 p-6 sm:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.05)] backdrop-blur-xl touch-pan-y cursor-grab active:cursor-grabbing"
            >
              
              {/* Corner Glow Graphic Asset */}
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-orange-100/50 blur-2xl pointer-events-none" />

              {/* Stars Score Row */}
              <div className="flex justify-center gap-0.5">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={14}
                    className="fill-orange-400 text-orange-400"
                  />
                ))}
              </div>

              {/* Review Text Display */}
              <p className="mx-auto mt-5 sm:mt-7 text-center text-base sm:text-lg md:text-2xl font-medium leading-relaxed sm:leading-relaxed text-slate-800 tracking-tight">
                “{testimonials[current].review}”
              </p>

              {/* User Identity Box */}
              <div className="mt-8 flex items-center justify-center">
                <div className="flex items-center gap-3.5 rounded-xl sm:rounded-2xl border border-slate-100 bg-white/90 p-3 sm:px-5 sm:py-4 shadow-sm">
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="h-11 w-11 sm:h-14 sm:w-14 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                      {testimonials[current].name}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Controls Navigation Dock */}
              <div className="mt-8 pt-4 border-t border-slate-100/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                
                {/* Dots Index Array */}
                <div className="flex items-center gap-1.5 order-last sm:order-first">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrent(index)}
                      aria-label={`Show slide ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        current === index ? "w-6 bg-slate-900" : "w-1.5 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>

                {/* Hard Click Action Buttons */}
                <div className="flex items-center gap-2.5">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous slide"
                    className="group flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition active:scale-95"
                  >
                    <ChevronLeft
                      size={18}
                      className="transition-transform duration-200 group-hover:-translate-x-0.5"
                    />
                  </button>

                  <button
                    onClick={nextSlide}
                    aria-label="Next slide"
                    className="group flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md transition active:scale-95 hover:bg-slate-800"
                  >
                    <ChevronRight
                      size={18}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </button>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}