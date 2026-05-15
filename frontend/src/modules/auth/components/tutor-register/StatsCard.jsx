export default function StatsCard({
    title,
    subtitle,
  }) {
    return (
      <div className="
        bg-white/5
        border
        border-white/10
        rounded-3xl
        p-6
      ">
  
        <h3 className="
          text-4xl
          font-black
        ">
          {title}
        </h3>
  
        <p className="
          text-slate-300
          text-sm
          mt-2
        ">
          {subtitle}
        </p>
      </div>
    );
  }