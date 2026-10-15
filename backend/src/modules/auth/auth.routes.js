
import express from 'express'
import { forgotPassword, getCurrentUser, loginUser, logoutUser, 
    refreshAccessToken, registerUser, resendOtp, resetPassword,  verifyForgotOtp, verifyOtp }
     from './auth.controller.js';
import authenticateUser from '../../app/middlewares/authenticateUser.js';
import { loginRateLimiter, verifyOtpRateLimiter, forgotPasswordRateLimiter, refreshTokenRateLimiter }
 from '../../app/middlewares/rateLimiter.js';

const router=express.Router();

router.post('/register',registerUser);
router.post("/forgot-password",forgotPasswordRateLimiter,forgotPassword);

router.post("/verify-forgot-otp",verifyOtpRateLimiter,verifyForgotOtp);
router.post("/reset-password",resetPassword);

router.post("/verify-otp",verifyOtpRateLimiter,verifyOtp);
router.post("/resend-otp",resendOtp);
router.post("/login",loginRateLimiter,loginUser);

router.post("/logout",authenticateUser,logoutUser);
router.get("/me",authenticateUser,getCurrentUser);

router.post("/refresh-token",refreshTokenRateLimiter,refreshAccessToken);

export  default router;

