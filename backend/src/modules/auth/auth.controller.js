import { registerUserService, verifyOtpService } from "./auth.service.js";

export const registerUser = async(req,res)=>{
  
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

      res.status(200).json({
        success: true,
        message: "Account verified successfully",
        data: result,
      });
  
    } catch (error) {
        console.log("Otp verify error",error)
      next(error);
    }
  };

  export const loginUser = async (req, res, next) => {
    try {
      const result = await loginUserService(req.body);
  
      res.status(200).json({
        success: true,
        message: "Login successful",
        data: result,
      });
  
    } catch (error) {
      console.log("loginUser error",error);
      next(error);
    }
  };