import express from "express";

import authenticateUser from "../../app/middlewares/authenticateUser.js";

import { getPurchaseHistory, getTutorProfile, updateTutorProfile, uploadTutorMedia,} from "./tutor.controller.js";
import upload from "../../app/middlewares/upload.middleware.js";

const router = express.Router();
router.get("/profile",authenticateUser,getTutorProfile);
router.patch("/edit-profile",authenticateUser,updateTutorProfile);
router.post("/upload-media",authenticateUser,upload.single("profilePhoto"),uploadTutorMedia);

/* FAST COINS */
router.get("/coins/history",authenticateUser,getPurchaseHistory);

export default router;