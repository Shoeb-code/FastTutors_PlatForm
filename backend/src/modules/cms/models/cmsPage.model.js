import mongoose from "mongoose";

const sectionSchema = new mongoose.Schema(
  {
    sectionId: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    title: { type: String, default: "", trim: true },
    enabled: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    theme: { type: String, default: "white", trim: true },
    content: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  { _id: false }
);

const seoSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true, maxlength: 140 },
    description: { type: String, default: "", trim: true, maxlength: 320 },
    canonicalUrl: { type: String, default: "", trim: true },
    ogTitle: { type: String, default: "", trim: true, maxlength: 140 },
    ogDescription: { type: String, default: "", trim: true, maxlength: 320 },
    ogImage: { type: String, default: "", trim: true },
    noIndex: { type: Boolean, default: false },
  },
  { _id: false }
);

const pageSnapshotSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true },
    sections: { type: [sectionSchema], default: [] },
    contentPayload: { type: mongoose.Schema.Types.Mixed, default: {} },
    seo: { type: seoSchema, default: () => ({}) },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const adminRefSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, default: "Admin" },
    email: { type: String, default: "" },
  },
  { _id: false }
);

const cmsPageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    routePath: {
      type: String,
      required: true,
      trim: true,
    },
    pageType: {
      type: String,
      enum: ["system", "landing", "custom"],
      default: "custom",
      index: true,
    },
    isSystemPage: {
      type: Boolean,
      default: false,
    },
    renderMode: {
      type: String,
      enum: ["sections", "structured", "hybrid"],
      default: "sections",
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
    hasUnpublishedChanges: {
      type: Boolean,
      default: false,
    },
    draftSnapshot: {
      type: pageSnapshotSchema,
      default: () => ({
        title: "",
        sections: [],
        contentPayload: {},
        seo: {},
      }),
    },
    publishedSnapshot: {
      type: pageSnapshotSchema,
      default: null,
    },
    publishedAt: {
      type: Date,
      default: null,
    },
    updatedBy: {
      type: adminRefSchema,
      default: null,
    },
    publishedBy: {
      type: adminRefSchema,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

cmsPageSchema.index({ status: 1, updatedAt: -1 });

const CMSPage = mongoose.model("CMSPage", cmsPageSchema);

export default CMSPage;
