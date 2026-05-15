import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Student",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400",
    review:
      "FastTutors helped me find an amazing math teacher within days. The platform feels premium and incredibly easy to use.",
  },

  {
    id: 2,
    name: "Rahul Verma",
    role: "Coding Mentor",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400",
    review:
      "I receive high-quality student leads regularly. The dashboard and booking system save me hours every week.",
  },

  {
    id: 3,
    name: "Ananya Sharma",
    role: "Music Teacher",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400",
    review:
      "Teaching online through FastTutors has completely transformed my career. The experience feels modern and professional.",
  },

  {
    id: 4,
    name: "Daniel Joseph",
    role: "Parent",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400",
    review:
      "Finding reliable tutors for my child became incredibly simple. The tutors are verified and highly professional.",
  },

  {
    id: 5,
    name: "Emily Watson",
    role: "English Tutor",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400",
    review:
      "The platform design is beautiful and smooth. I love how easy it is to manage classes and communicate with students.",
  },
];

export default function TestimonialsSection() {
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
    <section className="overflow-hidden bg-white px-4 py-28 md:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center">
          <p className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-600">
            Testimonials
          </p>

          <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-black tracking-tight text-slate-900 md:text-6xl">
            Loved by students and tutors worldwide
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
            Thousands of learners and teachers trust FastTutors
            for a modern and seamless learning experience.
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="relative mx-auto mt-20 max-w-5xl">
          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute -left-6 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white shadow-xl transition-all duration-300 hover:scale-105 md:flex"
          >
            <ChevronLeft
              size={24}
              className="text-slate-700"
            />
          </button>

          <button
            onClick={nextSlide}
            className="absolute -right-6 top-1/2 z-20 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white shadow-xl transition-all duration-300 hover:scale-105 md:flex"
          >
            <ChevronRight
              size={24}
              className="text-slate-700"
            />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={testimonials[current].id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.45 }}
              className="rounded-[2.5rem] border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-8 shadow-[0_20px_80px_rgba(0,0,0,0.06)] md:p-14"
            >
              <div className="flex flex-col items-center text-center">
                {/* Image */}
                <img
                  src={testimonials[current].image}
                  alt={testimonials[current].name}
                  className="h-24 w-24 rounded-full object-cover shadow-lg"
                />

                {/* Stars */}
                <div className="mt-6 flex items-center gap-1">
                  {[...Array(5)].map((_, index) => (
                    <Star
                      key={index}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mt-8 max-w-3xl text-2xl font-semibold leading-[2.4rem] text-slate-800 md:text-3xl md:leading-[3rem]">
                  “{testimonials[current].review}”
                </p>

                {/* User */}
                <div className="mt-10">
                  <h3 className="text-2xl font-bold text-slate-900">
                    {testimonials[current].name}
                  </h3>

                  <p className="mt-2 text-lg text-slate-500">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Navigation */}
          <div className="mt-8 flex items-center justify-center gap-4 md:hidden">
            <button
              onClick={prevSlide}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white shadow-lg"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={nextSlide}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white shadow-lg"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Dots */}
          <div className="mt-10 flex items-center justify-center gap-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  current === index
                    ? "w-10 bg-blue-600"
                    : "w-3 bg-slate-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}