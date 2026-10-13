import mongoose from "mongoose";

const tuitionAlertLogSchema = new mongoose.Schema(
  {
    tuitionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tuition",
      required: true,
      index: true,
    },

    tutorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tutor",
      required: true,
      index: true,
    },

    recipientEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    matchReason: {
      type: String,
      enum: ["pincode", "area_city", "city_wide", "multiple"],
      default: "pincode",
    },

    status: {
      type: String,
      enum: ["pending", "sent", "failed", "permanent_failure"],
      default: "pending",
      index: true,
    },

    attempts: {
      type: Number,
      default: 0,
    },

    maxAttempts: {
      type: Number,
      default: 3,
    },

    lastError: {
      type: String,
      default: "",
    },

    nextRetryAt: {
      type: Date,
      default: null,
      index: true,
    },

    sentAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index prevents sending multiple emails to the same tutor for the same tuition
tuitionAlertLogSchema.index(
  { tuitionId: 1, tutorId: 1 },
  { unique: true }
);

// Index to efficiently query pending/retriable alerts
tuitionAlertLogSchema.index({
  status: 1,
  nextRetryAt: 1,
});

const TuitionAlertLog = mongoose.model("TuitionAlertLog", tuitionAlertLogSchema);

export default TuitionAlertLog;
