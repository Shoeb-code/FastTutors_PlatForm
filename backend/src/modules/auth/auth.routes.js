
import express from 'express'
import { loginUser, logoutUser, refreshAccessToken, registerUser, verifyOtp } from './auth.controller.js';
import authenticateUser from '../../app/middlewares/authenticateUser.js';

const router=express.Router();

router.post('/register',registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/login", loginUser);
router.post("/logout",authenticateUser,logoutUser);

router.post("/refresh-token",refreshAccessToken);
export  default router;

