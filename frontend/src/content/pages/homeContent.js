import parentsPhoto from "../../assets/about/audience-parents.jpg";
import teachersPhoto from "../../assets/about/audience-teachers.jpg";
import mainMentorshipPhoto from "../../assets/about/action-main-mentorship.jpg";
import parentChildPhoto from "../../assets/about/action-parent-child.jpg";
import studentDeskPhoto from "../../assets/home/home-student-desk.jpg";
import missionLearningPhoto from "../../assets/about/mission-learning.jpg";

export const homePageContent = {
  page: "home",
  seo: {
    title: "FastTutors | Find the Right Tutor & Teaching Opportunities",
    description:
      "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
    canonical: "https://fasttutors.in/",
  },
  sections: [
    {
      id: "home-hero",
      type: "hero-discovery",
      enabled: true,
      order: 1,
      theme: "light",
      content: {
        eyebrow: "FastTutors Platform",
        title: "Find the right guidance.",
        titleHighlight: "Unlock every possibility.",
        description:
          "Discover learning support that fits your goals and connect with educators who inspire growth.",
        primaryCta: {
          label: "Find a Tutor",
          href: "/find-tutors",
        },
        secondaryCta: {
          label: "Become a Tutor",
          href: "/become-tutor",
        },
        searchPlaceholder: "Search by subject, class, or city...",
        filterSubjects: ["All", "Maths", "Physics", "English", "Coding", "Chemistry", "Biology"],
      },
    },
    {
      id: "home-subjects",
      type: "subject-discovery",
      enabled: true,
      order: 2,
      theme: "white",
      content: {
        eyebrow: "Subjects",
        title: "Explore learning across disciplines.",
        viewAllLabel: "Browse all tutors",
        viewAllHref: "/find-tutors",
        subjects: [
          { name: "Mathematics", slug: "maths", subtitle: "Algebra, Calculus & Boards" },
          { name: "Physics", slug: "physics", subtitle: "Mechanics, Optics & Numericals" },
          { name: "Chemistry", slug: "chemistry", subtitle: "Organic, Physical & Lab Prep" },
          { name: "Biology", slug: "biology", subtitle: "Life Sciences & Medical Prep" },
          { name: "English", slug: "english", subtitle: "Grammar, Writing & Fluency" },
          { name: "Computer Science", slug: "computer", subtitle: "Programming & Foundations" },
          { name: "History", slug: "history", subtitle: "Modern, World & Civics" },
          { name: "Geography", slug: "geography", subtitle: "Physical & Human Geography" },
        ],
      },
    },
    {
      id: "home-parents",
      type: "parent-showcase",
      enabled: true,
      order: 3,
      theme: "subtle",
      content: {
        eyebrow: "For Parents",
        title: "More than finding a tutor. Finding the right fit.",
        description:
          "Explore educator profiles, review subjects and rates upfront, and choose personal one-to-one support built around your child.",
        image: parentsPhoto,
        imageAlt: "Indian parent supporting their child while studying at home",
        primaryCta: {
          label: "Find a Tutor",
          href: "/find-tutors",
        },
        secondaryCta: {
          label: "Post a Tuition",
          href: "/post-tuition",
        },
      },
    },
    {
      id: "home-teachers",
      type: "teacher-showcase",
      enabled: true,
      order: 4,
      theme: "dark",
      content: {
        eyebrow: "For Educators",
        title: "Great teachers deserve great opportunities.",
        description:
          "Bring your expertise to learners looking for the right guidance.",
        image: teachersPhoto,
        imageAlt: "Educator explaining a concept clearly to an attentive student",
        highlights: [
          {
            title: "Structured Educator Profiles",
            detail: "Present your subjects, qualifications, experience, and preferred teaching modes.",
          },
          {
            title: "Direct Tuition Enquiries",
            detail: "Browse real student requirements in your city and apply with clarity.",
          },
          {
            title: "Home & Online Flexibility",
            detail: "Connect with learners near you or teach one-to-one online.",
          },
        ],
        primaryCta: {
          label: "Become a Tutor",
          href: "/become-tutor",
        },
        secondaryCta: {
          label: "Browse Tuition Requests",
          href: "/recent-tuitions",
        },
      },
    },
    {
      id: "home-process",
      type: "how-it-works",
      enabled: true,
      order: 5,
      theme: "white",
      content: {
        eyebrow: "How It Works",
        title: "Learning, made simpler.",
        subtitle: "Four clear steps from finding support to lasting progress.",
        steps: [
          {
            number: "01",
            key: "discover",
            title: "Discover",
            description: "Explore the right learning opportunities.",
          },
          {
            number: "02",
            key: "connect",
            title: "Connect",
            description: "Bring students and educators together.",
          },
          {
            number: "03",
            key: "learn",
            title: "Learn",
            description: "Make learning more meaningful.",
          },
          {
            number: "04",
            key: "grow",
            title: "Grow",
            description: "Celebrate progress and new possibilities.",
          },
        ],
      },
    },
    {
      id: "home-features",
      type: "feature-showcase",
      enabled: true,
      order: 6,
      theme: "subtle",
      content: {
        eyebrow: "Product",
        title: "Designed for clarity at every step.",
        tabs: [
          {
            id: "discovery",
            label: "Tutor Discovery",
            title: "Search with precision.",
            description:
              "Filter educators by subject, grade level, city, and home or online availability—without endless phone calls.",
            ctaLabel: "Explore Tutor Directory",
            ctaHref: "/find-tutors",
            metricsLabel: "Available Filters",
            items: ["Subject & Class Level", "City & Area Search", "Home, Online & Hybrid"],
          },
          {
            id: "tuition-post",
            label: "Post Tuition",
            title: "Share your requirement once.",
            description:
              "Describe your child's learning goals in a guided form and manage incoming tutor interest from your Parent Dashboard.",
            ctaLabel: "Post a Tuition",
            ctaHref: "/post-tuition",
            metricsLabel: "Parent Workflow",
            items: ["Guided Requirement Form", "Parent Dashboard Tracking", "Direct Contact Unlock"],
          },
          {
            id: "educator-leads",
            label: "Educator Workflow",
            title: "Built for serious teachers.",
            description:
              "Receive tuition alerts aligned with your subjects and city, and manage applications seamlessly with FastCoins.",
            ctaLabel: "View Recent Tuitions",
            ctaHref: "/recent-tuitions",
            metricsLabel: "Tutor Tools",
            items: ["City & Subject Alerts", "FastCoins Application Flow", "Applied Tuitions History"],
          },
        ],
      },
    },
    {
      id: "home-gallery",
      type: "learning-gallery",
      enabled: true,
      order: 7,
      theme: "white",
      content: {
        eyebrow: "In Practice",
        title: "Real moments of clarity and progress.",
        photos: [
          {
            src: mainMentorshipPhoto,
            alt: "Tutor and student collaborating over a notebook in a sunlit study room",
            caption: "One-to-one mentorship built around individual pace.",
          },
          {
            src: parentChildPhoto,
            alt: "Parent and child practicing lessons together at a home table",
            caption: "Reassurance for parents at every milestone.",
          },
          {
            src: studentDeskPhoto,
            alt: "Student studying independently with a laptop and notebook",
            caption: "Focused study habits that carry forward.",
          },
        ],
      },
    },
    {
      id: "home-cta",
      type: "final-cta",
      enabled: true,
      order: 8,
      theme: "navy",
      content: {
        eyebrow: "READY TO GET STARTED?",
        title: "Your next great learning connection starts here.",
        description:
          "Find the right learning support or turn your teaching experience into something meaningful.",
        image: missionLearningPhoto,
        imageAlt: "Tutor and student engaged in a focused one-to-one mentoring session",
        primaryCta: {
          label: "Find a Tutor",
          href: "/find-tutors",
        },
        secondaryCta: {
          label: "Become a Tutor",
          href: "/become-tutor",
        },
      },
    },
  ],
};
