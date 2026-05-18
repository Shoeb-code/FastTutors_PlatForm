import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Yash Singh",
    role: "B.Tech Student",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    review:
      "FastTutors completely transformed my learning experience. The platform feels modern, smooth, and genuinely premium.",
  },

  {
    id: 2,
    name: "Sarah Khan",
    role: "Medical Student",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    review:
      "The tutors are incredibly professional and the one-to-one sessions helped me improve much faster than expected.",
  },

  {
    id: 3,
    name: "Rahul Verma",
    role: "Software Engineer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
    review:
      "Probably the best tutoring experience I've had online. Everything feels polished and beautifully designed.",
  },
];

export default function PremiumTestimonials() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#fafafa] px-4 py-28 md:px-6">
      
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-orange-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        
        {/* Heading */}
        <div className="text-center">
          
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />

            <span className="text-sm font-semibold text-slate-600">
              Testimonials
            </span>
          </div>

          <h2 className="mx-auto mt-7 max-w-3xl text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
            Students love
            <br />
            FastTutors
          </h2>
        </div>

        {/* Fancy Card */}
        <div className="relative mx-auto mt-20 max-w-3xl">
          
          {/* Floating Gradient */}
          <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-orange-200/30 via-pink-100/20 to-blue-200/30 blur-3xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[current].id}
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: -30,
                scale: 0.96,
              }}
              transition={{
                duration: 0.4,
              }}
              className="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-white/70 p-8 shadow-[0_25px_100px_rgba(0,0,0,0.08)] backdrop-blur-2xl"
            >
              
              {/* Top Blur */}
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-orange-100 blur-3xl" />

              {/* Stars */}
              <div className="flex justify-center gap-1">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className="fill-orange-400 text-orange-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mx-auto mt-7 max-w-2xl text-center text-lg font-semibold leading-[2rem] text-slate-800 md:text-2xl md:leading-[3rem]">
                “{testimonials[current].review}”
              </p>

              {/* User */}
              <div className="mt-10 flex items-center justify-center">
                
                <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white/80 px-5 py-4 shadow-sm">
                  
                  <img
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    className="h-14 w-14 rounded-2xl object-cover"
                  />

                  <div>
                    <h3 className="text-lg font-black text-slate-900">
                      {testimonials[current].name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {testimonials[current].role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom */}
              <div className="mt-10 flex items-center justify-between">
                
                {/* Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrent(index)}
                      className={`rounded-full transition-all duration-300 ${
                        current === index
                          ? "h-2 w-8 bg-slate-900"
                          : "h-2 w-2 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-3">
                  
                  <button
                    onClick={prevSlide}
                    className="group flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <ChevronLeft
                      size={20}
                      className="text-slate-700 transition-transform duration-300 group-hover:-translate-x-1"
                    />
                  </button>

                  <button
                    onClick={nextSlide}
                    className="group flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800"
                  >
                    <ChevronRight
                      size={20}
                      className="text-white transition-transform duration-300 group-hover:translate-x-1"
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