import {
  User,
  BookOpen,
  GraduationCap,
  Briefcase,
  Clock,
} from "lucide-react";

const tabs = [
  {
    id: "about",
    label: "About",
    icon: User,
  },
  {
    id: "teaching",
    label: "Teaching",
    icon: BookOpen,
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
  },
  {
    id: "experience",
    label: "Experience",
    icon: Briefcase,
  },
  {
    id: "availability",
    label: "Availability",
    icon: Clock,
  },
];

export default function TutorTabs({ activeTab, setActiveTab }) {
  return (
    <div className="w-full overflow-x-auto rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white/95 p-2 shadow-xs backdrop-blur-md">
      <div className="flex w-full min-w-max sm:min-w-0 items-center justify-between gap-1.5 sm:gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl sm:rounded-2xl px-3 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-bold transition-all duration-200 ${
                isActive
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100/80 hover:text-slate-900"
              }`}
            >
              <Icon size={17} className={isActive ? "text-indigo-400" : "text-slate-400"} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}