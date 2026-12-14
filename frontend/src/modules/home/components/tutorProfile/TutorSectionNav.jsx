import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "subjects", label: "Subjects" },
  { id: "qualifications", label: "Qualifications" },
  { id: "experience", label: "Experience" },
  { id: "preferences", label: "Teaching Preferences" },
  { id: "reviews", label: "Reviews" },
];

export default function TutorSectionNav() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleScrollTo = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="sticky top-[68px] z-20 border-b border-[#E6E2DA] bg-white/95 backdrop-blur-xs">
      <div className="profile-page-container">
        <nav
          aria-label="Tutor profile sections"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-3"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleScrollTo(item.id)}
                className={`min-h-[38px] shrink-0 rounded-xl px-4 py-1.5 text-xs font-semibold transition-colors sm:text-[13px] cursor-pointer ${
                  isActive
                    ? "bg-[#192B3A] text-white"
                    : "text-[#65717C] hover:bg-[#F7F5F0] hover:text-[#192B3A]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
