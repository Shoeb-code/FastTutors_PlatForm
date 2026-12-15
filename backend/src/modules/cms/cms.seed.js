import CMSPage from "./models/cmsPage.model.js";
import NavigationConfig from "./models/navigationConfig.model.js";
import FooterConfig from "./models/footerConfig.model.js";
import GlobalSiteSettings from "./models/globalSiteSettings.model.js";
import FAQ from "./models/faq.model.js";

const DEFAULT_NAVIGATION = {
  megaMenus: [
    {
      id: "find-tutors",
      label: "Find Tutors",
      enabled: true,
      order: 1,
      items: [
        {
          id: "browse-tutors",
          title: "Browse All Tutors",
          description: "Search verified home and online tutors by subject and class.",
          to: "/find-tutors",
          iconName: "Search",
          enabled: true,
          order: 1,
        },
        {
          id: "tutors-city",
          title: "Tutors by City",
          description: "Discover local tutors available in your city and neighborhood.",
          to: "/tutors/city",
          iconName: "MapPin",
          enabled: true,
          order: 2,
        },
        {
          id: "post-tuition",
          title: "Post a Tuition",
          description: "Share your learning requirements and let qualified tutors apply.",
          to: "/post-tuition",
          iconName: "FilePlus2",
          enabled: true,
          order: 3,
        },
        {
          id: "shortlisted",
          title: "Shortlisted Tutors",
          description: "Review tutors you have saved for comparison.",
          to: "/cart",
          iconName: "Bookmark",
          enabled: true,
          order: 4,
        },
      ],
    },
    {
      id: "for-tutors",
      label: "For Tutors",
      enabled: true,
      order: 2,
      items: [
        {
          id: "become-tutor",
          title: "Become a Tutor",
          description: "Learn how FastTutors connects you with students nearby and online.",
          to: "/become-tutor",
          iconName: "GraduationCap",
          enabled: true,
          order: 1,
        },
        {
          id: "recent-tuitions",
          title: "Tuition Requests",
          description: "Browse active tuition enquiries posted by parents and students.",
          to: "/recent-tuitions",
          iconName: "BookOpen",
          enabled: true,
          order: 2,
        },
        {
          id: "tutor-register",
          title: "Tutor Registration",
          description: "Create your tutor profile and start receiving tuition leads.",
          to: "/tutor-register",
          iconName: "UserPlus",
          enabled: true,
          order: 3,
        },
      ],
    },
  ],
  directLinks: [
    { id: "pricing", name: "Pricing", path: "/pricing", enabled: true, order: 1, visibility: "all" },
    { id: "about", name: "About", path: "/about", enabled: true, order: 2, visibility: "all" },
  ],
  loginLabel: "Log in",
  primaryCtaLabel: "Get Started",
  primaryCtaHref: "/tutor-register",
};

const DEFAULT_FOOTER = {
  logoUrl: "",
  brandDescription:
    "Connect seamlessly with trusted subject educators for academic excellence, coding, languages, and professional training parameters.",
  contactHeading: "Feel free to contact us",
  contactPhone: "+91 9266201211",
  contactPhoneHours: "Mon to Sun • 9AM - 6PM",
  contactEmail: "support@fasttutors.com",
  contactEmailNote: "Send us your query anytime",
  locationTitle: "Available Across India",
  locationSubtitle: "Delhi, Mumbai, Bengaluru & more",
  socialLinks: [
    { platform: "instagram", href: "https://instagram.com", enabled: true },
    { platform: "twitter", href: "https://twitter.com", enabled: true },
    { platform: "linkedin", href: "https://linkedin.com", enabled: true },
  ],
  groups: [
    {
      key: "menu",
      heading: "Menu",
      links: [
        { name: "Home", path: "/", enabled: true },
        { name: "About Us", path: "/about", enabled: true },
        { name: "Find Tutors", path: "/find-tutors", enabled: true },
        { name: "Recent Tuitions", path: "/recent-tuitions", enabled: true },
        { name: "Become Tutor", path: "/become-tutor", enabled: true },
      ],
    },
    {
      key: "useful",
      heading: "Useful Links",
      links: [
        { name: "Login", path: "/login", enabled: true },
        { name: "Register", path: "/tutor-register", enabled: true },
        { name: "Hire Tutor", path: "/post-tuition", enabled: true },
        { name: "Parent Login", path: "/parent-login", enabled: true },
        { name: "Privacy Policy", path: "/privacy-policy", enabled: true },
      ],
    },
    {
      key: "cities",
      heading: "Tutors By City",
      links: [
        { name: "Delhi", path: "/tutors/city/delhi", enabled: true },
        { name: "Mumbai", path: "/tutors/city/mumbai", enabled: true },
        { name: "Bengaluru", path: "/tutors/city/bengaluru", enabled: true },
        { name: "Hyderabad", path: "/tutors/city/hyderabad", enabled: true },
        { name: "Pune", path: "/tutors/city/pune", enabled: true },
      ],
    },
    {
      key: "tuition",
      heading: "Popular Subjects",
      links: [
        { name: "Math Tutors", path: "/find-tutors?subject=Math", enabled: true },
        { name: "Coding Tutors", path: "/find-tutors?subject=Coding", enabled: true },
        { name: "Music Tutors", path: "/find-tutors?subject=Music", enabled: true },
        { name: "English Tutors", path: "/find-tutors?subject=English", enabled: true },
        { name: "Science Tutors", path: "/find-tutors?subject=Science", enabled: true },
      ],
    },
  ],
  bottomLinks: [
    { name: "Terms of Service", path: "/terms", enabled: true },
    { name: "Refund Policy", path: "/refund-policy", enabled: true },
    { name: "Privacy Policy", path: "/privacy-policy", enabled: true },
  ],
  copyrightText:
    "© 2026 FastTutors. All rights reserved. Powered by premium match infrastructure.",
};

const DEFAULT_SETTINGS = {
  siteName: "FastTutors",
  logoUrl: "",
  faviconUrl: "/favicon.svg",
  brandDescription:
    "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
  publicEmail: "support@fasttutors.com",
  publicPhone: "+91 9266201211",
  address: "Available Across India (Delhi, Mumbai, Bengaluru & more)",
  socialLinks: {
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
  },
  defaultSeoTitle: "FastTutors | Find the Right Tutor & Teaching Opportunities",
  defaultMetaDescription:
    "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
  defaultOgImage: "",
  defaultLanguage: "en",
  announcementBanner: {
    enabled: false,
    text: "",
    ctaLabel: "",
    ctaHref: "",
  },
};

const DEFAULT_PAGES = [
  {
    title: "Home",
    slug: "home",
    routePath: "/",
    pageType: "system",
    isSystemPage: true,
    renderMode: "sections",
    status: "published",
    seo: {
      title: "FastTutors | Find the Right Tutor & Teaching Opportunities",
      description:
        "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
      canonicalUrl: "https://fasttutors.in/",
      ogTitle: "FastTutors | Find the Right Tutor & Teaching Opportunities",
      ogDescription:
        "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
      ogImage: "",
      noIndex: false,
    },
    sections: [
      {
        sectionId: "home-hero",
        type: "hero-discovery",
        title: "Homepage Hero",
        enabled: true,
        order: 1,
        theme: "light",
        content: {
          eyebrow: "THE FASTTUTORS EXPERIENCE",
          title: "Great learning starts with",
          titleHighlight: "the right connection.",
          description:
            "Discover experienced educators, explore learning opportunities, and connect with the right people to move forward.",
          primaryCta: { label: "Find Your Tutor", href: "/find-tutors" },
          secondaryCta: { label: "Become a Tutor", href: "/become-tutor" },
          quickSubjects: [
            { label: "Mathematics", href: "/subject/maths" },
            { label: "Physics", href: "/subject/physics" },
            { label: "Chemistry", href: "/subject/chemistry" },
            { label: "English", href: "/subject/english" },
          ],
        },
      },
      {
        sectionId: "home-subjects",
        type: "subject-discovery",
        title: "Subject Discovery",
        enabled: true,
        order: 2,
        theme: "white",
        content: {
          eyebrow: "EXPLORE SUBJECTS",
          title: "Explore learning across disciplines.",
          description:
            "From academic foundations to creative skills, discover subjects that match your learning goals.",
          viewAllLabel: "Browse all tutors",
          viewAllHref: "/find-tutors",
        },
      },
      {
        sectionId: "home-parent-showcase",
        type: "parent-showcase",
        title: "For Parents & Students",
        enabled: true,
        order: 3,
        theme: "white",
        content: {
          eyebrow: "FOR PARENTS & STUDENTS",
          title: "Find educators who understand how your child learns best.",
          description:
            "Browse detailed tutor profiles by subject, city, and experience, shortlist candidates, and post a tuition requirement.",
          ctaLabel: "Find Your Tutor",
          ctaHref: "/find-tutors",
          secondaryLabel: "Post Tuition",
          secondaryHref: "/post-tuition",
        },
      },
      {
        sectionId: "home-teacher-showcase",
        type: "teacher-showcase",
        title: "For Educators & Tutors",
        enabled: true,
        order: 4,
        theme: "ivory",
        content: {
          eyebrow: "FOR EDUCATORS",
          title: "Share your expertise with learners looking for guidance.",
          description:
            "Create your teaching profile, discover active tuition enquiries across subjects and cities, and grow your teaching presence.",
          ctaLabel: "Become a Tutor",
          ctaHref: "/become-tutor",
          secondaryLabel: "View Tuition Requests",
          secondaryHref: "/recent-tuitions",
        },
      },
      {
        sectionId: "home-how-it-works",
        type: "how-it-works",
        title: "How It Works",
        enabled: true,
        order: 5,
        theme: "white",
        content: {
          eyebrow: "HOW IT WORKS",
          title: "Your Journey to Better Learning",
          description:
            "A simple journey from discovering the right tutor to starting a meaningful learning experience.",
          steps: [
            {
              stepNumber: "01",
              title: "Discover",
              description: "Explore tutors by subject, teaching mode, and city.",
            },
            {
              stepNumber: "02",
              title: "Connect",
              description: "Post your learning goals or contact shortlisted educators directly.",
            },
            {
              stepNumber: "03",
              title: "Start Learning",
              description: "Begin one-on-one sessions tailored to your pace and schedule.",
            },
            {
              stepNumber: "04",
              title: "Grow",
              description: "Build confidence, stronger clarity, and consistent academic progress.",
            },
          ],
        },
      },
      {
        sectionId: "home-features",
        type: "feature-showcase",
        title: "Platform Highlights",
        enabled: true,
        order: 6,
        theme: "ivory",
        content: {
          eyebrow: "PLATFORM CAPABILITIES",
          title: "Thoughtfully structured for learning clarity.",
          description:
            "Built to help parents evaluate tutors transparently and help educators respond to real enquiries.",
        },
      },
      {
        sectionId: "home-gallery",
        type: "learning-gallery",
        title: "Learning in Action Gallery",
        enabled: true,
        order: 7,
        theme: "white",
        content: {
          eyebrow: "LEARNING IN ACTION",
          title: "Focused guidance, real understanding.",
          description:
            "One-on-one mentorship adapts to each student's questions and pace.",
        },
      },
      {
        sectionId: "home-final-cta",
        type: "final-cta",
        title: "Ready to Get Started CTA",
        enabled: true,
        order: 8,
        theme: "ivory",
        content: {
          eyebrow: "READY TO GET STARTED?",
          title: "Your next chapter in learning starts here.",
          description:
            "Whether you're looking for the right tutor or ready to share your expertise, FastTutors helps bring the right people together.",
          primaryLabel: "Explore Tutors",
          primaryHref: "/find-tutors",
          secondaryLabel: "Create Tutor Profile",
          secondaryHref: "/tutor-register",
        },
      },
    ],
  },
  {
    title: "About FastTutors",
    slug: "about",
    routePath: "/about",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "About FastTutors | Personalized Learning & Teaching Marketplace",
      description:
        "Learn how FastTutors connects students, parents, and educators for personal, meaningful, and rewarding learning experiences.",
      canonicalUrl: "https://fasttutors.in/about",
      noIndex: false,
    },
    contentPayload: {
      hero: {
        eyebrow: "Learning Made Personal",
        title: "Every learner deserves a",
        titleHighlight: "chance to shine.",
        description:
          "Connecting curious minds with passionate educators to make learning more personal, meaningful, and rewarding.",
        primaryLabel: "Explore Learning",
        primaryHref: "/find-tutors",
        secondaryLabel: "Become a Tutor",
        secondaryHref: "/become-tutor",
      },
      cta: {
        eyebrow: "YOUR JOURNEY STARTS HERE",
        title: "Your next learning journey starts here.",
        description:
          "Find the right tutor for your goals or turn your knowledge into meaningful learning experiences. Take your next step with FastTutors.",
      },
    },
  },
  {
    title: "Find Tutors",
    slug: "find-tutors",
    routePath: "/find-tutors",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Find Verified Home & Online Tutors | FastTutors",
      description:
        "Search and connect with experienced home and online tutors across subjects, classes, and cities on FastTutors.",
      canonicalUrl: "https://fasttutors.in/find-tutors",
      noIndex: false,
    },
    contentPayload: {
      hero: {
        eyebrow: "TUTOR DISCOVERY",
        title: "Find your perfect tutor.",
        description:
          "Explore educators who match your learning goals across home tuition and online sessions.",
      },
    },
  },
  {
    title: "Become a Tutor",
    slug: "become-tutor",
    routePath: "/become-tutor",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Become a Tutor on FastTutors | Teach & Connect With Learners",
      description:
        "Create your educator profile on FastTutors, showcase your subjects, and apply to tuition opportunities near you or online.",
      canonicalUrl: "https://fasttutors.in/become-tutor",
      noIndex: false,
    },
    contentPayload: {
      hero: {
        eyebrow: "TEACH WITH FASTTUTORS",
        title: "Turn your knowledge into someone else's success.",
        description:
          "Connect with learners, share what you know, and build meaningful teaching opportunities with FastTutors.",
        primaryCta: { label: "Create Your Tutor Profile", href: "/tutor-register" },
        secondaryCta: { label: "Explore How It Works", href: "#how-it-works" },
      },
      cta: {
        eyebrow: "YOUR TEACHING JOURNEY BEGINS",
        title: "Start today.",
        highlight: "Inspire someone tomorrow.",
        description:
          "Your knowledge has the power to make a difference. Take the first step towards building your teaching journey with FastTutors.",
        primaryCta: { label: "Start Teaching", href: "/tutor-register" },
        secondaryCta: { label: "Explore Tutors", href: "/find-tutors" },
      },
    },
  },
  {
    title: "Recent Tuitions",
    slug: "recent-tuitions",
    routePath: "/recent-tuitions",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Recent Tuition Requirements & Teaching Leads | FastTutors",
      description:
        "Browse recent tuition opportunities posted by parents and students across India. Apply to requirements matching your subjects.",
      canonicalUrl: "https://fasttutors.in/recent-tuitions",
      noIndex: false,
    },
    contentPayload: {
      hero: {
        eyebrow: "TEACHING OPPORTUNITIES",
        title: "Find your next teaching opportunity.",
        description:
          "Explore tuition requirements from learners and parents looking for the right tutor. Find opportunities suited to your subjects and availability.",
      },
    },
  },
  {
    title: "Pricing & Plans",
    slug: "pricing",
    routePath: "/pricing",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Pricing Plans | FastTutors – Find Your Perfect Learning Plan",
      description:
        "Explore FastTutors pricing plans. Compare available features and choose the right subscription for your tutoring and learning needs.",
      canonicalUrl: "https://fasttutors.in/pricing",
      noIndex: false,
    },
    contentPayload: {
      hero: {
        eyebrow: "SIMPLE & TRANSPARENT PRICING",
        title: "Choose the Right Plan for",
        titleHighlight: "Your Journey.",
        description:
          "Choose a plan that fits your goals and unlock direct tutor contact access with transparent 30-day allowances.",
      },
      comparison: {
        eyebrow: "DETAILED BREAKDOWN",
        title: "Compare Plans & Features.",
        subtitle:
          "Every plan includes direct tutor contact access for 30 days with zero commission on tuition fees.",
      },
      cta: {
        eyebrow: "GET STARTED",
        title: "Ready to take the next step?",
        description: "Find the right learning experience with FastTutors.",
        ctaLabel: "Explore Plans",
        ctaHref: "#pricing-plans",
        secondaryLabel: "Browse Tutors",
        secondaryHref: "/find-tutors",
      },
    },
  },
  {
    title: "Post Tuition",
    slug: "post-tuition",
    routePath: "/post-tuition",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Post a Tuition Requirement | FastTutors",
      description:
        "Post your student's subject, class, preferred location, and budget on FastTutors to receive applications from interested tutors.",
      canonicalUrl: "https://fasttutors.in/post-tuition",
      noIndex: false,
    },
    contentPayload: {
      hero: {
        eyebrow: "POST A TUITION REQUIREMENT",
        title: "Find the right tutor for your goals.",
        description:
          "Share your subject, grade, teaching preference, and schedule in a guided 6-step setup.",
      },
    },
  },
  {
    title: "Subject Tuitions",
    slug: "subject-tuitions",
    routePath: "/subject/:slug",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Subject Tutors & Tuitions | FastTutors",
      description:
        "Discover qualified subject specialists for Maths, Physics, Chemistry, English, Coding, and more on FastTutors.",
      canonicalUrl: "https://fasttutors.in/subject/maths",
      noIndex: false,
    },
    contentPayload: {
      eyebrow: "SUBJECT SPECIALISTS",
      ctaLabel: "Browse Tutors",
      ctaHref: "/find-tutors",
    },
  },
  {
    title: "Tutors by City",
    slug: "tutors-by-city",
    routePath: "/tutors/city",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Tutors by City | Find Local Home & Online Tutors | FastTutors",
      description:
        "Explore experienced tutors across Delhi, Mumbai, Bengaluru, Hyderabad, Pune, and other cities on FastTutors.",
      canonicalUrl: "https://fasttutors.in/tutors/city",
      noIndex: false,
    },
    contentPayload: {
      hero: {
        eyebrow: "FIND TUTORS NEAR YOU",
        title: "Find the Right Tutor in Your City.",
        description:
          "Explore experienced tutors across different cities and find the right learning support for your needs.",
      },
    },
  },
  {
    title: "Parent Login",
    slug: "parent-login",
    routePath: "/parent-login",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Parent Sign In | FastTutors",
      description:
        "Sign in to your FastTutors parent account to discover tutors, manage tuition requirements, and track your child's learning progress.",
      canonicalUrl: "https://fasttutors.in/parent-login",
      noIndex: true,
    },
    contentPayload: {
      brand: {
        eyebrow: "WELCOME TO FASTTUTORS",
        title: "A Better Learning Journey Starts Here.",
        description:
          "Sign in to discover tutors, manage learning requirements, and stay connected with your child's educational journey.",
      },
    },
  },
  {
    title: "Tutor Profile Template",
    slug: "tutor-profile",
    routePath: "/tutors/:id",
    pageType: "system",
    isSystemPage: true,
    renderMode: "structured",
    status: "published",
    seo: {
      title: "Tutor Profile | FastTutors",
      description:
        "Review tutor qualifications, subjects, teaching mode, experience, and hourly fees on FastTutors.",
      canonicalUrl: "https://fasttutors.in/find-tutors",
      noIndex: false,
    },
    contentPayload: {
      trustNote: "Direct connect via FastTutors",
    },
  },
];

const DEFAULT_FAQS = [
  {
    question: "What is included in each parent plan?",
    answer:
      "Each parent plan provides a 30-day allowance to unlock unique tutor phone numbers and WhatsApp contact details, plus full access to the Parent Subscription Dashboard.",
    pageSlugs: ["pricing"],
    order: 1,
    enabled: true,
  },
  {
    question: "Can I change my subscription later?",
    answer:
      "Yes. Activating a new plan replaces any existing active subscription and starts a fresh 30-day validity window with the new plan's contact allowance.",
    pageSlugs: ["pricing"],
    order: 2,
    enabled: true,
  },
  {
    question: "Are subscriptions available for both tutors and parents?",
    answer:
      "The 30-day subscription plans on the Pricing page are for parent and student accounts unlocking tutor contacts. Tutors use FastCoins to apply to student tuition requirements.",
    pageSlugs: ["pricing", "become-tutor"],
    order: 3,
    enabled: true,
  },
  {
    question: "How do tutors join and start teaching on FastTutors?",
    answer:
      "Register on the Become a Tutor page, verify your email with OTP, complete your subjects and city profile, and apply to active tuition requirements.",
    pageSlugs: ["become-tutor"],
    order: 4,
    enabled: true,
  },
];

let seededOnce = false;

export async function ensureCmsSeeded() {
  if (seededOnce) return;

  try {
    await NavigationConfig.updateOne(
      { key: "primary" },
      {
        $setOnInsert: {
          key: "primary",
          draft: DEFAULT_NAVIGATION,
          published: DEFAULT_NAVIGATION,
          hasUnpublishedChanges: false,
          publishedAt: new Date(),
        },
      },
      { upsert: true }
    );

    await FooterConfig.updateOne(
      { key: "primary" },
      {
        $setOnInsert: {
          key: "primary",
          draft: DEFAULT_FOOTER,
          published: DEFAULT_FOOTER,
          hasUnpublishedChanges: false,
          publishedAt: new Date(),
        },
      },
      { upsert: true }
    );

    await GlobalSiteSettings.updateOne(
      { key: "global" },
      {
        $setOnInsert: {
          key: "global",
          draft: DEFAULT_SETTINGS,
          published: DEFAULT_SETTINGS,
          hasUnpublishedChanges: false,
          publishedAt: new Date(),
        },
      },
      { upsert: true }
    );

    for (const page of DEFAULT_PAGES) {
      const snapshot = {
        title: page.title,
        sections: page.sections || [],
        contentPayload: page.contentPayload || {},
        seo: page.seo || {},
        updatedAt: new Date(),
      };

      await CMSPage.updateOne(
        { slug: page.slug },
        {
          $setOnInsert: {
            title: page.title,
            slug: page.slug,
            routePath: page.routePath,
            pageType: page.pageType,
            isSystemPage: page.isSystemPage,
            renderMode: page.renderMode,
            status: page.status,
            hasUnpublishedChanges: false,
            draftSnapshot: snapshot,
            publishedSnapshot: snapshot,
            publishedAt: new Date(),
            updatedBy: { name: "System Seed" },
            publishedBy: { name: "System Seed" },
          },
        },
        { upsert: true }
      );
    }

    const faqCount = await FAQ.countDocuments();
    if (faqCount === 0) {
      await FAQ.insertMany(DEFAULT_FAQS);
    }

    seededOnce = true;
  } catch (error) {
    console.warn("CMS seed skipped or incomplete:", error.message);
  }
}
