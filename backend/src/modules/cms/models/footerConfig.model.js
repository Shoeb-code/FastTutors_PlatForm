import mongoose from "mongoose";

const footerLinkItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    path: { type: String, required: true, trim: true },
    enabled: { type: Boolean, default: true },
  },
  { _id: false }
);

const footerGroupSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, trim: true },
    heading: { type: String, required: true, trim: true, maxlength: 60 },
    links: { type: [footerLinkItemSchema], default: [] },
  },
  { _id: false }
);

const footerSocialSchema = new mongoose.Schema(
  {
    platform: {
      type: String,
      enum: ["instagram", "twitter", "linkedin", "youtube", "facebook"],
      required: true,
    },
    href: { type: String, required: true, trim: true },
    enabled: { type: Boolean, default: true },
  },
  { _id: false }
);

const footerPayloadSchema = new mongoose.Schema(
  {
    logoUrl: { type: String, default: "", trim: true },
    brandDescription: {
      type: String,
      default:
        "Connect seamlessly with trusted subject educators for academic excellence, coding, languages, and professional training parameters.",
      trim: true,
      maxlength: 400,
    },
    contactHeading: {
      type: String,
      default: "Feel free to contact us",
      trim: true,
      maxlength: 120,
    },
    contactPhone: { type: String, default: "+91 9266201211", trim: true },
    contactPhoneHours: {
      type: String,
      default: "Mon to Sun • 9AM - 6PM",
      trim: true,
    },
    contactEmail: {
      type: String,
      default: "support@fasttutors.com",
      trim: true,
    },
    contactEmailNote: {
      type: String,
      default: "Send us your query anytime",
      trim: true,
    },
    locationTitle: {
      type: String,
      default: "Available Across India",
      trim: true,
    },
    locationSubtitle: {
      type: String,
      default: "Delhi, Mumbai, Bengaluru & more",
      trim: true,
    },
    socialLinks: { type: [footerSocialSchema], default: [] },
    groups: { type: [footerGroupSchema], default: [] },
    bottomLinks: { type: [footerLinkItemSchema], default: [] },
    copyrightText: {
      type: String,
      default:
        "© 2026 FastTutors. All rights reserved. Powered by premium match infrastructure.",
      trim: true,
      maxlength: 240,
    },
  },
  { _id: false }
);

const footerConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: "primary", unique: true, trim: true },
    draft: { type: footerPayloadSchema, required: true },
    published: { type: footerPayloadSchema, required: true },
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

const FooterConfig = mongoose.model("FooterConfig", footerConfigSchema);

export default FooterConfig;
