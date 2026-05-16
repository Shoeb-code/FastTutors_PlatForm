import express from "express";

import authenticateUser from "../../app/middlewares/authenticateUser.js";

import { getTutorProfile, updateTutorProfile,} from "./tutor.controller.js";

const router = express.Router();
router.get("/profile",authenticateUser,getTutorProfile);
router.patch("/edit-profile",authenticateUser,updateTutorProfile);

export default router;