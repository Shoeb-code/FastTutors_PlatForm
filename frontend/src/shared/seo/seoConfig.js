const SITE_URL = "https://fasttutors.in";

export const DEFAULT_SEO = {
  title: "FastTutors — Find Verified Home & Online Tutors",
  description:
    "FastTutors connects parents and students with verified home and online tutors. Browse tutors by city or subject, post tuition requirements, and connect directly.",
  robots: "index, follow",
  canonical: `${SITE_URL}/`,
};

export const ROUTE_SEO = {
  "/": {
    title: "FastTutors — Find Verified Home & Online Tutors",
    description:
      "FastTutors connects parents and students with verified home and online tutors. Browse tutors by city or subject, post tuition requirements, and connect directly.",
    robots: "index, follow",
  },
  "/find-tutors": {
    title: "Find Tutors — Browse Verified Home & Online Tutors | FastTutors",
    description:
      "Search and filter verified home and online tutors on FastTutors by subject, class, and location.",
    robots: "index, follow",
  },
  "/tutors/city": {
    title: "Tutors by City — Local Home & Online Tutors | FastTutors",
    description:
      "Explore verified home and online tutors available in your city on FastTutors.",
    robots: "index, follow",
  },
  "/recent-tuitions": {
    title: "Recent Tuition Requests — Active Student Leads | FastTutors",
    description:
      "Browse recent tuition requests posted by parents and students looking for qualified tutors.",
    robots: "index, follow",
  },
  "/post-tuition": {
    title: "Post a Tuition Requirement — Hire a Tutor | FastTutors",
    description:
      "Post your tuition requirement on FastTutors and receive applications from qualified home and online tutors.",
    robots: "index, follow",
  },
  "/become-tutor": {
    title: "Become a Tutor — Teach Students Nearby & Online | FastTutors",
    description:
      "Join FastTutors as a tutor, create your profile, and connect with parents and students looking for tuition.",
    robots: "index, follow",
  },
  "/pricing": {
    title: "Pricing & Parent Plans | FastTutors",
    description:
      "View FastTutors parent subscription plans to unlock tutor contact details and manage tuition enquiries.",
    robots: "index, follow",
  },
  "/parent-plans": {
    title: "Parent Subscription Plans | FastTutors",
    description:
      "Compare FastTutors parent plans and choose the right option for your family.",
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
    title: "Parent Login | FastTutors",
    description: "Log in to your FastTutors parent account.",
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

  const matched = ROUTE_SEO[pathname] || DEFAULT_SEO;
  return {
    ...DEFAULT_SEO,
    ...matched,
    canonical: `${SITE_URL}${pathname === "/" ? "/" : pathname}`,
  };
}
