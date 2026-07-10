import {
  User,
  BookOpen,
  GraduationCap,
  Briefcase,
  Clock3,
  Star,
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
    icon: Clock3,
  },
  {
    id: "reviews",
    label: "Reviews",
    icon: Star,
  },
];

export default function TutorTabs({
  activeTab,
  setActiveTab,
}) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">

      <div className="flex min-w-max gap-2 p-3">

        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold transition ${
                activeTab === tab.id
                  ? "bg-black text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Icon size={18} />
              {tab.label}
            </button>
          );
        })}

      </div>

    </div>
  );
}