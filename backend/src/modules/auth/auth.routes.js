
import express from 'express'
import { forgotPassword, getCurrentUser, loginUser, logoutUser, refreshAccessToken, registerUser, resetPassword, verifyForgotOtp, verifyOtp } from './auth.controller.js';
import authenticateUser from '../../app/middlewares/authenticateUser.js';

const router=express.Router();

router.post('/register',registerUser);
router.post("/forgot-password",forgotPassword);
router.post("/verify-forgot-otp",verifyForgotOtp);
router.post("/reset-password",resetPassword);

router.post("/verify-otp", verifyOtp);
router.post("/login", loginUser);
router.post("/logout",authenticateUser,logoutUser);
router.get("/me",authenticateUser,getCurrentUser);

router.post("/refresh-token",refreshAccessToken);

export  default router;

