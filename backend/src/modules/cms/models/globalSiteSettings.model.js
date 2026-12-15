import mongoose from "mongoose";

const globalSettingsPayloadSchema = new mongoose.Schema(
  {
    siteName: { type: String, default: "FastTutors", trim: true, maxlength: 80 },
    logoUrl: { type: String, default: "", trim: true },
    faviconUrl: { type: String, default: "/favicon.svg", trim: true },
    brandDescription: {
      type: String,
      default:
        "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
      trim: true,
      maxlength: 360,
    },
    publicEmail: {
      type: String,
      default: "support@fasttutors.com",
      trim: true,
    },
    publicPhone: { type: String, default: "+91 9266201211", trim: true },
    address: {
      type: String,
      default: "Available Across India (Delhi, Mumbai, Bengaluru & more)",
      trim: true,
      maxlength: 200,
    },
    socialLinks: {
      instagram: { type: String, default: "https://instagram.com", trim: true },
      twitter: { type: String, default: "https://twitter.com", trim: true },
      linkedin: { type: String, default: "https://linkedin.com", trim: true },
    },
    defaultSeoTitle: {
      type: String,
      default: "FastTutors | Find the Right Tutor & Teaching Opportunities",
      trim: true,
      maxlength: 140,
    },
    defaultMetaDescription: {
      type: String,
      default:
        "FastTutors connects families with learning support and helps passionate educators discover teaching opportunities.",
      trim: true,
      maxlength: 320,
    },
    defaultOgImage: { type: String, default: "", trim: true },
    defaultLanguage: { type: String, default: "en", trim: true, maxlength: 12 },
    announcementBanner: {
      enabled: { type: Boolean, default: false },
      text: { type: String, default: "", trim: true, maxlength: 180 },
      ctaLabel: { type: String, default: "", trim: true, maxlength: 40 },
      ctaHref: { type: String, default: "", trim: true },
    },
  },
  { _id: false }
);

const globalSiteSettingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: "global", unique: true, trim: true },
    draft: { type: globalSettingsPayloadSchema, required: true },
    published: { type: globalSettingsPayloadSchema, required: true },
    hasUnpublishedChanges: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now },
    updatedBy: {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      name: { type: String, default: "System" },
      email: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

const GlobalSiteSettings = mongoose.model(
  "GlobalSiteSettings",
  globalSiteSettingsSchema
);

export default GlobalSiteSettings;
