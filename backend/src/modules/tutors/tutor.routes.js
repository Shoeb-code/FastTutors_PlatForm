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



// public can see 
router.get('/',getAllTutors);
router.get("/:id",getTutorById);


export default router;