import express from "express";

import { applyTuition, getRecentTuitions, getSingleTuition, getTuitionsBySubject, unlockContactController, unsubscribeAlertsController,} from "./tuition.controller.js";
import authenticateUser from "../../app/middlewares/authenticateUser.js";
import { optionalAuth } from "../../app/middlewares/optionalAuth.js";

const router = express.Router();

/* PUBLIC */
router.get("/recent",getRecentTuitions);
router.get("/subject/:subject",getTuitionsBySubject);
router.get("/alerts/unsubscribe", unsubscribeAlertsController);
router.post("/alerts/unsubscribe", unsubscribeAlertsController);
router.post("/apply/:tuitionId",authenticateUser,applyTuition);
router.get("/:id",optionalAuth,getSingleTuition);
router.post("/unlock-contact/:id",authenticateUser,unlockContactController);

export default router;