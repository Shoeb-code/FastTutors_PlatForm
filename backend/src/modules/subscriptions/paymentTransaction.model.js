import mongoose from "mongoose";

const paymentTransactionSchema = new mongoose.Schema(
  {
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parent",
      required: true,
      index: true,
    },
    subscriptionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ParentSubscription",
      default: null,
      index: true,
    },
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubscriptionPlan",
      required: true,
      index: true,
    },
    gateway: {
      type: String,
      default: "razorpay",
      trim: true,
    },
    gatewayOrderId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
    },
    gatewayPaymentId: {
      type: String,
      default: null,
      index: true,
      trim: true,
    },
    amount: {
      type: Number, // in paise (e.g. 19900 = ₹199)
      required: true,
      min: 0,
    },
    currency: {
      type: String,
      default: "INR",
      uppercase: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["created", "success", "failed"],
      default: "created",
      index: true,
    },
    idempotencyKey: {
      type: String,
      default: null,
      index: true,
      trim: true,
    },
    verifiedAt: {
      type: Date,
      default: null,
    },
    failureReason: {
      type: String,
      default: null,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

paymentTransactionSchema.index({ parentId: 1, createdAt: -1 });

const PaymentTransaction = mongoose.model("PaymentTransaction", paymentTransactionSchema);

export default PaymentTransaction;
