export const recentTuitionsPageContent = {
  page: "recent-tuitions",
  seo: {
    title: "Recent Tuition Requirements in India | FastTutors",
    description:
      "Explore recent tuition requirements on FastTutors. Discover teaching opportunities by subject, class, location, and teaching mode.",
    canonical: "https://fasttutors.in/recent-tuitions",
  },
  hero: {
    eyebrow: "TUITION OPPORTUNITIES",
    title: "Find Your Next Teaching Opportunity.",
    description:
      "Explore the latest tuition requirements from students and parents. Find opportunities that match your subjects, location, and teaching preferences.",
    searchPlaceholder: "Search by subject, class, or location...",
    searchButtonLabel: "Search",
  },
  filters: {
    clearAllLabel: "Clear filters",
    applyLabel: "Show opportunities",
    teachingModes: [
      { value: "", label: "Any mode" },
      { value: "online", label: "Online" },
      { value: "offline", label: "Offline" },
      { value: "both", label: "Online & Offline" },
    ],
    budgetRanges: [
      { value: "", label: "Any budget" },
      { value: "0-3000", label: "Up to ₹3,000" },
      { value: "3000-6000", label: "₹3,000 – ₹6,000" },
      { value: "6000+", label: "₹6,000+" },
    ],
    sortOptions: [
      { value: "newest", label: "Newest first" },
      { value: "budget_high", label: "Highest budget" },
      { value: "budget_low", label: "Lowest budget" },
    ],
  },
  states: {
    emptyTitle: "No tuition opportunities found",
    emptyDescription:
      "Try adjusting your search keywords or clearing a few active filters.",
    emptyCta: "Clear filters",
    errorTitle: "Unable to load tuition opportunities",
    errorDescription:
      "We ran into a temporary issue fetching recent tuition requests. Please try again.",
    errorCta: "Retry",
  },
};
