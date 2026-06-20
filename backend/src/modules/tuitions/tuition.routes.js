import express from "express";

import { applyTuition, getRecentTuitions, getTuitionsBySubject,} from "./tuition.controller.js";
import authenticateUser from "../../app/middlewares/authenticateUser.js";

const router = express.Router();

/* PUBLIC */
router.get("/recent",getRecentTuitions);
router.get("/subject/:subject",getTuitionsBySubject);
router.post("/apply/:tuitionId",authenticateUser,applyTuition);

export default router;