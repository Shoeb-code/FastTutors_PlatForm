import {
  Search,
  MapPin,
  FilePlus2,
  Bookmark,
  GraduationCap,
  BookOpen,
  UserPlus,
} from "lucide-react";

export const PUBLIC_MEGA_MENUS = {
  findTutors: {
    id: "find-tutors",
    label: "Find Tutors",
    items: [
      {
        title: "Browse All Tutors",
        description: "Search verified home and online tutors by subject and class.",
        to: "/find-tutors",
        icon: Search,
      },
      {
        title: "Tutors by City",
        description: "Discover local tutors available in your city and neighborhood.",
        to: "/tutors/city",
        icon: MapPin,
      },
      {
        title: "Post a Tuition",
        description: "Share your learning requirements and let qualified tutors apply.",
        to: "/post-tuition",
        icon: FilePlus2,
      },
      {
        title: "Shortlisted Tutors",
        description: "Review tutors you have saved for comparison.",
        to: "/cart",
        icon: Bookmark,
      },
    ],
  },
  forTutors: {
    id: "for-tutors",
    label: "For Tutors",
    items: [
      {
        title: "Become a Tutor",
        description: "Learn how FastTutors connects you with students nearby and online.",
        to: "/become-tutor",
        icon: GraduationCap,
      },
      {
        title: "Tuition Requests",
        description: "Browse active tuition enquiries posted by parents and students.",
        to: "/recent-tuitions",
        icon: BookOpen,
      },
      {
        title: "Tutor Registration",
        description: "Create your tutor profile and start receiving tuition leads.",
        to: "/tutor-register",
        icon: UserPlus,
      },
    ],
  },
};

export const PUBLIC_DIRECT_LINKS = [
  { name: "Pricing", path: "/pricing" },
  { name: "About", path: "/about" },
];

const TUTOR_ACCOUNT_SUBPATHS = [
  "/tutors/applied-tuitions",
  "/tutors/fastcoins",
];

export function isPublicMenuActive(menuId, pathname = "") {
  if (!pathname) return false;

  if (menuId === "find-tutors") {
    if (
      pathname.startsWith("/find-tutors") ||
      pathname.startsWith("/tutors/city") ||
      pathname.startsWith("/subject/") ||
      pathname === "/post-tuition" ||
      pathname === "/cart"
    ) {
      return true;
    }

    // Match public tutor profile pages (/tutors/:id) while excluding tutor account pages
    if (
      pathname.startsWith("/tutors/") &&
      !TUTOR_ACCOUNT_SUBPATHS.some((sub) => pathname.startsWith(sub))
    ) {
      return true;
    }

    return false;
  }

  if (menuId === "for-tutors") {
    return (
      pathname.startsWith("/become-tutor") ||
      pathname.startsWith("/recent-tuitions") ||
      pathname.startsWith("/tuition/") ||
      pathname.startsWith("/tutor-register")
    );
  }

  return false;
}
