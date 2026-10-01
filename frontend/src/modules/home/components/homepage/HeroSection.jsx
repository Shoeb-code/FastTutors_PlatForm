import {
  ChevronRight, Sigma, Dumbbell, Atom, Guitar, Mic2, Languages, Flower2,
  Dna, BookOpen, Code2, Calculator, Globe, Music2, Camera,
  PenTool, Laptop2, BrainCircuit, Search,
} from "lucide-react";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "English", icon: Languages },
  { name: "Maths", icon: Sigma },
  { name: "Physics", icon: Atom },
  { name: "Biology", icon: Dna },
  { name: "Coding", icon: Code2 },
  { name: "Chemistry", icon: Calculator },
  { name: "Guitar", icon: Guitar },
  { name: "Singing", icon: Mic2 },
  { name: "Yoga", icon: Flower2 },
  { name: "Fitness", icon: Dumbbell },
  { name: "Design", icon: PenTool },
  { name: "Photography", icon: Camera },
  { name: "Computer", icon: Laptop2 },
  { name: "Geography", icon: Globe },
  { name: "Music", icon: Music2 },
  { name: "Science", icon: BrainCircuit },
  { name: "History", icon: BookOpen },
];

export default function HeroSection() {
  const navigate = useNavigate();
  const sliderRef = useRef(null);

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: 280,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#83bfe8] to-[#abdae8] px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-16">
      {/* Background Blur Sparkle */}
      <div className="absolute left-1/2 top-40 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] -translate-x-1/2 rounded-full bg-white/20 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-7xl  leading-[1.05] md:leading-[0.95] tracking-tight text-slate-900">
            Find your
            <br />
            <span  className="text-amber-600">perfect Tuition</span>
          </h1>

          <p className="mx-auto mt-4 sm:mt-6 max-w-xl sm:max-w-2xl text-sm sm:text-base md:text-lg font-medium leading-relaxed text-slate-700/95 px-2">
            Discover expert tutors for academics, music, fitness,
            languages, and more — all in one premium learning platform.
          </p>
        </div>

        {/* Search Box */}
        <div className="mx-auto mt-8 sm:mt-12 max-w-3xl">
          <div className="flex flex-col gap-3 rounded-2xl sm:rounded-[2rem] border border-white/60 bg-white/75 p-3 sm:p-4 shadow-[0_20px_50px_rgba(15,23,42,0.08)] backdrop-blur-xl md:flex-row md:items-center">
            {/* Input Element wrapper */}
            <div className="flex h-12 sm:h-16 flex-1 items-center gap-3 rounded-xl sm:rounded-2xl bg-[#fafafa]/90 px-4">
              <div className="flex h-8 w-8 sm:h-11 sm:w-11 items-center justify-center rounded-lg sm:rounded-xl bg-red-50">
                <Search size={18} className="text-[#ff6464]" />
              </div>

              <input
                type="text"
                placeholder="Search subjects like Maths, Coding..."
                className="w-full bg-transparent text-sm sm:text-base md:text-lg font-semibold text-slate-900 outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Search Button */}
            <button className="h-12 sm:h-16 rounded-xl sm:rounded-2xl bg-[#0a296b] px-8 text-sm sm:text-lg font-bold text-white shadow-md transition-all duration-200 active:scale-[0.99] hover:bg-[#1e427b]">
              Search
            </button>
          </div>
        </div>

        {/* Categories Carousel */}
        <div className="relative mx-auto mt-10 sm:mt-14 max-w-7xl">
          {/* Subtle Right Edge Fade Mask Effect exclusively for mobile viewport view indication */}
          <div className="relative rounded-2xl sm:rounded-[2.5rem] border border-white/40 bg-white/40 p-3 sm:p-5 shadow-[0_20px_60px_rgba(0,0,0,0.04)] backdrop-blur-2xl overflow-hidden after:absolute after:right-0 after:top-0 after:bottom-0 after:w-12 after:bg-gradient-to-l after:from-white/20 after:to-transparent after:pointer-events-none md:after:hidden">
            
            {/* Scroll Container */}
            <div
              ref={sliderRef}
              className="flex gap-3 sm:gap-5 overflow-x-auto overflow-y-hidden pr-4 sm:pr-24 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {categories.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    key={item.name}
                    onClick={() => navigate(`/subject/${item.name.toLowerCase()}`)}
                    className="group flex min-w-[84px] sm:min-w-[120px] flex-shrink-0 flex-col items-center gap-2 sm:gap-3 rounded-xl sm:rounded-3xl p-2 sm:p-3 transition-all duration-200 hover:bg-white/60 active:scale-95"
                  >
                    {/* Icon Base */}
                    <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-white shadow-sm transition-all duration-200 group-hover:shadow-md">
                      <Icon className="w-5 h-5 sm:w-[30px] sm:h-[30px] text-slate-800" />
                    </div>

                    {/* Name */}
                    <span className="text-xs sm:text-sm font-semibold text-slate-700 tracking-tight">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Floating Right Arrow Button - Scaled down & Hidden elegantly on mobile layout */}
            <button
              onClick={scrollRight}
              className="hidden md:flex absolute right-5 top-1/2 h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-white shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
            >
              <ChevronRight size={22} className="text-slate-800" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}