import Tutor from "../tutors/tutor.model.js";
import Tuition from "./tuition.model.js";
import TuitionAlertLog from "./tuitionAlertLog.model.js";
import sendTuitionAlertMail from "../../app/utils/sendTuitionAlertMail.js";

/**
 * Normalizes a PIN code: trims whitespace and ensures string format.
 */
export const normalizePin = (pin) => {
  if (!pin) return "";
  return String(pin).trim().replace(/\s+/g, "");
};

/**
 * Normalizes text: trims whitespace and lowercases.
 */
export const normalizeString = (str) => {
  if (!str) return "";
  return String(str).trim().toLowerCase();
};

/**
 * Escapes regex special characters to prevent regex injection.
 */
export const escapeRegex = (string) => {
  if (!string) return "";
  return String(string).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

/**
 * Finds eligible registered tutors matching a tuition's location preferences.
 *
 * Matching Criteria (OR condition):
 * 1. Exact normalized PIN code match (location.pincode or location.pincodes array)
 * 2. Scoped Area and City match (both area and city match, normalized & case-insensitive)
 * 3. City-wide alerts match (city matches and tutor has notifications.cityWideAlerts === true)
 *
 * Exclusions:
 * - Inactive tutors (status !== "active" or isAvailable === false)
 * - Tutors without valid user accounts or inactive user status
 * - Tutors who unsubscribed from email alerts (notifications.emailAlerts === false)
 * - Accounts without a valid email address
 */
export const findEligibleTutorsForTuition = async (tuition) => {
  if (!tuition || !tuition.address) {
    return [];
  }

  const rawPin = tuition.address.pincode || "";
  const rawCity = tuition.address.city || "";
  const rawArea = tuition.address.area || "";

  const normPin = normalizePin(rawPin);
  const normCity = normalizeString(rawCity);
  const normArea = normalizeString(rawArea);

  const locationOrClauses = [];

  // 1. PIN code match (exact string comparison)
  if (normPin) {
    locationOrClauses.push({ "location.pincode": normPin });
    locationOrClauses.push({ "location.pincodes": normPin });
  }

  // 2. Scoped Area & City match
  if (normCity && normArea) {
    const cityRegex = new RegExp(`^${escapeRegex(normCity)}$`, "i");
    const areaRegex = new RegExp(`^${escapeRegex(normArea)}$`, "i");

    locationOrClauses.push({
      "location.city": cityRegex,
      "location.areas": { $in: [areaRegex] },
    });

    // Also match if tutor has single location.area field
    locationOrClauses.push({
      "location.city": cityRegex,
      "location.area": areaRegex,
    });
  }

  // 3. City-wide alert match (scoped strictly to the same city)
  if (normCity) {
    const cityRegex = new RegExp(`^${escapeRegex(normCity)}$`, "i");
    locationOrClauses.push({
      "location.city": cityRegex,
      "notifications.cityWideAlerts": true,
    });
  }

  // If no location parameters are available, cannot match
  if (locationOrClauses.length === 0) {
    return [];
  }

  // Base eligibility filter
  const filter = {
    status: "active",
    isAvailable: { $ne: false },
    "notifications.emailAlerts": { $ne: false },
    $or: locationOrClauses,
  };

  const candidateTutors = await Tutor.find(filter)
    .populate("userId", "name email status isEmailVerified")
    .lean();

  // Deduplicate and filter out invalid/inactive users
  const uniqueTutorsMap = new Map();

  for (const tutor of candidateTutors) {
    const user = tutor.userId;
    if (!user || !user.email) continue;
    if (user.status && user.status !== "active") continue;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) continue;

    const tutorIdStr = tutor._id.toString();

    // Determine specific match reason
    let isPinMatch = false;
    let isAreaMatch = false;
    let isCityWideMatch = false;

    const tutorPin = normalizePin(tutor.location?.pincode);
    const tutorPins = (tutor.location?.pincodes || []).map(normalizePin);
    if (normPin && (tutorPin === normPin || tutorPins.includes(normPin))) {
      isPinMatch = true;
    }

    const tutorCity = normalizeString(tutor.location?.city);
    const tutorAreas = [
      normalizeString(tutor.location?.area),
      ...(tutor.location?.areas || []).map(normalizeString),
    ].filter(Boolean);

    if (normCity && normArea && tutorCity === normCity && tutorAreas.includes(normArea)) {
      isAreaMatch = true;
    }

    if (normCity && tutorCity === normCity && tutor.notifications?.cityWideAlerts === true) {
      isCityWideMatch = true;
    }

    const matchReasons = [];
    if (isPinMatch) matchReasons.push("pincode");
    if (isAreaMatch) matchReasons.push("area_city");
    if (isCityWideMatch) matchReasons.push("city_wide");

    const matchReason = matchReasons.length > 1 ? "multiple" : matchReasons[0] || "pincode";

    if (!uniqueTutorsMap.has(tutorIdStr)) {
      uniqueTutorsMap.set(tutorIdStr, {
        tutor,
        user,
        matchReason,
      });
    }
  }

  return Array.from(uniqueTutorsMap.values());
};

/**
 * Enqueues tuition alerts for all eligible tutors in TuitionAlertLog collection.
 * Uses atomic upserts to ensure deduplication.
 */
export const enqueueTuitionAlerts = async (tuitionId) => {
  const tuition = await Tuition.findById(tuitionId).lean();
  if (!tuition) {
    console.warn(`[TuitionAlert] Tuition ${tuitionId} not found, skipping alert enqueue.`);
    return { enqueuedCount: 0 };
  }

  const eligibleRecipients = await findEligibleTutorsForTuition(tuition);
  if (!eligibleRecipients.length) {
    return { enqueuedCount: 0 };
  }

  const bulkOps = eligibleRecipients.map(({ tutor, user, matchReason }) => ({
    updateOne: {
      filter: {
        tuitionId: tuition._id,
        tutorId: tutor._id,
      },
      update: {
        $setOnInsert: {
          tuitionId: tuition._id,
          tutorId: tutor._id,
          recipientEmail: user.email.toLowerCase().trim(),
          matchReason,
          status: "pending",
          attempts: 0,
          maxAttempts: 3,
          nextRetryAt: null,
        },
      },
      upsert: true,
    },
  }));

  const result = await TuitionAlertLog.bulkWrite(bulkOps, { ordered: false });
  return {
    enqueuedCount: result.upsertedCount || 0,
    totalEligible: eligibleRecipients.length,
  };
};

/**
 * Processes pending tuition alert emails in batches.
 * Fully non-blocking, resilient, with bounded exponential backoff.
 */
export const processTuitionAlerts = async (tuitionId, batchSize = 20) => {
  const tuition = await Tuition.findById(tuitionId).lean();
  if (!tuition) {
    return { processedCount: 0, successCount: 0, failureCount: 0 };
  }

  // 1. Ensure all eligible tutors are enqueued
  await enqueueTuitionAlerts(tuitionId);

  // 2. Fetch pending alert logs for this tuition
  const pendingLogs = await TuitionAlertLog.find({
    tuitionId: tuition._id,
    status: { $in: ["pending", "failed"] },
    attempts: { $lt: 3 },
    $or: [{ nextRetryAt: null }, { nextRetryAt: { $lte: new Date() } }],
  })
    .populate({
      path: "tutorId",
      populate: { path: "userId", select: "name email status" },
    })
    .limit(batchSize);

  let successCount = 0;
  let failureCount = 0;

  for (const log of pendingLogs) {
    const tutor = log.tutorId;
    const user = tutor?.userId;

    if (!user || !user.email) {
      log.status = "permanent_failure";
      log.lastError = "Tutor user or email missing";
      log.attempts += 1;
      await log.save();
      failureCount += 1;
      continue;
    }

    try {
      await sendTuitionAlertMail({
        recipientEmail: user.email,
        recipientName: user.name || "Tutor",
        tuition,
        unsubscribeToken: tutor.notifications?.unsubscribeToken || "",
      });

      log.status = "sent";
      log.sentAt = new Date();
      log.attempts += 1;
      log.lastError = "";
      log.nextRetryAt = null;
      await log.save();
      successCount += 1;
    } catch (error) {
      failureCount += 1;
      const isPermanent = Boolean(error.isPermanent);
      const attempts = log.attempts + 1;
      log.attempts = attempts;
      log.lastError = error.message || "Email provider error";

      if (isPermanent || attempts >= log.maxAttempts) {
        log.status = "permanent_failure";
        log.nextRetryAt = null;
      } else {
        log.status = "failed";
        // Bounded exponential backoff: 2^attempts * 60 seconds
        const backoffMinutes = Math.min(Math.pow(2, attempts), 30);
        log.nextRetryAt = new Date(Date.now() + backoffMinutes * 60 * 1000);
      }
      await log.save();
    }
  }

  return {
    processedCount: pendingLogs.length,
    successCount,
    failureCount,
  };
};

/**
 * Handles unsubscribe request using tutor's unsubscribe token.
 */
export const unsubscribeAlertsService = async (token) => {
  if (!token || typeof token !== "string") {
    const error = new Error("Invalid unsubscribe token");
    error.statusCode = 400;
    throw error;
  }

  const tutor = await Tutor.findOne({ "notifications.unsubscribeToken": token });
  if (!tutor) {
    const error = new Error("Tutor profile not found for the provided token");
    error.statusCode = 404;
    throw error;
  }

  tutor.notifications.emailAlerts = false;
  await tutor.save();

  return {
    success: true,
    message: "Successfully unsubscribed from tuition email alerts.",
  };
};

/**
 * Updates alert preferences for an authenticated tutor.
 */
export const updateTutorAlertPreferencesService = async (userId, preferences) => {
  const tutor = await Tutor.findOne({ userId });
  if (!tutor) {
    const error = new Error("Tutor profile not found");
    error.statusCode = 404;
    throw error;
  }

  if (typeof preferences.emailAlerts === "boolean") {
    tutor.notifications.emailAlerts = preferences.emailAlerts;
  }
  if (typeof preferences.cityWideAlerts === "boolean") {
    tutor.notifications.cityWideAlerts = preferences.cityWideAlerts;
  }
  if (Array.isArray(preferences.areas)) {
    tutor.location.areas = preferences.areas.map(normalizeString).filter(Boolean);
  }
  if (Array.isArray(preferences.pincodes)) {
    tutor.location.pincodes = preferences.pincodes.map(normalizePin).filter(Boolean);
  }

  await tutor.save();
  return tutor.notifications;
};
