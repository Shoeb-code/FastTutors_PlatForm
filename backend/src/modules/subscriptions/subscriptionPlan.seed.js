import SubscriptionPlan from "./subscriptionPlan.model.js";

export const DEFAULT_PLANS = [
  {
    name: "Basic Plan",
    slug: "parent-basic",
    description: "Ideal for parents looking to find and compare a few top local tutors.",
    price: 19900, // ₹199
    currency: "INR",
    durationDays: 30,
    contactLimit: 3,
    features: [
      "Unlock 3 verified tutor contacts",
      "Direct phone calls with tutors",
      "Direct WhatsApp contact access",
      "Subscription dashboard & usage tracking",
      "Valid for 30 days",
    ],
    isActive: true,
    displayOrder: 1,
    badge: "",
    highlighted: false,
  },
  {
    name: "Standard Plan",
    slug: "parent-standard",
    description: "Our most popular plan for families hiring subject specialists across classes.",
    price: 39900, // ₹399
    currency: "INR",
    durationDays: 30,
    contactLimit: 10,
    features: [
      "Unlock 10 verified tutor contacts",
      "Direct phone calls with tutors",
      "Direct WhatsApp contact access",
      "Subscription dashboard & usage tracking",
      "Valid for 30 days",
      "Priority customer assistance",
    ],
    isActive: true,
    displayOrder: 2,
    badge: "Most Popular",
    highlighted: true,
  },
  {
    name: "Premium Plan",
    slug: "parent-premium",
    description: "Maximum flexibility for multi-child families or competitive exam preparation.",
    price: 69900, // ₹699
    currency: "INR",
    durationDays: 30,
    contactLimit: 25,
    features: [
      "Unlock 25 verified tutor contacts",
      "Direct phone calls with tutors",
      "Direct WhatsApp contact access",
      "Subscription dashboard & usage tracking",
      "Valid for 30 days",
      "Best value per unlocked tutor",
    ],
    isActive: true,
    displayOrder: 3,
    badge: "Best Value",
    highlighted: false,
  },
];

export const seedDefaultSubscriptionPlans = async () => {
  try {
    for (const planData of DEFAULT_PLANS) {
      await SubscriptionPlan.findOneAndUpdate(
        { slug: planData.slug },
        { $setOnInsert: planData },
        { upsert: true, returnDocument: "after" }
      );
    }
    console.log("[SubscriptionPlans] Default plans verified/seeded successfully.");
  } catch (error) {
    console.error("[SubscriptionPlans] Error seeding default plans:", error.message);
  }
};
