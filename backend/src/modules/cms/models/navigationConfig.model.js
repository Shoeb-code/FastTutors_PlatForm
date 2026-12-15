import mongoose from "mongoose";

const navSubItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true, maxlength: 80 },
    description: { type: String, default: "", trim: true, maxlength: 200 },
    to: { type: String, required: true, trim: true },
    iconName: { type: String, default: "Search", trim: true },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { _id: false }
);

const navMenuGroupSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true, maxlength: 50 },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    items: { type: [navSubItemSchema], default: [] },
  },
  { _id: false }
);

const navDirectLinkSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true, maxlength: 50 },
    path: { type: String, required: true, trim: true },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    visibility: {
      type: String,
      enum: ["all", "guest", "authenticated"],
      default: "all",
    },
  },
  { _id: false }
);

const navigationPayloadSchema = new mongoose.Schema(
  {
    megaMenus: { type: [navMenuGroupSchema], default: [] },
    directLinks: { type: [navDirectLinkSchema], default: [] },
    loginLabel: { type: String, default: "Log in", trim: true, maxlength: 30 },
    primaryCtaLabel: {
      type: String,
      default: "Get Started",
      trim: true,
      maxlength: 30,
    },
    primaryCtaHref: { type: String, default: "/tutor-register", trim: true },
  },
  { _id: false }
);

const navigationConfigSchema = new mongoose.Schema(
  {
    key: { type: String, default: "primary", unique: true, trim: true },
    draft: { type: navigationPayloadSchema, required: true },
    published: { type: navigationPayloadSchema, required: true },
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

const NavigationConfig = mongoose.model(
  "NavigationConfig",
  navigationConfigSchema
);

export default NavigationConfig;
