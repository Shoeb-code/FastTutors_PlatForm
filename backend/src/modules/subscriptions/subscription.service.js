import crypto from "crypto";
import mongoose from "mongoose";
import SubscriptionPlan from "./subscriptionPlan.model.js";
import ParentSubscription from "./parentSubscription.model.js";
import TutorContactUnlock from "./tutorContactUnlock.model.js";
import PaymentTransaction from "./paymentTransaction.model.js";
import Tutor from "../tutors/tutor.model.js";
import User from "../auth/auth.model.js";
import razorpay from "../payments/razorpay.js";
import { env } from "../../app/config/env.js";

/**
 * Retrieve all active subscription plans for public plan browsing
 */
export const getPublicPlansService = async () => {
  const plans = await SubscriptionPlan.find({ isActive: true })
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  return plans.map((plan) => ({
    id: plan._id,
    _id: plan._id,
    name: plan.name,
    slug: plan.slug,
    description: plan.description,
    price: plan.price, // in paise
    priceFormatted: Math.round(plan.price / 100),
    currency: plan.currency || "INR",
    durationDays: plan.durationDays,
    contactLimit: plan.contactLimit,
    features: plan.features || [],
    badge: plan.badge || "",
    highlighted: Boolean(plan.highlighted),
  }));
};

/**
 * Fetch the current active subscription for a parent
 */
export const getActiveSubscriptionService = async (parentId) => {
  const now = new Date();

  // Expire any subscriptions past end date
  await ParentSubscription.updateMany(
    {
      parentId,
      status: "active",
      endDate: { $lte: now },
    },
    { $set: { status: "expired" } }
  );

  const activeSub = await ParentSubscription.findOne({
    parentId,
    status: "active",
    endDate: { $gt: now },
  })
    .populate("planId", "name slug price contactLimit durationDays")
    .sort({ endDate: -1 });

  if (!activeSub) {
    return {
      hasSubscription: false,
      subscription: null,
    };
  }

  const limit = activeSub.contactLimitSnapshot || 0;
  const used = activeSub.contactsUsed || 0;
  const remaining = Math.max(0, limit - used);
  const msRemaining = new Date(activeSub.endDate) - now;
  const daysRemaining = Math.max(0, Math.ceil(msRemaining / (1000 * 60 * 60 * 24)));

  return {
    hasSubscription: true,
    subscription: {
      id: activeSub._id,
      _id: activeSub._id,
      planId: activeSub.planId?._id || activeSub.planId,
      planName: activeSub.planNameSnapshot || activeSub.planId?.name || "Standard Plan",
      status: activeSub.status,
      startDate: activeSub.startDate,
      endDate: activeSub.endDate,
      totalAllowance: limit,
      contactsUsed: used,
      contactsRemaining: remaining,
      daysRemaining,
      isExhausted: remaining === 0,
    },
  };
};

/**
 * Demo Mode: Activate a subscription plan directly without charging real money
 */
export const subscribePlanDemoService = async (parentId, planId) => {
  if (!planId) {
    const error = new Error("Plan ID is required");
    error.status = 400;
    throw error;
  }

  const plan = await SubscriptionPlan.findById(planId);
  if (!plan || !plan.isActive) {
    const error = new Error("Selected subscription plan is invalid or inactive");
    error.status = 400;
    throw error;
  }

  const now = new Date();
  const startDate = now;
  const endDate = new Date(startDate.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);

  // Expire previous active subscriptions for this parent
  await ParentSubscription.updateMany(
    { parentId, status: "active" },
    { $set: { status: "expired" } }
  );

  const mockOrderId = `demo_ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const mockPaymentId = `demo_pay_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  // Create demo PaymentTransaction
  const transaction = await PaymentTransaction.create({
    parentId,
    planId: plan._id,
    gateway: "demo",
    gatewayOrderId: mockOrderId,
    gatewayPaymentId: mockPaymentId,
    amount: plan.price,
    currency: plan.currency || "INR",
    status: "success",
    verifiedAt: now,
  });

  // Create active ParentSubscription
  const subscription = await ParentSubscription.create({
    parentId,
    planId: plan._id,
    planNameSnapshot: plan.name,
    status: "active",
    startDate,
    endDate,
    contactLimitSnapshot: plan.contactLimit,
    contactsUsed: 0,
    paymentId: transaction._id,
  });

  transaction.subscriptionId = subscription._id;
  await transaction.save();

  return {
    isDemo: true,
    subscription: {
      id: subscription._id,
      _id: subscription._id,
      planName: subscription.planNameSnapshot,
      status: subscription.status,
      startDate: subscription.startDate,
      endDate: subscription.endDate,
      contactLimit: subscription.contactLimitSnapshot,
      contactsRemaining: subscription.contactLimitSnapshot,
      totalAllowance: subscription.contactLimitSnapshot,
    },
    transaction: {
      id: transaction._id,
      orderId: transaction.gatewayOrderId,
      amount: transaction.amount,
      amountFormatted: Math.round(transaction.amount / 100),
      status: transaction.status,
    },
    message: `🎉 Successfully subscribed to ${plan.name} (Demo Mode). You can now unlock up to ${plan.contactLimit} tutors!`,
  };
};

/**
 * Create a payment order (supports demo mode without external gateway)
 */
export const createSubscriptionOrderService = async (parentId, planId) => {
  if (!planId) {
    const error = new Error("Plan ID is required");
    error.status = 400;
    throw error;
  }

  const plan = await SubscriptionPlan.findById(planId);
  if (!plan || !plan.isActive) {
    const error = new Error("Selected subscription plan is invalid or inactive");
    error.status = 400;
    throw error;
  }

  // Generate unique demo order receipt
  const mockOrderId = `demo_ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const transaction = await PaymentTransaction.create({
    parentId,
    planId: plan._id,
    gateway: "demo",
    gatewayOrderId: mockOrderId,
    amount: plan.price,
    currency: plan.currency || "INR",
    status: "created",
  });

  return {
    orderId: mockOrderId,
    amount: plan.price,
    amountFormatted: Math.round(plan.price / 100),
    currency: plan.currency || "INR",
    planId: plan._id,
    planName: plan.name,
    contactLimit: plan.contactLimit,
    durationDays: plan.durationDays,
    transactionId: transaction._id,
    isDemo: true,
  };
};

/**
 * Verify Razorpay payment signature and idempotently activate parent subscription
 */
export const verifyPaymentService = async (parentId, payload) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = payload;

  if (!razorpayOrderId) {
    const error = new Error("Order ID is required");
    error.status = 400;
    throw error;
  }

  const transaction = await PaymentTransaction.findOne({
    gatewayOrderId: razorpayOrderId,
  });

  if (!transaction) {
    const error = new Error("Payment transaction not found for this order");
    error.status = 404;
    throw error;
  }

  if (transaction.parentId.toString() !== parentId.toString()) {
    const error = new Error("Unauthorized payment verification attempt");
    error.status = 403;
    throw error;
  }

  // Idempotency: if already verified as success, return existing active subscription
  if (transaction.status === "success" && transaction.subscriptionId) {
    const existingSub = await ParentSubscription.findById(transaction.subscriptionId);
    if (existingSub) {
      return {
        alreadyProcessed: true,
        subscription: existingSub,
        message: "Payment was already verified successfully",
      };
    }
  }

  // Validate Razorpay HMAC-SHA256 signature
  const isMockOrder = razorpayOrderId.startsWith("order_mock_");
  const secret = env.RAZORPAY_KEY_SECRET;

  if (!isMockOrder && secret && secret !== "your_razorpay_key_secret") {
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(`${razorpayOrderId}|${razorpayPaymentId}`)
      .digest("hex");

    if (expectedSignature !== razorpaySignature) {
      transaction.status = "failed";
      transaction.failureReason = "Signature mismatch";
      await transaction.save();

      const error = new Error("Payment signature verification failed");
      error.status = 400;
      throw error;
    }
  }

  // Fetch plan to snapshot commercial terms
  const plan = await SubscriptionPlan.findById(transaction.planId);
  if (!plan) {
    const error = new Error("Associated subscription plan not found");
    error.status = 404;
    throw error;
  }

  const startDate = new Date();
  const endDate = new Date(startDate.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);

  // Expire previous active subscriptions for this parent
  await ParentSubscription.updateMany(
    { parentId, status: "active" },
    { $set: { status: "expired" } }
  );

  // Create new active subscription
  const subscription = await ParentSubscription.create({
    parentId,
    planId: plan._id,
    planNameSnapshot: plan.name,
    status: "active",
    startDate,
    endDate,
    contactLimitSnapshot: plan.contactLimit,
    contactsUsed: 0,
    paymentId: transaction._id,
  });

  // Update transaction status to success
  transaction.status = "success";
  transaction.gatewayPaymentId = razorpayPaymentId || `pay_manual_${Date.now()}`;
  transaction.subscriptionId = subscription._id;
  transaction.verifiedAt = new Date();
  await transaction.save();

  return {
    alreadyProcessed: false,
    subscription: {
      id: subscription._id,
      _id: subscription._id,
      planName: subscription.planNameSnapshot,
      status: subscription.status,
      startDate: subscription.startDate,
      endDate: subscription.endDate,
      contactLimit: subscription.contactLimitSnapshot,
      contactsRemaining: subscription.contactLimitSnapshot,
    },
    transaction: {
      id: transaction._id,
      orderId: transaction.gatewayOrderId,
      paymentId: transaction.gatewayPaymentId,
      amount: transaction.amount,
      status: transaction.status,
    },
  };
};

/**
 * Handle incoming Razorpay Webhook for asynchronous payment capture reconciliation
 */
export const handleRazorpayWebhookService = async (body, signature) => {
  const webhookSecret = env.RAZORPAY_WEBHOOK_SECRET;

  if (webhookSecret && webhookSecret !== "your_webhook_secret") {
    const expectedSignature = crypto
      .createHmac("sha256", webhookSecret)
      .update(typeof body === "string" ? body : JSON.stringify(body))
      .digest("hex");

    if (expectedSignature !== signature) {
      const error = new Error("Invalid webhook signature");
      error.status = 400;
      throw error;
    }
  }

  const event = typeof body === "string" ? JSON.parse(body) : body;
  const eventType = event.event;

  if (eventType === "order.paid" || eventType === "payment.captured") {
    const paymentEntity = event.payload?.payment?.entity;
    const orderId = paymentEntity?.order_id;

    if (orderId) {
      const transaction = await PaymentTransaction.findOne({ gatewayOrderId: orderId });
      if (transaction && transaction.status !== "success") {
        await verifyPaymentService(transaction.parentId, {
          razorpayOrderId: orderId,
          razorpayPaymentId: paymentEntity.id,
          razorpaySignature: "webhook_verified",
        });
      }
    }
  }

  return { received: true };
};

/**
 * Securely unlock a tutor's contact information
 * Concurrency-safe atomic quota enforcement
 */
export const unlockTutorContactService = async (parentId, tutorId) => {
  if (!tutorId || !mongoose.Types.ObjectId.isValid(tutorId)) {
    const error = new Error("Invalid tutor ID");
    error.status = 400;
    throw error;
  }

  // 1. Verify target tutor exists and fetch details
  let tutor = await Tutor.findById(tutorId).populate("userId", "name phone email profilePhoto");
  if (!tutor) {
    // Also try looking up if tutorId was userId
    tutor = await Tutor.findOne({ userId: tutorId }).populate("userId", "name phone email profilePhoto");
  }

  if (!tutor) {
    const error = new Error("Tutor profile not found");
    error.status = 404;
    throw error;
  }

  // Prevent parent from unlocking self if user happens to be the same
  if (tutor.userId?._id?.toString() === parentId.toString()) {
    const error = new Error("You cannot unlock your own account");
    error.status = 400;
    throw error;
  }

  const now = new Date();

  // 2. Fetch parent's active subscription
  const activeSub = await ParentSubscription.findOne({
    parentId,
    status: "active",
    endDate: { $gt: now },
  }).sort({ endDate: -1 });

  if (!activeSub) {
    const error = new Error(
      "An active parent subscription is required to unlock tutor contact numbers. Please choose a plan."
    );
    error.status = 402;
    error.code = "NO_ACTIVE_SUBSCRIPTION";
    throw error;
  }

  const resolvedTutorId = tutor._id;
  const tutorPhone = tutor.userId?.phone || "";
  const tutorEmail = tutor.userId?.email || "";
  const tutorName = tutor.userId?.name || tutor.headline || "Verified Tutor";

  // Sanitize phone for tel: and WhatsApp
  const cleanPhone = tutorPhone.replace(/[^0-9+]/g, "");
  const waDigits = cleanPhone.replace(/[^0-9]/g, "");
  const formattedWaNumber = waDigits.startsWith("91")
    ? waDigits
    : waDigits.length === 10
    ? `91${waDigits}`
    : waDigits;

  const defaultMsg = encodeURIComponent(
    `Hi ${tutorName}, I found your profile on FastTutors and I would like to connect with you for tuition classes.`
  );
  const whatsappLink = formattedWaNumber
    ? `https://wa.me/${formattedWaNumber}?text=${defaultMsg}`
    : "";
  const telLink = cleanPhone ? `tel:${cleanPhone}` : "";

  // 3. Check if already unlocked in this subscription cycle
  const existingUnlock = await TutorContactUnlock.findOne({
    parentId,
    tutorId: resolvedTutorId,
    subscriptionId: activeSub._id,
  });

  if (existingUnlock) {
    const remaining = Math.max(0, activeSub.contactLimitSnapshot - activeSub.contactsUsed);
    return {
      alreadyUnlocked: true,
      unlockedAt: existingUnlock.unlockedAt,
      tutor: {
        id: resolvedTutorId,
        _id: resolvedTutorId,
        name: tutorName,
        phone: tutorPhone,
        email: tutorEmail,
        telLink,
        whatsappLink,
        profilePhoto: tutor.profilePhoto || tutor.userId?.profilePhoto || "",
        subjects: tutor.subjects || [],
      },
      contactsRemaining: remaining,
      totalAllowance: activeSub.contactLimitSnapshot,
      contactsUsed: activeSub.contactsUsed,
      message: "Tutor contact was already unlocked in your current plan.",
    };
  }

  // 4. Atomic quota decrement guard: contactsUsed must be strictly less than limit
  const updatedSub = await ParentSubscription.findOneAndUpdate(
    {
      _id: activeSub._id,
      status: "active",
      endDate: { $gt: now },
      contactsUsed: { $lt: activeSub.contactLimitSnapshot },
    },
    { $inc: { contactsUsed: 1 } },
    { returnDocument: "after" }
  );

  if (!updatedSub) {
    const error = new Error(
      "Your tutor contact allowance has been exhausted for this subscription cycle. Please upgrade or renew your plan."
    );
    error.status = 403;
    error.code = "QUOTA_EXHAUSTED";
    throw error;
  }

  // 5. Create TutorContactUnlock record
  try {
    const unlockRecord = await TutorContactUnlock.create({
      parentId,
      tutorId: resolvedTutorId,
      subscriptionId: activeSub._id,
      unlockedAt: new Date(),
    });

    const remaining = Math.max(0, updatedSub.contactLimitSnapshot - updatedSub.contactsUsed);

    return {
      alreadyUnlocked: false,
      unlockedAt: unlockRecord.unlockedAt,
      tutor: {
        id: resolvedTutorId,
        _id: resolvedTutorId,
        name: tutorName,
        phone: tutorPhone,
        email: tutorEmail,
        telLink,
        whatsappLink,
        profilePhoto: tutor.profilePhoto || tutor.userId?.profilePhoto || "",
        subjects: tutor.subjects || [],
      },
      contactsRemaining: remaining,
      totalAllowance: updatedSub.contactLimitSnapshot,
      contactsUsed: updatedSub.contactsUsed,
      message: `Contact unlocked successfully! You have ${remaining} contact(s) remaining.`,
    };
  } catch (err) {
    // If compound unique index failed (concurrent request), rollback quota count
    await ParentSubscription.findByIdAndUpdate(activeSub._id, { $inc: { contactsUsed: -1 } });

    // Check if another concurrent request successfully created it
    const concurrentUnlock = await TutorContactUnlock.findOne({
      parentId,
      tutorId: resolvedTutorId,
      subscriptionId: activeSub._id,
    });

    if (concurrentUnlock) {
      const remaining = Math.max(0, activeSub.contactLimitSnapshot - activeSub.contactsUsed);
      return {
        alreadyUnlocked: true,
        unlockedAt: concurrentUnlock.unlockedAt,
        tutor: {
          id: resolvedTutorId,
          _id: resolvedTutorId,
          name: tutorName,
          phone: tutorPhone,
          email: tutorEmail,
          telLink,
          whatsappLink,
          profilePhoto: tutor.profilePhoto || tutor.userId?.profilePhoto || "",
        },
        contactsRemaining: remaining,
        totalAllowance: activeSub.contactLimitSnapshot,
        contactsUsed: activeSub.contactsUsed,
        message: "Tutor contact unlocked.",
      };
    }

    throw err;
  }
};

/**
 * Retrieve paginated list of unlocked tutors for authenticated parent
 */
export const getUnlockedTutorsService = async (parentId, query = {}) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.max(1, Math.min(50, Number(query.limit) || 10));
  const skip = (page - 1) * limit;

  // Check parent's active subscription
  const now = new Date();
  const activeSub = await ParentSubscription.findOne({
    parentId,
    status: "active",
    endDate: { $gt: now },
  });

  const [unlocks, total] = await Promise.all([
    TutorContactUnlock.find({ parentId })
      .sort({ unlockedAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate({
        path: "tutorId",
        select: "userId headline profilePhoto pricing subjects location averageRating isVerified experience",
        populate: {
          path: "userId",
          select: "name phone email",
        },
      })
      .lean(),
    TutorContactUnlock.countDocuments({ parentId }),
  ]);

  const sanitizedList = unlocks.map((item) => {
    const tut = item.tutorId || {};
    const u = tut.userId || {};
    const tutorPhone = u.phone || "";
    const cleanPhone = tutorPhone.replace(/[^0-9+]/g, "");
    const waDigits = cleanPhone.replace(/[^0-9]/g, "");
    const formattedWa = waDigits.startsWith("91")
      ? waDigits
      : waDigits.length === 10
      ? `91${waDigits}`
      : waDigits;

    return {
      unlockId: item._id,
      unlockedAt: item.unlockedAt,
      subscriptionId: item.subscriptionId,
      tutor: {
        id: tut._id,
        _id: tut._id,
        name: u.name || tut.headline || "Tutor",
        headline: tut.headline || "",
        profilePhoto: tut.profilePhoto || "",
        phone: tutorPhone,
        email: u.email || "",
        telLink: cleanPhone ? `tel:${cleanPhone}` : "",
        whatsappLink: formattedWa
          ? `https://wa.me/${formattedWa}?text=${encodeURIComponent("Hi, I found your profile on FastTutors.")}`
          : "",
        city: tut.location?.city || "",
        subjects: tut.subjects || [],
        hourlyRate: tut.pricing?.hourlyRate || 0,
        averageRating: tut.averageRating || 5,
        isVerified: tut.isVerified || false,
      },
    };
  });

  return {
    unlockedTutors: sanitizedList,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
    hasActiveSubscription: Boolean(activeSub),
  };
};

/**
 * Check if a specific tutor is already unlocked by the parent
 */
export const checkTutorUnlockStatusService = async (parentId, tutorId) => {
  if (!parentId || !tutorId) {
    return { isUnlocked: false };
  }

  const now = new Date();
  const activeSub = await ParentSubscription.findOne({
    parentId,
    status: "active",
    endDate: { $gt: now },
  });

  if (!activeSub) {
    return { isUnlocked: false, hasActiveSubscription: false };
  }

  const unlock = await TutorContactUnlock.findOne({
    parentId,
    tutorId,
    subscriptionId: activeSub._id,
  });

  return {
    isUnlocked: Boolean(unlock),
    hasActiveSubscription: true,
    contactsRemaining: Math.max(0, activeSub.contactLimitSnapshot - activeSub.contactsUsed),
  };
};

/**
 * Get payment and billing history for authenticated parent
 */
export const getParentPaymentHistoryService = async (parentId) => {
  const transactions = await PaymentTransaction.find({ parentId })
    .populate("planId", "name slug price contactLimit durationDays")
    .sort({ createdAt: -1 })
    .lean();

  return transactions.map((tx) => ({
    id: tx._id,
    orderId: tx.gatewayOrderId,
    paymentId: tx.gatewayPaymentId,
    planName: tx.planId?.name || "Subscription Plan",
    amount: tx.amount,
    amountFormatted: Math.round(tx.amount / 100),
    currency: tx.currency || "INR",
    status: tx.status,
    verifiedAt: tx.verifiedAt || tx.createdAt,
    createdAt: tx.createdAt,
  }));
};
