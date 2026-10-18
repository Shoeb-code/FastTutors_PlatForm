import mongoose from "mongoose";

const tutorContactUnlockSchema = new mongoose.Schema(
  {
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parent",
      required: true,
      index: true,
    },
    tutorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Tutor",
      required: true,
      index: true,
    },
    subscriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ParentSubscription",
      required: true,
      index: true,
    },
    unlockedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Enforce unique unlock per tutor per subscription entitlement cycle
tutorContactUnlockSchema.index(
  { parentId: 1, tutorId: 1, subscriptionId: 1 },
  { unique: true }
);

// Additional index for fast parent unlock history retrieval
tutorContactUnlockSchema.index({ parentId: 1, unlockedAt: -1 });

const TutorContactUnlock = mongoose.model("TutorContactUnlock", tutorContactUnlockSchema);

export default TutorContactUnlock;
