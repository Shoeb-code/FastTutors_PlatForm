import mongoose from "mongoose";

const parentSubscriptionSchema = new mongoose.Schema(
  {
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parent",
      required: true,
      index: true,
    },
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubscriptionPlan",
      required: true,
      index: true,
    },
    planNameSnapshot: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "active", "expired", "cancelled", "failed"],
      default: "pending",
      index: true,
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
      index: true,
    },
    contactLimitSnapshot: {
      type: Number,
      required: true,
      min: 1,
    },
    contactsUsed: {
      type: Number,
      default: 0,
      min: 0,
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PaymentTransaction",
      default: null,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

parentSubscriptionSchema.virtual("contactsRemaining").get(function () {
  const limit = this.contactLimitSnapshot || 0;
  const used = this.contactsUsed || 0;
  return Math.max(0, limit - used);
});

parentSubscriptionSchema.virtual("isActive").get(function () {
  return (
    this.status === "active" &&
    this.endDate &&
    new Date(this.endDate) > new Date()
  );
});

// Index to quickly fetch a parent's latest active or pending subscription
parentSubscriptionSchema.index({ parentId: 1, status: 1, endDate: -1 });

const ParentSubscription = mongoose.model("ParentSubscription", parentSubscriptionSchema);

export default ParentSubscription;
