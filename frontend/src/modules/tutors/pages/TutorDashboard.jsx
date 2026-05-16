// src/modules/tutors/pages/TutorDashboard.jsx

import TutorStats from "../components/tutorDashboard/TutorStats.jsx";
import TutorProfileSidebar from "../components/tutorDashboard/TutorProfileSidebar.jsx";
import TutorHeroCard from "../components/tutorDashboard/TutorHeroCard.jsx";
import TutorPersonalInfo from "../components/tutorDashboard/TutorPersonalInfo.jsx";
import TutorEducation from "../components/tutorDashboard/TutorEducation.jsx";
import TutorTeachingProfile from "../components/tutorDashboard/TutorTeachingProfile.jsx";

export default function TutorDashboard() {
  const tutor = {
    name: "Shoeb Khan",
    role: "Mathematics Tutor",
    email: "shoeb@gmail.com",
    phone: "9536969183",

    avatar:
      "https://ui-avatars.com/api/?name=Shoeb+Khan&background=2563eb&color=fff",

    address:
      "Jamia Nagar, Delhi",

    about:
      "Passionate tutor helping students master mathematics and science through personalized mentoring and practical learning approaches.",

    fastCoins: 1250,

    profileCompletion: 82,

    experience:
      "3 Years",

    teachingMode:
      "Online + Offline",

    highestQualification:
      "B.Tech Mechanical",

    languages: [
      "English",
      "Hindi",
    ],

    subjects: [
      "Mathematics",
      "Physics",
      "Science",
    ],

    education: [
      {
        degree:
          "B.Tech Mechanical",
        institute:
          "Jamia Millia Islamia",
        year:
          "2026",
      },
    ],

    stats: {
      students: 128,
      classes: 342,
      rating: 4.9,
      earnings: 24500,
    },
  };

  return (
    <div className="min-h-screen bg-[#f6f8fc]">
      <div className="mx-auto max-w-[1500px] p-4 md:p-6 lg:p-8">

        {/* HERO */}
        <TutorHeroCard
          tutor={tutor}
        />

        {/* MAIN GRID */}
        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-12">

          {/* LEFT SIDEBAR */}
          <aside className="xl:col-span-3">
            <div className="sticky top-6">
              <TutorProfileSidebar
                tutor={tutor}
              />
            </div>
          </aside>

          {/* RIGHT CONTENT */}
          <main className="space-y-8 xl:col-span-9">

            {/* STATS */}
            <TutorStats
              tutor={tutor}
            />

            {/* PROFILE INFO */}
            <section className="grid grid-cols-1 gap-8 2xl:grid-cols-12">

              {/* PERSONAL INFO */}
              <div className="2xl:col-span-7">
                <TutorPersonalInfo
                  tutor={tutor}
                />
              </div>

              {/* TEACHING PROFILE */}
              <div className="2xl:col-span-5">
                <TutorTeachingProfile
                  tutor={tutor}
                />
              </div>
            </section>

            {/* EDUCATION */}
            <TutorEducation
              tutor={tutor}
            />
          </main>
        </div>
      </div>
    </div>
  );
}