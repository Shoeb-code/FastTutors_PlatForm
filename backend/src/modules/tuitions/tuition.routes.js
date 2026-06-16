import express from "express";

import { getRecentTuitions, getTuitionsBySubject,} from "./tuition.controller.js";

const router = express.Router();

/* PUBLIC */
router.get("/recent",getRecentTuitions);
router.get("/subject/:subject",getTuitionsBySubject);

export default router;