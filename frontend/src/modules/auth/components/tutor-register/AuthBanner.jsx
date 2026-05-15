import { GraduationCap,} from "lucide-react";
  
  import StatsCard from "./StatsCard";
  
  export default function AuthBanner() {
    return (
      <div className="
        hidden
        lg:flex
        relative
        bg-gradient-to-br
        from-black
        via-slate-950
        to-zinc-900
        p-12
        text-white
        flex-col
        justify-between
        overflow-hidden
      ">
  
        {/* GLOW */}
  
        <div className="
          absolute
          top-0
          right-0
          w-[450px]
          h-[450px]
          bg-gray-900
          rounded-full
          blur-3xl
        " />
  
        {/* CONTENT */}
  
        <div className="relative z-10">
  
          <div className="
            flex
            items-center
            gap-4
            mb-12
          ">
  
            <div className="
              bg-white/10
              p-4
              rounded-3xl
            ">
              <GraduationCap size={34} />
            </div>
  
            <div>
              <h1 className="
                text-4xl
                font-black
              ">
                FastTutors
              </h1>
  
              <p className="
                text-slate-300
                mt-1
              ">
                India’s Premium Tutor Network
              </p>
            </div>
          </div>
  
          <h2 className="
            text-6xl
            font-black
            leading-[1.05]
            mb-8
          ">
            Teach.
            <br />
            Inspire.
            <br />
            Earn More.
          </h2>
  
          <p className="
            text-lg
            text-slate-300
          ">
            Join thousands of verified tutors
            teaching online and offline.
          </p>
        </div>
  
        {/* STATS */}
  
        <div className="
          relative
          z-10
          grid
          grid-cols-3
          gap-4
        ">
  
          <StatsCard
            title="15K+"
            subtitle="Students"
          />
  
          <StatsCard
            title="2K+"
            subtitle="Tutors"
          />
  
          <StatsCard
            title="₹50L+"
            subtitle="Earnings"
          />
        </div>
      </div>
    );
  }