export const SUBJECT_OPTIONS = [
  { id: "", label: "All Subjects" },
  { id: "Mathematics", label: "Mathematics" },
  { id: "Maths", label: "Maths" },
  { id: "Physics", label: "Physics" },
  { id: "Chemistry", label: "Chemistry" },
  { id: "Biology", label: "Biology" },
  { id: "Science", label: "Science" },
  { id: "English", label: "English" },
  { id: "Java", label: "Java" },
  { id: "JavaScript", label: "JavaScript" },
  { id: "Guitar", label: "Guitar" },
];

export const TEACHING_MODES = [
  { id: "", label: "All Modes" },
  { id: "online", label: "Online" },
  { id: "offline", label: "Offline / Home" },
  { id: "hybrid", label: "Hybrid" },
];

export const PRICE_RANGES = [
  { id: "", label: "All Fees", min: null, max: null },
  { id: "under-500", label: "Under ₹500/hr", min: 0, max: 500 },
  { id: "500-1000", label: "₹500 – ₹1,000/hr", min: 500, max: 1000 },
  { id: "1000-2000", label: "₹1,000 – ₹2,000/hr", min: 1000, max: 2000 },
  { id: "above-2000", label: "₹2,000+/hr", min: 2000, max: null },
];

export const SORT_OPTIONS = [
  { id: "newest", label: "Featured & Newest" },
  { id: "rating", label: "Highest Rated" },
  { id: "experience", label: "Most Experienced" },
  { id: "price_asc", label: "Fee: Low to High" },
  { id: "price_desc", label: "Fee: High to Low" },
];

export const LIMIT_OPTIONS = [8, 12, 24];
