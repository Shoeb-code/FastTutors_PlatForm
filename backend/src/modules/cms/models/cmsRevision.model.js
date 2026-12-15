import mongoose from "mongoose";

const cmsRevisionSchema = new mongoose.Schema(
  {
    pageId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CMSPage",
      required: true,
      index: true,
    },
    pageSlug: {
      type: String,
      required: true,
      trim: true,
    },
    pageTitle: {
      type: String,
      required: true,
      trim: true,
    },
    version: {
      type: Number,
      required: true,
      min: 1,
    },
    action: {
      type: String,
      enum: ["create", "draft", "publish", "unpublish", "restore"],
      required: true,
    },
    note: {
      type: String,
      default: "",
      trim: true,
      maxlength: 240,
    },
    snapshot: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    createdBy: {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      name: { type: String, default: "Admin" },
      email: { type: String, default: "" },
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

cmsRevisionSchema.index({ pageId: 1, version: -1 });
cmsRevisionSchema.index({ createdAt: -1 });

const CMSRevision = mongoose.model("CMSRevision", cmsRevisionSchema);

export default CMSRevision;
