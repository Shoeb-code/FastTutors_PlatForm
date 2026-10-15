import { env } from "../../app/config/env.js";
import User from "./auth.model.js";
import Tutor from "../tutors/tutor.model.js";
import { forgotPasswordService, loginUserService, logoutUserService, refreshTokenService, registerUserService, resendOtpService, resetPasswordService, verifyForgotOtpService, verifyOtpService } from "./auth.service.js";

export const registerUser = async(req,res,next)=>{
  
    try {
           const data=req.body;
           const result = await registerUserService(data);
            
           res.status(201).json({
            success: true, 
            message: "OTP sent successfully",
            data: result,
           })

    } catch (error) {
         console.log("register Error",error)
         next(error);
    }
}

/* ---------------- VERIFY OTP ---------------- */

export const verifyOtp = async (req, res, next) => {
    try {
      const result = await verifyOtpService(req.body);
      const isProduction = env.NODE_ENV === "production";

      if (result.accessToken && result.refreshToken) {
        /* ACCESS TOKEN */
        res.cookie("accessToken", result.accessToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: isProduction ? "none" : "lax",
          maxAge: 15 * 60 * 1000,
        });

        /* REFRESH TOKEN */
        res.cookie("refreshToken", result.refreshToken, {
          httpOnly: true,
          secure: isProduction,
          sameSite: isProduction ? "none" : "lax",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });
      }
       
      res.status(200).json({
        success: true,
        message: result.message || "Account verified successfully",
        user: result.user,
        data: result,
      });
  
    } catch (error) {
        console.log("Otp verify error", error);
      next(error);
    }
  };

/* ---------------- RESEND OTP ---------------- */

export const resendOtp = async (req, res, next) => {
    try {
      const result = await resendOtpService(req.body);
      res.status(200).json({
        success: true,
        message: result.message || "OTP resent successfully",
        data: result,
      });
    } catch (error) {
      console.log("Resend OTP error:", error);
      next(error);
    }
  };

  export const loginUser = async (req,res,next) => {
    try {
      const result = await loginUserService(req.body);
      const isProduction = env.NODE_ENV === "production"
  
      /* ACCESS TOKEN */
      res.cookie("accessToken",result.accessToken,
        {
          httpOnly:true,
          secure:isProduction,
          sameSite: isProduction? "none":"lax",
          maxAge:15 * 60 * 1000,
        }
      );
  
      /* REFRESH TOKEN */
      res.cookie("refreshToken",result.refreshToken,
        { httpOnly:true,
          secure:isProduction,
          sameSite:isProduction ? "none":"lax",
          maxAge:7 *24 *60 *60 *1000,
        }
      );
  
      return res.status(200).
      json({
          success:true,
          message: "Login successful",
          user:result.user,
        });
  
    } catch (error) {
      console.log("loginUser error",error);
      next(error);
    }
  };


export const logoutUser = async (req, res, next) => {
  try {

    await logoutUserService(req.user.id);

    const isProduction = env.NODE_ENV === "production";

    res.clearCookie("accessToken", {
      httpOnly: true,
      sameSite:isProduction ? "none": "lax",
      secure: isProduction,
    });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      sameSite:isProduction ? "none": "lax",
      secure: isProduction,
    });

    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });

  } catch (error) {
    next(error);
  }
};

  export const refreshAccessToken =async (req,res) => {

  try {

    const refreshToken = req.cookies?.refreshToken || req.body?.refreshToken;

    /* NO TOKEN */
    if (!refreshToken) {
      return res.status(401).json({
          success:false,
          message:"No refresh token",
        });
    }

    const result = await refreshTokenService(refreshToken);

    const isProduction = env.NODE_ENV === "production";

    /* NEW ACCESS TOKEN */
    res.cookie("accessToken",result.accessToken,{
        httpOnly:true,
        secure:isProduction,
        sameSite:isProduction ? "none" : "lax",
        maxAge:15 * 60 *1000,
      }
    );

    return res.status(200).json({
        success:true,
        message:"Token refreshed",
        accessToken: result.accessToken,
      });

  } catch (error) {
         console.log("===== REFRESH ERROR =====");
         console.log(error);
    return res.status(401).json({
        success:false,
        message:"Session expired",
      });
  }
};

export const getCurrentUser = async(req,res) => {
  try {
    const userId = req.user.id || req.user._id;
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const userObj = user.toObject();
    userObj.id = user._id;

    if (user.role === "tutor") {
      const tutor = await Tutor.findOne({ userId: user._id }).select("fastCoins profilePhoto");
      userObj.fastCoins = tutor?.fastCoins ?? 0;
      if (tutor?.profilePhoto && !userObj.profilePhoto) {
        userObj.profilePhoto = tutor.profilePhoto;
      }
    }

    return res.status(200).json({ success: true, user: userObj });
  } catch (
    error
  ) {
    console.log("getCurrentUser error ->",error);
    return res.status(500).json({success:false,message:error.message,});
  }
};

export const forgotPassword = async (req, res) => {
    try {
      const response = await forgotPasswordService(req.body);
      res.status(200).json({success: true,...response,});
    } catch (error) {
      res.status(400).json({success: false, message:error.message,});
    }
  };

  export const verifyForgotOtp =async (req,res) => {
    try {
      const response = await verifyForgotOtpService(req.body);
      res.status(200).json({success: true,...response,});
    } catch (error) {
      res.status(400).json({
        success: false,
        message:error.message,
      });
    }
  };

  export const resetPassword =async (req,res) => {
    try {
      const response =await resetPasswordService(req.body);
      res.status(200).json({success: true,...response,});

    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };