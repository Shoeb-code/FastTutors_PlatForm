import express from "express";
import authenticateUser from "../../app/middlewares/authenticateUser.js";
import optionalAuth from "../../app/middlewares/optionalAuth.js";
import requireParent from "../../app/middlewares/requireParent.js";
import {
  checkTutorUnlockStatus,
  createSubscriptionOrder,
  demoSubscribe,
  getActiveSubscription,
  getPaymentHistory,
  getPublicPlans,
  getUnlockedTutors,
  handleWebhook,
  unlockTutorContact,
  verifyPayment,
} from "./subscription.controller.js";

const router = express.Router();

/* ---------------- PUBLIC ROUTES ---------------- */
router.get("/plans", getPublicPlans);
router.post("/webhook", express.raw({ type: "application/json" }), handleWebhook);

/* ---------------- PARENT PROTECTED ROUTES ---------------- */
router.get("/my-subscription", authenticateUser, requireParent, getActiveSubscription);
router.post("/subscribe", authenticateUser, requireParent, demoSubscribe);
router.post("/demo-subscribe", authenticateUser, requireParent, demoSubscribe);
router.post("/create-order", authenticateUser, requireParent, createSubscriptionOrder);
router.post("/verify-payment", authenticateUser, requireParent, verifyPayment);
router.get("/payment-history", authenticateUser, requireParent, getPaymentHistory);

/* ---------------- CONTACT UNLOCK ROUTES ---------------- */
router.post("/unlock-contact/:tutorId", authenticateUser, requireParent, unlockTutorContact);
router.get("/unlocked-tutors", authenticateUser, requireParent, getUnlockedTutors);
router.get("/unlock-status/:tutorId", optionalAuth, checkTutorUnlockStatus);

export default router;
