export const findTutorsPageContent = {
  page: "find-tutors",
  seo: {
    title: "Find Tutors Online | Discover Expert Tutors | FastTutors",
    description:
      "Discover tutors on FastTutors. Explore teaching expertise and find learning support that matches your subject and educational goals.",
    canonical: "https://fasttutors.in/find-tutors",
  },
  header: {
    eyebrow: "TUTOR DISCOVERY",
    title: "Find your perfect tutor.",
    description: "Explore educators who match your learning goals.",
    searchPlaceholder: "Search subject, topic, or city...",
    cityPlaceholder: "All locations",
    searchButtonLabel: "Search",
  },
  results: {
    heading: "Available educators",
  },
  filters: {
    clearAllLabel: "Clear filters",
    applyLabel: "Show tutors",
    subjects: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Biology",
      "English",
      "Coding",
      "Computer Science",
      "History",
      "Geography",
    ],
    teachingModes: [
      { value: "", label: "Any mode" },
      { value: "online", label: "Online" },
      { value: "offline", label: "Home tuition" },
      { value: "hybrid", label: "Hybrid" },
    ],
    sortOptions: [
      { value: "newest", label: "Newest" },
      { value: "experience", label: "Most experienced" },
      { value: "rating", label: "Highest rated" },
      { value: "price_asc", label: "Price: Low to high" },
      { value: "price_desc", label: "Price: High to low" },
    ],
  },
  states: {
    emptyTitle: "No tutors found",
    emptyDescription: "Try adjusting your search or removing a few filters.",
    emptyCta: "Clear filters",
    errorTitle: "Unable to load tutors",
    errorDescription:
      "We ran into a temporary issue connecting to the directory. Please try again.",
    errorCta: "Retry",
  },
};
