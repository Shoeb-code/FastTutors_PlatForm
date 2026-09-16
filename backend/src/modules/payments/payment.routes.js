
import express from "express"
import authenticateUser from "../../app/middlewares/authenticateUser.js"

import { createFastCoinOrder } from "./payment.controller.js"

const router = express.Router();

router.post("/fastcoins/order",authenticateUser,createFastCoinOrder)

export default router