import mongoose from "mongoose";

const mediaAssetSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 140,
    },
    filename: {
      type: String,
      required: true,
      trim: true,
    },
    url: {
      type: String,
      required: true,
      trim: true,
    },
    publicId: {
      type: String,
      default: "",
      trim: true,
    },
    mimeType: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    sizeBytes: {
      type: Number,
      required: true,
      min: 0,
    },
    width: {
      type: Number,
      default: 0,
    },
    height: {
      type: Number,
      default: 0,
    },
    altText: {
      type: String,
      default: "",
      trim: true,
      maxlength: 240,
    },
    folder: {
      type: String,
      default: "fasttutors/cms",
      trim: true,
    },
    uploadedBy: {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      name: { type: String, default: "Admin" },
      email: { type: String, default: "" },
    },
  },
  {
    timestamps: true,
  }
);

mediaAssetSchema.index({ createdAt: -1 });

const MediaAsset = mongoose.model("MediaAsset", mediaAssetSchema);

export default MediaAsset;
