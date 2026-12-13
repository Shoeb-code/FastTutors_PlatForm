const SITE_URL = "https://fasttutors.in";

export const DEFAULT_SEO = {
  title: "FastTutors | Find the Right Tutor & Teaching Opportunities",
  description:
    "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
  robots: "index, follow",
  canonical: `${SITE_URL}/`,
};

export const ROUTE_SEO = {
  "/": {
    title: "FastTutors | Find the Right Tutor & Teaching Opportunities",
    description:
      "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
    robots: "index, follow",
  },
  "/find-tutors": {
    title: "Find Tutors Online | Discover Expert Tutors | FastTutors",
    description:
      "Discover tutors on FastTutors. Explore teaching expertise and find learning support that matches your subject and educational goals.",
    robots: "index, follow",
  },
  "/tutors/city": {
    title: "Find Tutors by City in India | FastTutors",
    description:
      "Explore tutors by city on FastTutors. Discover tutor profiles, subjects, teaching experience, and learning options in your preferred location.",
    robots: "index, follow",
  },
  "/tutors-by-city": {
    title: "Find Tutors by City in India | FastTutors",
    description:
      "Explore tutors by city on FastTutors. Discover tutor profiles, subjects, teaching experience, and learning options in your preferred location.",
    robots: "index, follow",
  },
  "/cities": {
    title: "Find Tutors by City in India | FastTutors",
    description:
      "Explore tutors by city on FastTutors. Discover tutor profiles, subjects, teaching experience, and learning options in your preferred location.",
    robots: "index, follow",
  },
  "/recent-tuitions": {
    title: "Recent Tuition Requirements in India | FastTutors",
    description:
      "Explore recent tuition requirements on FastTutors. Discover teaching opportunities by subject, class, location, and teaching mode.",
    robots: "index, follow",
  },
  "/post-tuition": {
    title: "Post a Tuition Requirement — Hire a Tutor | FastTutors",
    description:
      "Post your tuition requirement on FastTutors and receive applications from qualified home and online tutors.",
    robots: "index, follow",
  },
  "/become-tutor": {
    title: "Become a Tutor with FastTutors | Create Your Teaching Profile",
    description:
      "Join FastTutors as a tutor. Create your teaching profile, showcase your expertise, connect with students, and explore teaching opportunities.",
    robots: "index, follow",
  },
  "/pricing": {
    title: "Pricing Plans | FastTutors – Find Your Perfect Learning Plan",
    description:
      "Explore FastTutors pricing plans. Compare available features and choose the right subscription for your tutoring and learning needs.",
    robots: "index, follow",
  },
  "/parent-plans": {
    title: "Pricing Plans | FastTutors – Parent Subscriptions",
    description:
      "Explore FastTutors parent subscription plans to unlock direct tutor contacts and manage tuition enquiries.",
    robots: "index, follow",
  },
  "/about": {
    title: "About FastTutors | Making Learning Personal",
    description:
      "Discover FastTutors, a platform connecting students, parents, and passionate educators to make learning more personal and rewarding.",
    robots: "index, follow",
  },
  "/privacy-policy": {
    title: "Privacy Policy | FastTutors",
    description:
      "Read the FastTutors privacy policy to understand how we handle your account and personal information.",
    robots: "index, follow",
  },
  "/tutor-register": {
    title: "Tutor Registration | FastTutors",
    description:
      "Register as a tutor on FastTutors to create your teaching profile and apply to tuition requests.",
    robots: "index, follow",
  },
  "/cart": {
    title: "Shortlisted Tutors | FastTutors",
    description: "Review tutors you have shortlisted on FastTutors.",
    robots: "noindex, nofollow",
  },
  "/login": {
    title: "Tutor Login | FastTutors",
    description: "Log in to your FastTutors tutor account.",
    robots: "noindex, nofollow",
  },
  "/parent-login": {
    title: "Parent Sign In | FastTutors",
    description:
      "Sign in to your FastTutors parent account to discover tutors, manage tuition requirements, and track your child's learning progress.",
    robots: "noindex, nofollow",
  },
  "/forgot-password": {
    title: "Reset Password | FastTutors",
    description: "Reset your FastTutors account password.",
    robots: "noindex, nofollow",
  },
};

export function getSeoForPath(pathname) {
  if (
    pathname.startsWith("/parent/") ||
    pathname.startsWith("/tutor/dashboard") ||
    pathname.startsWith("/tutor/edit-profile") ||
    pathname.startsWith("/tutors/applied-tuitions") ||
    pathname.startsWith("/tutors/fastcoins") ||
    pathname === "/unsubscribe-alerts"
  ) {
    return {
      title: "Account | FastTutors",
      description: "Manage your FastTutors account.",
      robots: "noindex, nofollow",
      canonical: `${SITE_URL}${pathname}`,
    };
  }

  if (pathname.startsWith("/subject/")) {
    const rawSubject = decodeURIComponent(pathname.replace("/subject/", "")).trim();
    const formatted = rawSubject
      ? rawSubject.charAt(0).toUpperCase() + rawSubject.slice(1)
      : "Subject";
    return {
      title: `${formatted} Tuitions & Teaching Opportunities | FastTutors`,
      description: `Explore ${formatted} tuition requirements and connect with ${formatted} tutors on FastTutors by class, city, and teaching mode.`,
      robots: "index, follow",
      canonical: `${SITE_URL}${pathname}`,
    };
  }

  if (pathname.startsWith("/tuition/")) {
    return {
      title: "Tuition Requirement Details | FastTutors",
      description:
        "View tuition requirement details including subject, class, location, teaching mode, schedule, and budget on FastTutors.",
      robots: "index, follow",
      canonical: `${SITE_URL}${pathname}`,
    };
  }

  if (pathname.startsWith("/tutors/city/")) {
    const rawCity = decodeURIComponent(
      pathname.replace("/tutors/city/", "")
    ).replace(/-/g, " ").trim();
    const formattedCity = rawCity
      ? rawCity.replace(/\b\w/g, (c) => c.toUpperCase())
      : "City";
    return {
      title: `Find Tutors in ${formattedCity} | FastTutors`,
      description: `Explore tutors in ${formattedCity} on FastTutors. View subjects, teaching experience, qualifications, and fee details.`,
      robots: "index, follow",
      canonical: `${SITE_URL}${pathname}`,
    };
  }

  if (pathname.startsWith("/tutors/") || pathname.startsWith("/tutor/")) {
    return {
      title: "Tutor Profile | FastTutors",
      description:
        "Explore verified tutor profiles on FastTutors. View qualifications, experience, subjects, teaching preferences, and tuition fees.",
      robots: "index, follow",
      canonical: `${SITE_URL}${pathname}`,
    };
  }

  const matched = ROUTE_SEO[pathname] || DEFAULT_SEO;
  return {
    ...DEFAULT_SEO,
    ...matched,
    canonical: `${SITE_URL}${pathname === "/" ? "/" : pathname}`,
  };
}
