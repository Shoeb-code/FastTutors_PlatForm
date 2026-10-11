import express from "express";
import { 
  createQuickTuition, 
  deleteTuition, 
  getCurrentParent, 
  getParentDashboard, 
  getParentEnquiries, 
  getTuitionById, 
  sendParentLoginOtp, 
  sendParentOtp, 
  updateParentProfile, 
  updateTuition, 
  verifyParentLoginOtp, 
  verifyParentOtp,
  addSavedTutor,
  getSavedTutors,
  removeSavedTutor,
} from "./parent.controller.js";
import authenticateUser from "../../app/middlewares/authenticateUser.js";

const router = express.Router();

router.post("/send-otp", sendParentOtp);
router.post("/verify-otp", verifyParentOtp);
router.get("/me", authenticateUser, getCurrentParent);

router.post("/login/send-otp", sendParentLoginOtp);
router.post("/login/verify-otp", verifyParentLoginOtp);

router.get("/dashboard", authenticateUser, getParentDashboard);
router.get("/my-enquiries", authenticateUser, getParentEnquiries);
router.put("/update-profile", authenticateUser, updateParentProfile);

// Saved / Cart Tutors
router.get("/saved-tutors", authenticateUser, getSavedTutors);
router.post("/saved-tutors/:tutorId", authenticateUser, addSavedTutor);
router.delete("/saved-tutors/:tutorId", authenticateUser, removeSavedTutor);

router.get("/tuition/:id", authenticateUser, getTuitionById);
router.put("/tuition/:id", authenticateUser, updateTuition);
router.delete("/tuition/:id", authenticateUser, deleteTuition);
router.post("/quick-tuition", authenticateUser, createQuickTuition);
export default router;