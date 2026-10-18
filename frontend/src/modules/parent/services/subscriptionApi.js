// src/modules/parent/services/subscriptionApi.js
import api from "../../../services/api";

/**
 * Fetch available parent subscription tiers
 */
export const getSubscriptionPlansApi = async () => {
  const response = await api.get("/subscription/plans");
  return response.data;
};

/**
 * Get active subscription details and remaining contact quota for authenticated parent
 */
export const getActiveSubscriptionApi = async () => {
  const response = await api.get("/subscription/my-subscription");
  return response.data;
};

/**
 * Direct subscription activation in Demo Mode (no real money deducted)
 */
export const subscribePlanDemoApi = async (planId) => {
  const response = await api.post("/subscription/subscribe", { planId });
  return response.data;
};

/**
 * Securely unlock a tutor's contact details (uses 1 contact allowance atomically)
 */
export const unlockTutorContactApi = async (tutorId) => {
  const response = await api.post(`/tutors/${tutorId}/unlock-contact`);
  return response.data;
};

/**
 * Check if a tutor is already unlocked by the parent
 */
export const checkTutorUnlockStatusApi = async (tutorId) => {
  const response = await api.get(`/tutors/${tutorId}/unlock-status`);
  return response.data;
};

/**
 * Get paginated list of tutors unlocked by the parent
 */
export const getUnlockedTutorsApi = async (params = {}) => {
  const response = await api.get("/tutors/unlocked", { params });
  return response.data;
};

/**
 * Get parent subscription transaction history
 */
export const getPaymentHistoryApi = async () => {
  const response = await api.get("/subscription/payment-history");
  return response.data;
};
