import tutorHeroPhoto from "../../assets/about/audience-teachers.jpg";
import trustMentorshipPhoto from "../../assets/about/action-main-mentorship.jpg";
import startToday3dArt from "../../assets/becomeTutor/start-today-3d.jpg";

export const becomeTutorPageContent = {
  page: "become-tutor",
  seo: {
    title: "Become a Tutor with FastTutors | Create Your Teaching Profile",
    description:
      "Join FastTutors as a tutor. Create your teaching profile, showcase your expertise, connect with students, and explore teaching opportunities.",
    canonical: "https://fasttutors.in/become-tutor",
  },
  hero: {
    eyebrow: "TEACH WITH FASTTUTORS",
    title: "Turn your knowledge into",
    titleHighlight: "someone else's success.",
    description:
      "Connect with learners, share what you know, and build meaningful teaching opportunities with FastTutors.",
    image: tutorHeroPhoto,
    imageAlt: "Young professional tutor explaining a concept in a notebook to a student in a bright modern study room",
    primaryCta: {
      label: "Start Teaching",
      href: "/tutor-register",
      authTutorHref: "/tutor/edit-profile",
    },
    secondaryCta: {
      label: "Explore How It Works",
      href: "#how-it-works",
    },
    trustStatement: "Built for educators who want to make a difference.",
    profileBadge: {
      title: "Educator Profile",
      subtitle: "Subjects, experience & fees",
    },
    modeTag: "Home · Online · Hybrid",
  },
  earnings: {
    eyebrow: "ILLUSTRATIVE EARNINGS PLANNER",
    title: "Your Knowledge Has Value.",
    description:
      "Teach what you know, set up your teaching profile, and explore opportunities to earn through your expertise.",
    disclaimer:
      "Illustrative estimate based on your chosen fee and weekly hours. Actual earnings depend on student bookings and are not guaranteed.",
    defaultHourlyFee: 500,
    minHourlyFee: 200,
    maxHourlyFee: 2500,
    stepHourlyFee: 50,
    defaultWeeklyHours: 10,
    minWeeklyHours: 2,
    maxWeeklyHours: 35,
  },
  benefits: {
    eyebrow: "WHY TEACH WITH FASTTUTORS",
    title: "More Than Just Teaching.",
    items: [
      {
        id: "identity",
        title: "Build Your Professional Identity",
        description:
          "Create a tutor profile highlighting your subjects, qualifications, experience, and teaching approach.",
        featured: true,
      },
      {
        id: "reach",
        title: "Reach Students",
        description:
          "Make your expertise discoverable to students and parents looking for tutors.",
        featured: true,
      },
      {
        id: "showcase",
        title: "Showcase Your Expertise",
        description:
          "Highlight the subjects you teach and the class levels you support.",
      },
      {
        id: "flexible",
        title: "Flexible Teaching",
        description:
          "Communicate your online, offline home tuition, or hybrid teaching preferences.",
      },
      {
        id: "journey",
        title: "Your Teaching Journey",
        description:
          "Build your reputation through your profile and genuine student feedback where available.",
      },
      {
        id: "management",
        title: "Easy Profile Management",
        description:
          "Manage and update your subjects, availability, and fees anytime from your account.",
      },
    ],
  },
  process: {
    eyebrow: "ONBOARDING WORKFLOW",
    title: "Your Teaching Journey Starts Here.",
    subtitle: "Four simple steps to build your profile and start connecting with students.",
    steps: [
      {
        number: "01",
        key: "account",
        title: "Create Your Account",
        description: "Create your FastTutors account and get started.",
      },
      {
        number: "02",
        key: "profile",
        title: "Build Your Profile",
        description:
          "Add your photo, subjects, qualifications, experience, and teaching preferences.",
      },
      {
        number: "03",
        key: "discover",
        title: "Get Discovered",
        description: "Make your tutor profile available for students and parents to explore.",
      },
      {
        number: "04",
        key: "connect",
        title: "Connect & Teach",
        description:
          "Connect with interested students and arrange lessons through the supported platform workflow.",
      },
    ],
  },
  profilePreview: {
    eyebrow: "PROFILE PREVIEW",
    title: "Your Expertise Deserves a Great Profile.",
    description:
      "Every section of your FastTutors profile is structured around the details parents and students actually look for.",
    ctaLabel: "Build Your Profile",
    ctaHref: "/tutor-register",
    authTutorHref: "/tutor/edit-profile",
    sampleBadge: "Illustrative profile layout",
    sampleProfile: {
      name: "Sample Educator Profile",
      location: "New Delhi, Delhi",
      headline: "Mathematics & Physics Mentor · CBSE / JEE Foundation",
      subjects: ["Mathematics", "Physics", "Science"],
      qualification: "B.Tech · Mechanical Engineering",
      experience: "4 yrs experience",
      teachingModes: ["Online", "Home Tuition"],
      hourlyRate: 600,
      freeDemoClass: true,
    },
  },
  categories: {
    eyebrow: "WHO CAN TEACH",
    title: "Your Knowledge Can Inspire Someone.",
    subtitle:
      "Whether you teach academic subjects or practical skills, showcase what you know and reach learners looking for your expertise.",
    items: [
      {
        key: "school",
        title: "School Subject Teachers",
        detail: "Mathematics, Physics, Chemistry, Biology, History, Geography",
      },
      {
        key: "college",
        title: "College Students",
        detail: "Peer mentoring and primary-to-secondary academic support",
      },
      {
        key: "exams",
        title: "Competitive Exam Mentors",
        detail: "Focused concept building and problem-solving guidance",
      },
      {
        key: "languages",
        title: "Language Tutors",
        detail: "English grammar, spoken fluency, and communication skills",
      },
      {
        key: "coding",
        title: "Coding & Technology Instructors",
        detail: "Computer Science, Coding, MERN, Python, and project mentoring",
      },
      {
        key: "creative",
        title: "Music & Creative Skills Teachers",
        detail: "Guitar, Singing, Yoga, Fitness, and Photography",
      },
    ],
  },
  credibility: {
    eyebrow: "TRUST & QUALITY",
    titlePrefix: "A better teaching experience starts with ",
    titleHighlight: "trust.",
    subtitle:
      "Build your teaching presence with a professional profile and connect with learners through a more transparent learning experience.",
    image: trustMentorshipPhoto,
    imageAlt:
      "Educator guiding a student through a notebook lesson beside a laptop in a bright, sunlit study environment",
    pillars: [
      {
        key: "identity",
        title: "Professional Tutor Profiles",
        detail:
          "Present accurate qualifications, teaching experience, and a personal introduction so parents and students can evaluate your fit clearly.",
      },
      {
        key: "expertise",
        title: "Clear Subject & Teaching Info",
        detail:
          "Showcase your subjects, class levels, teaching modes, and transparent fee expectations upfront.",
      },
      {
        key: "connection",
        title: "Transparent Learning Connections",
        detail:
          "Connect directly with students looking for your expertise and strengthen credibility through authentic feedback where available.",
      },
    ],
  },
  faqs: {
    eyebrow: "FREQUENTLY ASKED QUESTIONS",
    title: "Common questions about teaching on FastTutors.",
    items: [
      {
        question: "How can I become a tutor on FastTutors?",
        answer:
          "You can register for a tutor account on the Tutor Registration page using your name, email address, phone number, and password, then verify your email with the OTP sent to you.",
      },
      {
        question: "How do I create my tutor profile?",
        answer:
          "After signing in, open Edit Profile in your Tutor Dashboard to add your headline, bio, profile photo, subjects, class levels, qualifications, experience, location, availability, and fees.",
      },
      {
        question: "Can college students become tutors?",
        answer:
          "Yes. Anyone with strong subject knowledge—including college students, school teachers, and subject specialists—can register and create a tutor profile.",
      },
      {
        question: "Can I teach online and offline?",
        answer:
          "Yes. FastTutors supports Online, Offline (home tuition), and Hybrid teaching modes, which you can select in your profile's Teaching Info settings.",
      },
      {
        question: "Can I choose my teaching fee?",
        answer:
          "Yes. You set your own hourly and monthly tuition rates in the Pricing section of your tutor profile, and you can also indicate whether you offer a free demo class.",
      },
      {
        question: "How can students discover my profile?",
        answer:
          "Once your profile is active, parents and students can discover it through the Find Tutors directory by searching or filtering by subject, city, teaching mode, and rate.",
      },
      {
        question: "Do I need previous teaching experience?",
        answer:
          "Prior formal experience is optional. You can list 0 or more years of experience and highlight your academic qualifications and subject strengths instead.",
      },
      {
        question: "How do I update my tutor profile?",
        answer:
          "You can update any part of your profile—including subjects, pricing, location, availability, and profile photo—at any time from the Edit Tutor Profile page in your dashboard.",
      },
    ],
  },
  cta: {
    eyebrow: "YOUR TEACHING JOURNEY BEGINS",
    titlePrefix: "Start today. ",
    titleHighlight: "Inspire someone tomorrow.",
    description:
      "Your knowledge has the power to make a difference. Take the first step towards building your teaching journey with FastTutors.",
    image: startToday3dArt,
    imageAlt:
      "3D educational illustration showing an open hardcover book beneath a graduation cap, warm knowledge bulb, stacked books, pencil, and geometric shapes",
    primaryCta: {
      label: "Start Teaching",
      href: "/tutor-register",
      authTutorHref: "/tutor/edit-profile",
    },
    secondaryCta: {
      label: "Explore Tutors",
      href: "/find-tutors",
    },
  },
};
