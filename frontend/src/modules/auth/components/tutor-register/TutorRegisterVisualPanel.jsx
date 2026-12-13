import { Compass, MessageSquare, User } from "lucide-react";
import educatorPhoto from "../../../../assets/about/audience-teachers.jpg";

const BENEFITS = [
  {
    key: "profile",
    icon: User,
    title: "Your Professional Profile",
    description: "Present your teaching experience and qualifications.",
  },
  {
    key: "opportunities",
    icon: Compass,
    title: "Relevant Opportunities",
    description: "Explore tuition requirements that match your expertise.",
  },
  {
    key: "connections",
    icon: MessageSquare,
    title: "Meaningful Connections",
    description: "Build relationships with learners through education.",
  },
];

export default function TutorRegisterVisualPanel() {
  return (
    <div className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-4 sm:p-6">
      {/* Realistic Indian Educator Photograph */}
      <div className="overflow-hidden rounded-xl bg-white">
        <img
          src={educatorPhoto}
          alt="Indian tutor explaining lesson notes to a student in a bright modern study space"
          width={1248}
          height={832}
          loading="eager"
          decoding="async"
          className="aspect-[3/2] w-full object-cover object-center"
        />
      </div>

      {/* Compact Editorial Context */}
      <div className="mt-6">
        <h2 className="text-lg font-bold tracking-tight text-[#192B3A] sm:text-xl">
          Good teaching begins with the right connection.
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-[#65717C] sm:text-sm">
          Create your tutor profile, share your expertise, and connect with learners looking for guidance.
        </p>

        <div className="mt-5 divide-y divide-[#E6E2DA] border-t border-[#E6E2DA]">
          {BENEFITS.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.key} className="flex items-start gap-3 py-3.5 last:pb-0">
                <div
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#B9684D]"
                  aria-hidden="true"
                >
                  <IconComp size={16} strokeWidth={1.85} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold text-[#192B3A] sm:text-[13.5px]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#65717C]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
