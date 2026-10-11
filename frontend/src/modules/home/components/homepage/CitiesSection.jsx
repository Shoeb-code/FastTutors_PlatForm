import { ArrowUpRight, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const cities = [
  {
    name: "Delhi",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=400",
  },
  {
    name: "Mumbai",
    image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=400",
  },
  {
    name: "Bengaluru",
    image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=400",
  },
  {
    name: "Hyderabad",
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=400",
  },
  {
    name: "Pune",
    image: "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=400",
  },
  {
    name: "Jaipur",
    image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=400",
  },
  {
    name: "Kolkata",
    image: "https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=400",
  },
  {
    name: "Ahmedabad",
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=400",
  },
];

export default function CitiesSection() {
  const navigate = useNavigate();

  const handleCityClick = (cityName) => {
    navigate(`/tutors/city/${encodeURIComponent(cityName.toLowerCase())}`);
  };

  return (
    <section className="relative overflow-hidden bg-[#fafafa] px-4 py-16 sm:py-24 md:px-6">
      
      {/* Background Lighting Art Asset */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_35%),radial-gradient(circle_at_bottom_right,#fff7ed,transparent_35%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl">
        
        {/* Header Layout Stack */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-sm">
              <MapPin size={14} className="text-orange-500" />
              <span className="text-[12px] font-semibold tracking-[0.06em] text-slate-600 uppercase">
                Available Across India
              </span>
            </div>

            <h2 className="mt-4 text-[24px] sm:text-[28px] lg:text-[32px] font-bold tracking-[-0.02em] text-slate-900 leading-[1.25]">
              Find tutors in your city
            </h2>
          </div>

          <p className="max-w-md text-[16px] font-normal leading-[1.6] text-slate-600 md:mt-6">
            Explore verified tutors across major cities and connect with expert mentors near you.
          </p>
        </div>

        {/* 
          Cities Layout Container 
        */}
        <div className="mt-10 sm:mt-16 -mx-4 flex gap-4 overflow-x-auto px-4 pb-6 snap-x snap-mandatory hide-scrollbar sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-4">
          {cities.map((city) => (
            <button
              key={city.name}
              onClick={() => handleCityClick(city.name)}
              className="group relative w-[85%] sm:w-full flex-shrink-0 snap-center overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/70 bg-white/70 p-4 sm:p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)] backdrop-blur-xl transition-all duration-300 md:hover:-translate-y-1.5 md:hover:shadow-2xl"
            >
              {/* Gradient Interactive Hover Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50/60 via-transparent to-blue-50/60 opacity-0 transition-opacity duration-300 md:group-hover:opacity-100" />

              {/* Card Functional Content Flex Layout */}
              <div className="relative flex items-center justify-between gap-3">
                
                {/* Profile/Identity Segment */}
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* Miniature Image Frame Wrapper */}
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-orange-300 to-blue-300 opacity-20 blur-md" />
                    <img
                      src={city.image}
                      alt={city.name}
                      className="relative h-14 w-14 sm:h-16 sm:w-16 rounded-xl sm:rounded-2xl object-cover shadow-md ring-2 sm:ring-4 ring-white"
                    />
                  </div>

                  {/* Context Metadata Text Stack */}
                  <div className="text-left">
                    <h3 className="text-[18px] sm:text-[20px] font-semibold text-slate-900 leading-tight">
                      {city.name}
                    </h3>
                    <p className="mt-0.5 sm:mt-1 text-[13px] sm:text-[14px] font-medium text-slate-500">
                      Explore Tutors →
                    </p>
                  </div>
                </div>

                {/* Call-to-Action Indicator Link Arrow */}
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 flex-shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 md:group-hover:bg-slate-900">
                  <ArrowUpRight
                    size={16}
                    className="text-slate-700 transition-all duration-300 md:group-hover:text-white"
                  />
                </div>

              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Tailwind Utility Injectable Style Tag for custom horizontal scrollbar hiding */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}