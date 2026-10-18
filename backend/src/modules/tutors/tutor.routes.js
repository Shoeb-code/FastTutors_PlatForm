import express from "express";

import authenticateUser from "../../app/middlewares/authenticateUser.js";

import { buyFastCoins, getAllTutors, getAppliedTuitionDetails, getAppliedTuitions, getPurchaseHistory, getTutorById, getTutorNotifications, getTutorProfile, updateTutorAlertPreferences, updateTutorProfile, uploadTutorMedia,} from "./tutor.controller.js";
import upload from "../../app/middlewares/upload.middleware.js";

const router = express.Router();
router.get("/profile",authenticateUser,getTutorProfile);
router.patch("/edit-profile",authenticateUser,updateTutorProfile);
router.get("/notifications",authenticateUser,getTutorNotifications);
router.put("/alerts",authenticateUser,updateTutorAlertPreferences);
router.post("/upload-media",authenticateUser,upload.single("profilePhoto"),uploadTutorMedia);

router.get("/applied-tuitions",authenticateUser,getAppliedTuitions);
router.get("/applied-tuitions/:id",authenticateUser,getAppliedTuitionDetails);

/* FAST COINS */
router.get("/coins/history",authenticateUser,getPurchaseHistory);
router.post("/coins/buy",authenticateUser,buyFastCoins);



import requireParent from "../../app/middlewares/requireParent.js";
import optionalAuth from "../../app/middlewares/optionalAuth.js";
import {
  unlockTutorContact,
  getUnlockedTutors,
  checkTutorUnlockStatus,
} from "../subscriptions/subscription.controller.js";

/* PARENT CONTACT UNLOCKS (Must be before /:id) */
router.get("/unlocked", authenticateUser, requireParent, getUnlockedTutors);
router.post("/:tutorId/unlock-contact", authenticateUser, requireParent, unlockTutorContact);
router.get("/:tutorId/unlock-status", optionalAuth, checkTutorUnlockStatus);

// public can see 
router.get('/',getAllTutors);
router.get("/:id",getTutorById);


export default router;