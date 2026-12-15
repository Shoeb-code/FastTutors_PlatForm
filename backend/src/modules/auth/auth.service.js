
import bcrypt from 'bcryptjs'
import User from './auth.model.js';
import generateOtp from '../../app/utils/generateOtp.js';
import redisClient from '../../app/config/redis.js';
import sendOtpMail from '../../app/utils/sendOtpMail.js';
import generateTokens from '../../app/utils/generateTokens.js';
import generateAccessToken from '../../app/utils/generateAccessToken.js';
import Tutor from '../tutors/tutor.model.js';
import { env } from '../../app/config/env.js';
import Parent from '../students/parent.model.js';
import jwt from "jsonwebtoken";



 export const registerUserService = async (payload)=>{

    const {name, email, phone, password, role } =payload;

    if(! name || ! email || ! phone || !password || !role ){
         const err = new Error("User info Missing");
         err.status = 400;
         throw err;
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedPhone = String(phone).trim();

     const existingUser= await User.findOne({
        $or:[{email: normalizedEmail},{phone: normalizedPhone}],
     });

     if (existingUser) {
        const msg =
          existingUser.email === normalizedEmail
            ? "An account with this email already exists."
            : "An account with this phone number already exists.";
        const err = new Error(msg);
        err.status = 409;
        throw err;
      }

    /* ---------------- HASH PASSWORD ---------------- */

    const hashedPassword = await bcrypt.hash(password, 10);
    const otp = generateOtp();
    const redisKey = `otp:${normalizedEmail}`;
    const attemptKey = `otp:attempts:${normalizedEmail}`;

    // Store OTP in Redis with 120 seconds (2 minutes) expiration
    await redisClient.setEx(
      redisKey,
      120, // 2 MINUTES (120 SECONDS)
      JSON.stringify({
        otp,
        userData: { name: name.trim(), email: normalizedEmail, phone: normalizedPhone, password: hashedPassword, role },
      })
    );

    // Reset attempt counter
    await redisClient.del(attemptKey);

    await sendOtpMail(normalizedEmail, otp);
    return {
      email: normalizedEmail,
      message: "OTP sent successfully",
    };
 }

 /* ---------------- RESEND OTP SERVICE ---------------- */
 export const resendOtpService = async (payload) => {
   const { email } = payload;
   if (!email) {
     throw new Error("Email is required");
   }

   const normalizedEmail = email.toLowerCase().trim();
   const redisKey = `otp:${normalizedEmail}`;
   const attemptKey = `otp:attempts:${normalizedEmail}`;
   const forgotKey = `forgot:${normalizedEmail}`;

   const regSession = await redisClient.get(redisKey);
   const forgotSession = await redisClient.get(forgotKey);

   if (!regSession && !forgotSession) {
     throw new Error("OTP session expired or not found. Please register again.");
   }

   const newOtp = generateOtp();

   if (regSession) {
     const parsedData = JSON.parse(regSession);
     // Reset OTP with fresh 120s (2 minutes) expiration
     await redisClient.setEx(
       redisKey,
       120, // 2 MINUTES (120 SECONDS)
       JSON.stringify({
         ...parsedData,
         otp: newOtp,
       })
     );
     await redisClient.del(attemptKey);
     await sendOtpMail(normalizedEmail, newOtp);
   } else if (forgotSession) {
     const parsedData = JSON.parse(forgotSession);
     await redisClient.setEx(
       forgotKey,
       120, // 2 MINUTES (120 SECONDS)
       JSON.stringify({
         ...parsedData,
         otp: newOtp,
       })
     );
     await sendOtpMail(normalizedEmail, newOtp);
   }

   return {
     email: normalizedEmail,
     message: "New OTP generated and sent successfully",
   };
 };

 // verify Otp
 export const  verifyOtpService= async(payload)=>{
  const  {email,otp} = payload
     if(!email || !otp){
      throw new Error (" Email and OTP are required ")
     }
     const normalizedEmail = email.toLowerCase().trim();
     // Redis Key 
     const redisKey =`otp:${normalizedEmail}`;
     const attemptKey = `otp:attempts:${normalizedEmail}`;

     // get Otp session from Redis 
     const otpSession = await redisClient.get(redisKey);

     if(!otpSession){
       throw new Error("Otp Expired or not found")
     }

     const attempts = await redisClient.incr(attemptKey);

     if(attempts===1){
      await redisClient.expire(attemptKey,300); 
    }

      if(attempts>5){
        await redisClient.del(redisKey);
        await redisClient.del(attemptKey);

        throw new Error("Too many invalid attempts. Please request a new OTP.");

      }

     
     // parse stored data 
     const parsedData= JSON.parse(otpSession);
     // verify otp 
    if(String(parsedData.otp)!==String(otp)) throw new Error("Invalid OTP");

    const {userData} =parsedData;

    const existingUser= await User.findOne({
      $or: [
        {email: userData.email},
        {phone: userData.phone }
      ]
    })
    if (existingUser) {
        await redisClient.del(redisKey);
        await redisClient.del(attemptKey);
      throw new Error("User already exists");
    }
    // create a new user 
    const newUser = await User.create({...userData,isEmailVerified:true});
    
    let tutor = null;
    if (newUser.role ==="tutor") {
      tutor = await Tutor.create({userId:newUser._id,});
    } 
    // Delete OTP from Redis after successful verification
    await redisClient.del(redisKey);
    await redisClient.del(attemptKey);

    const tokenPayload = {
      id: newUser._id,
      email: newUser.email,
      role: newUser.role,
    };

    const tokens = generateTokens(tokenPayload);

    if (redisClient.isOpen) {
      try {
        await redisClient.setEx(`refresh:${newUser._id}`, 7 * 24 * 60 * 60, tokens.refreshToken);
      } catch (err) {
        console.warn("Redis token save skipped:", err.message);
      }
    }
    
    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        phone: newUser.phone,
        fastCoins: tutor?.fastCoins ?? 0,
      },
      message: "Account verified successfully",
    };

 }



 // auth login service 
export const loginUserService = async (payload) => {

  const { email, password } = payload;
  if (!email || !password) {
    const err = new Error("Email and password are required");
    err.status = 400;
    throw err;
  }

  const user = await User.findOne({email}).select("+password");

  if (!user) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const isPasswordMatch = await bcrypt.compare(password,user.password);

  if (!isPasswordMatch) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const tokenPayload = {
    id:user._id,
    email: user.email,
    role: user.role,
  }; 
     
  const tutor= await Tutor.findOne({userId: user._id})
 

     const tokens = generateTokens(tokenPayload);
     
     if (redisClient.isOpen) {
       try {
         await redisClient.setEx(`refresh:${user._id}`, 7 * 24 * 60 * 60, tokens.refreshToken);
       } catch (err) {
         console.warn("Redis token save skipped:", err.message);
       }
     }


  return {
    accessToken:tokens.accessToken,
    refreshToken:tokens.refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone:user.phone,
      fastCoins:tutor?.fastCoins ?? 0,
    },
  };
};


export const logoutUserService = async (userId) => {
    const redisKey = `refresh:${userId}`;
    // delete refresh token
    await redisClient.del(redisKey);
    return {
      message:
        "Logged out successfully",
    };
  };

// refresh token
export const refreshTokenService = async (refreshToken) => {

  if (!refreshToken) {
    throw new Error("Refresh token required");
  }

  let decoded;

 try {
  decoded = jwt.verify(refreshToken, env.JWT_REFRESH_SECRET);
} catch (err) {
 
  throw err;
}

  if (redisClient.isOpen) {
    try {
      const redisKey = `refresh:${decoded.id}`;
      const storedToken = await redisClient.get(redisKey);
      if (storedToken && storedToken !== refreshToken) {
        throw new Error("Refresh token mismatch");
      }
    } catch (err) {
      if (err.message === "Refresh token mismatch") throw err;
      console.warn("Redis check bypassed during refresh token:", err.message);
    }
  }
  let account;
  if (decoded.role === "parent") {
    account = await Parent.findById(decoded.id);
  } else {
    account = await User.findById(decoded.id);
  }
  if (!account) {
    account = (await Parent.findById(decoded.id)) || (await User.findById(decoded.id));
  }
  if (!account) {
    throw new Error("User not found");
  }
  return {
    accessToken: generateAccessToken({
      id: account._id,
      email: account.email,
      role: account.role || decoded.role || "user",      
    }),
  };
};


  export const forgotPasswordService = async (payload) => {
    const { email } = payload;
    if (!email) {
      throw new Error("Email is required");
    }
    const user = await User.findOne({email,});
    if (!user) {
      throw new Error( "No account found with this email" );
    }
    const otp = generateOtp();
    // redis key
    const redisKey =`forgot:${email}`
    ;
    // check existing otp
    const existingOtp =await redisClient.get(redisKey);

    if (existingOtp) {
      throw new Error( "OTP already sent. Please wait before requesting again." );
    }

    // store otp in redis
    await redisClient.setEx(redisKey,300, JSON.stringify({otp,email,}));

    // send otp mail
    await sendOtpMail(email,otp);

    return {message:"OTP sent successfully",email,};
  };

  export const verifyForgotOtpService = async ( payload ) => {

    const {email,otp,} = payload;

    // validation
    if (!email ||!otp) {
      throw new Error( "Email and OTP are required");
    }

    // redis key
    const redisKey =`forgot:${email}`;

    // get otp
    const otpSession = await redisClient.get(redisKey);

    if (!otpSession) {
      throw new Error( "OTP expired or not found");
    }

    // parse data
    const parsedData = JSON.parse(otpSession);

    // verify otp
    if (String(parsedData.otp) !==String(otp)) {
      throw new Error("Invalid OTP");
    }
    // user exists?
    const user =await User.findOne({email,});
    if (!user) {
      throw new Error("User not found");
    }
    return {message:"OTP verified successfully", };
  };


  export const resetPasswordService =async (payload) => {

    const {email,password,} = payload;

    if (!email ||!password) {
      throw new Error("Email and password are required");
    }
    if (password.length <6) {
      throw new Error("Password must be at least 6 characters");
    }
    const redisKey =`forgot:${email}`;

    const otpSession = await redisClient.get(redisKey );

    if (!otpSession) {
      throw new Error("Session expired. Please verify OTP again.");
    }
    
    const user = await User.findOne({email,}).select("+password");
    if (!user) {
      throw new Error("User not found");
    }
    
    const hashedPassword = await bcrypt.hash(password,10);

    user.password =hashedPassword;
    await user.save();
    
    await redisClient.del( redisKey);
    return {message:"Password reset successfully",};
  };