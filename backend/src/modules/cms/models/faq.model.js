import mongoose from "mongoose";

const faqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
      maxlength: 260,
    },
    answer: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },
    pageSlugs: {
      type: [String],
      default: [],
      index: true,
    },
    order: {
      type: Number,
      default: 0,
      index: true,
    },
    enabled: {
      type: Boolean,
      default: true,
      index: true,
    },
    updatedBy: {
      userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      name: { type: String, default: "Admin" },
      email: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

faqSchema.index({ enabled: 1, order: 1 });

const FAQ = mongoose.model("FAQ", faqSchema);

export default FAQ;
