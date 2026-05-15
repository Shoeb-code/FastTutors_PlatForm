import {
    ArrowUpRight,
    MapPin,
  } from "lucide-react";
  
  const cities = [
    {
      name: "Delhi",
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=400",
    },
  
    {
      name: "Mumbai",
      image:
        "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?q=80&w=400",
    },
  
    {
      name: "Bengaluru",
      image:
        "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?q=80&w=400",
    },
  
    {
      name: "Hyderabad",
      image:
        "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=400",
    },
  
    {
      name: "Pune",
      image:
        "https://images.unsplash.com/photo-1627894483216-2138af692e32?q=80&w=400",
    },
  
    {
      name: "Jaipur",
      image:
        "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=400",
    },
  
    {
      name: "Kolkata",
      image:
        "https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=400",
    },
  
    {
      name: "Ahmedabad",
      image:
        "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=400",
    },
  ];
  
  export default function CitiesSection() {
    return (
      <section className="relative overflow-hidden bg-[#fafafa] px-4 py-28 md:px-6">
        
        {/* Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_30%),radial-gradient(circle_at_bottom_right,#fff7ed,transparent_30%)]" />
  
        <div className="relative mx-auto max-w-7xl">
          
          {/* Header */}
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">
                <MapPin
                  size={16}
                  className="text-orange-500"
                />
  
                <span className="text-sm font-semibold text-slate-600">
                  Available Across India
                </span>
              </div>
  
              <h2 className="mt-6 text-5xl font-black tracking-tight text-slate-900 md:text-6xl">
                Find tutors in
                <br />
                your city
              </h2>
            </div>
  
            <p className="max-w-md text-lg leading-relaxed text-slate-500">
              Explore verified tutors across major cities and
              connect with expert mentors near you.
            </p>
          </div>
  
          {/* Cities Grid */}
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((city, index) => (
              <button
                key={city.name}
                className="group relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.05)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                
                {/* Gradient Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-transparent to-blue-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
  
                {/* Content */}
                <div className="relative flex items-center justify-between">
                  
                  {/* Left */}
                  <div className="flex items-center gap-4">
                    
                    {/* Image */}
                    <div className="relative">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-300 to-blue-300 opacity-30 blur-lg" />
  
                      <img
                        src={city.image}
                        alt={city.name}
                        className="relative h-16 w-16 rounded-2xl object-cover shadow-lg ring-4 ring-white"
                      />
                    </div>
  
                    {/* Name */}
                    <div>
                      <h3 className="text-xl font-black text-slate-900">
                        {city.name}
                      </h3>
  
                      <p className="mt-1 text-sm font-medium text-slate-500">
                        2,000+ Tutors
                      </p>
                    </div>
                  </div>
  
                  {/* Arrow */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 group-hover:bg-slate-900">
                    <ArrowUpRight
                      size={20}
                      className="text-slate-700 transition-all duration-300 group-hover:text-white"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }