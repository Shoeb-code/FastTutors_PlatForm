import express from "express";

import {
  autocomplete,
  reverseGeocode,
} from "./location.controller.js";

const router = express.Router();

router.get("/autocomplete", autocomplete);

router.get("/reverse", reverseGeocode);

export default router;