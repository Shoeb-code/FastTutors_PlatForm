import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Student",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    review: "FastTutors helped me find an amazing math teacher within days. The platform feels premium and incredibly easy to use.",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Coding Mentor",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    review: "I receive high-quality student leads regularly. The dashboard and booking system save me hours every week.",
  },
  {
    id: 3,
    name: "Ananya Sharma",
    role: "Music Teacher",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
    review: "Teaching online through FastTutors has completely transformed my career. The experience feels modern and professional.",
  },
  {
    id: 4,
    name: "Daniel Joseph",
    role: "Parent",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
    review: "Finding reliable tutors for my child became incredibly simple. The tutors are verified and highly professional.",
  },
  {
    id: 5,
    name: "Emily Watson",
    role: "English Tutor",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
  
    review: "The platform design is beautiful and smooth. I love how easy it is to manage classes and communicate with students.",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // Handle touch swipe gestures on mobile
  const handleDragEnd = (event, info) => {
    if (info.offset.x < -50) {
      nextSlide();
    } else if (info.offset.x > 50) {
      prevSlide();
    }
  };

  return (
    <section className="overflow-hidden bg-slate-50/50 px-4 py-16 sm:py-24 md:px-6">
      <div className="mx-auto max-w-5xl">
        
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold tracking-wider text-blue-600 uppercase">
            Testimonials
          </span>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Loved by students and tutors worldwide
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-slate-500">
            Thousands of learners and teachers trust FastTutors for a modern and seamless learning experience.
          </p>
        </div>

        {/* Testimonial Card Stage */}
        <div className="relative mx-auto max-w-4xl px-2">
          
          {/* Desktop Chevron Controls */}
          <button
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="absolute -left-16 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:bg-slate-50 md:flex active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="absolute -right-16 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:bg-slate-50 md:flex active:scale-95"
          >
            <ChevronRight size={20} />
          </button>

          {/* Card Frame */}
          <div className="relative overflow-hidden rounded-2xl sm:rounded-[2.5rem] border border-slate-100 bg-white p-6 sm:p-10 md:p-12 shadow-[0_12px_40px_rgba(15,23,42,0.03)] touch-pan-y">
            
            {/* SaaS Layout Accent Graphic */}
            <Quote className="absolute right-6 top-6 h-16 w-16 text-slate-50/80 pointer-events-none select-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={testimonials[current].id}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="cursor-grab active:cursor-grabbing"
              >
                <div className="flex flex-col items-center text-center">
                  
                  {/* Review Text Block */}
                  <p className="text-base sm:text-lg md:text-2xl font-medium leading-relaxed md:leading-relaxed text-slate-800 tracking-tight max-w-2xl">
                    “{testimonials[current].review}”
                  </p>

                  {/* Divider Line */}
                  <div className="w-10 h-[2px] bg-slate-100 my-6" />

                  {/* Profile Meta Info */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 sm:text-left">
                    <img
                      src={testimonials[current].image}
                      alt={testimonials[current].name}
                      className="h-12 w-12 sm:h-14 sm:w-14 rounded-full object-cover ring-4 ring-slate-50"
                    />
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                        {testimonials[current].name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 font-medium">
                        {testimonials[current].role}
                      </p>
                    </div>
                  </div>

                  {/* Stars Rating Array */}
                  <div className="mt-4 flex items-center gap-0.5">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={14}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile Tap Navigation Layer */}
          <div className="mt-5 flex items-center justify-center gap-3 md:hidden">
            <button
              onClick={prevSlide}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm active:bg-slate-50 transition active:scale-95"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Pagination Indicators Inside Navigation Layout Context */}
            <div className="flex items-center gap-1.5 px-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    current === index ? "w-5 bg-blue-600" : "w-1.5 bg-slate-200"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm active:bg-slate-50 transition active:scale-95"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Desktop Only Indicators Bar */}
          <div className="hidden md:flex mt-6 items-center justify-center gap-1.5">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  current === index ? "w-6 bg-blue-600" : "w-1.5 bg-slate-200"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}