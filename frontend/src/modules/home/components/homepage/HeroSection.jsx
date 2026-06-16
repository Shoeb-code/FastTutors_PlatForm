import {
    ChevronRight,
    Sigma,
    Dumbbell,
    Atom,
    Guitar,
    Mic2,
    Languages,
    Flower2,
    Dna,
    BookOpen,
    Code2,
    Calculator,
    Globe,
    Music2,
    Camera,
    PenTool,
    Laptop2,
    BrainCircuit,
    Search,
  } from "lucide-react";

  import { useRef } from "react";
  import { useNavigate } from "react-router-dom";

  const categories = [
    {
      name: "English",
      icon: Languages,
    },
    {
      name: "Maths",
      icon: Sigma,
    },
    {
      name: "Physics",
      icon: Atom,
    },
    {
      name: "Biology",
      icon: Dna,
    },
    {
      name: "Coding",
      icon: Code2,
    },
    {
      name: "Chemistry",
      icon: Calculator,
    },
    {
      name: "Guitar",
      icon: Guitar,
    },
    {
      name: "Singing",
      icon: Mic2,
    },
    {
      name: "Yoga",
      icon: Flower2,
    },
    {
      name: "Fitness",
      icon: Dumbbell,
    },
    {
      name: "Design",
      icon: PenTool,
    },
    {
      name: "Photography",
      icon: Camera,
    },
    {
      name: "Computer",
      icon: Laptop2,
    },
    {
      name: "Geography",
      icon: Globe,
    },
    {
      name: "Music",
      icon: Music2,
    },
    {
      name: "Science",
      icon: BrainCircuit,
    },
    {
      name: "History",
      icon: BookOpen,
    },
  ];
  
  export default function HeroSection() {
    const navigate = useNavigate();

    const sliderRef = useRef(null);

const scrollRight = () => {
  if (sliderRef.current) {
    sliderRef.current.scrollBy({
      left: 350,
      behavior: "smooth",
    });
  }
};


    return (
      <section className="relative overflow-hidden bg-gradient-to-b from-[#83bfe8] to-[#abdae8] px-4 pb-24 pt-10 md:px-6 md:pt-16">
        {/* Background Blur */}
        <div className="absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full blur-3xl" />
  
        <div className="relative mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-5xl font-black leading-none tracking-tight text-black md:text-7xl md:leading-[0.95]">
              Find your
              <br />
              perfect teacher
            </h1>
  
            <p className="mx-auto mt-6 max-w-2xl text-base font-medium leading-relaxed text-slate-600 md:text-lg">
              Discover expert tutors for academics, music, fitness,
              languages, and more — all in one premium learning
              platform.
            </p>
          </div>
  
          {/* Search Box */}
          <div className="mx-auto mt-12 max-w-5xl">
            <div className="flex flex-col gap-4 rounded-[2rem] border border-white/70 bg-white/80 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.06)] backdrop-blur-2xl md:flex-row md:items-center">
              {/* Input */}
              <div className="flex h-16 flex-1 items-center gap-4 rounded-2xl bg-[#fafafa] px-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ffefef]">
                  <Search
                    size={20}
                    className="text-[#ff6464]"
                  />
                </div>
  
                <input
                  type="text"
                  placeholder='Try "Philosophy"'
                  className="w-full bg-transparent text-lg font-semibold text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
  
              {/* Search Button */}
              <button className="h-16 rounded-2xl bg-[#ff6464] px-10 text-lg font-bold text-white shadow-lg shadow-red-200 transition-all duration-300 hover:scale-[1.02] hover:bg-[#ff5757]">
                Search
              </button>
            </div>
          </div>
  
          {/* Categories */}
          {/* Categories */}
<div className="relative mx-auto mt-14 max-w-7xl">
  <div className="rounded-[2.5rem] border border-white/50 bg-white/50 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.06)] backdrop-blur-3xl">
    
    {/* Scroll Container */}
    <div
      ref={sliderRef}
      className="scrollbar-hide flex gap-5 overflow-x-auto pr-24"
    >
      {categories.map((item) => {
        const Icon = item.icon;

        return (
          <button
          key={item.name}
          onClick={() =>
            navigate(
              `/subject/${item.name}`
            )
          }
          className="group flex min-w-[120px] flex-shrink-0 flex-col items-center gap-3 rounded-3xl p-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white/80 hover:shadow-xl"
        >
            {/* Icon */}
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm transition-all duration-300 group-hover:shadow-md">
              <Icon
                size={30}
                className="text-slate-800"
              />
            </div>

            {/* Name */}
            <span className="text-sm font-semibold text-slate-700">
              {item.name}
            </span>
          </button>
        );
      })}
    </div>

    {/* Arrow */}
    <button
      onClick={scrollRight}
      className="absolute right-7 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
    >
      <ChevronRight
        size={28}
        className="text-slate-800"
      />
    </button>
  </div>
</div>
        </div>
      </section>
    );
  }