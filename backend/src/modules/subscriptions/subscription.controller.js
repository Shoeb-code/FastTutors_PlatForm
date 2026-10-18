import {
  checkTutorUnlockStatusService,
  createSubscriptionOrderService,
  getActiveSubscriptionService,
  getParentPaymentHistoryService,
  getPublicPlansService,
  getUnlockedTutorsService,
  handleRazorpayWebhookService,
  subscribePlanDemoService,
  unlockTutorContactService,
  verifyPaymentService,
} from "./subscription.service.js";

/**
 * Public: Get active subscription plans
 */
export const getPublicPlans = async (req, res, next) => {
  try {
    const plans = await getPublicPlansService();
    return res.status(200).json({
      success: true,
      message: "Subscription plans retrieved successfully",
      data: plans,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Get current subscription status
 */
export const getActiveSubscription = async (req, res, next) => {
  try {
    const data = await getActiveSubscriptionService(req.user.id);
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Direct subscription activation in Demo Mode (no real money deducted)
 */
export const demoSubscribe = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const result = await subscribePlanDemoService(req.user.id, planId);
    return res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Create payment order
 */
export const createSubscriptionOrder = async (req, res, next) => {
  try {
    const { planId } = req.body;
    const orderData = await createSubscriptionOrderService(req.user.id, planId);
    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      data: orderData,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Verify Razorpay signature and activate subscription
 */
export const verifyPayment = async (req, res, next) => {
  try {
    const result = await verifyPaymentService(req.user.id, req.body);
    return res.status(200).json({
      success: true,
      message: result.message || "Payment verified and subscription activated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Public/Webhook: Handle Razorpay server-to-server webhook
 */
export const handleWebhook = async (req, res, next) => {
  try {
    const signature = req.headers["x-razorpay-signature"];
    const result = await handleRazorpayWebhookService(req.body, signature);
    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Unlock tutor contact information
 */
export const unlockTutorContact = async (req, res, next) => {
  try {
    const { tutorId } = req.params;
    const result = await unlockTutorContactService(req.user.id, tutorId);
    return res.status(200).json({
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Get unlocked tutors directory
 */
export const getUnlockedTutors = async (req, res, next) => {
  try {
    const data = await getUnlockedTutorsService(req.user.id, req.query);
    return res.status(200).json({
      success: true,
      message: "Unlocked tutors retrieved successfully",
      data: data.unlockedTutors,
      pagination: data.pagination,
      hasActiveSubscription: data.hasActiveSubscription,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Check if specific tutor is unlocked
 */
export const checkTutorUnlockStatus = async (req, res, next) => {
  try {
    const { tutorId } = req.params;
    const data = await checkTutorUnlockStatusService(req.user?.id, tutorId);
    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Parent: Get payment history
 */
export const getPaymentHistory = async (req, res, next) => {
  try {
    const history = await getParentPaymentHistoryService(req.user.id);
    return res.status(200).json({
      success: true,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};
