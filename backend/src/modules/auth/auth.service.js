
import bcrypt from 'bcryptjs'
import User from './auth.model.js';
import generateOtp from '../../app/utils/generateOtp.js';
import redisClient from '../../app/config/redis.js';
import sendOtpMail from '../../app/utils/sendOtpMail.js';
import generateTokens from '../../app/utils/generateTokens.js';
import generateAccessToken from '../../app/utils/generateAccessToken.js';
import Tutor from '../tutors/tutor.model.js';
import { env } from '../../app/config/env.js';



 export const registerUserService = async (payload)=>{
    const {name, email, phone, password, role } =payload;
    if(! name || ! email || ! phone || !password || !role ){
         throw new Error("User info Missing")
    };

     const existingUser= await User.findOne({
        $or:[{email},{phone}],
     });

     if (existingUser) {
        throw new Error("User already exists");
      }

    /* ---------------- HASH PASSWORD ---------------- */

    const hashedPassword = await bcrypt.hash(password,10);

    const otp = generateOtp();

    const redisKey = `otp:${email}`;

    const existingOtpSession = await redisClient.get(redisKey);

    if (existingOtpSession) {
      throw new Error(
        "OTP already sent. Please wait before requesting again."
      );
    }

    await redisClient.setEx(
      redisKey,
      300, // 5 MINUTES
      JSON.stringify({otp,
        userData: {name,email,phone,password: hashedPassword,role,},
      })
    );

    await sendOtpMail(email, otp);
    return {
      email,
      message: "OTP sent successfully",
    };

 }

 // verify Otp
 export const  verifyOtpService= async(payload)=>{
  const  {email,otp} = payload
     if(!email || !otp){
      throw new Error (" Email and OTP are required ")
     }
     // Redis Key 
     const redisKey =`otp:${email}`;
     // get Otp session from Redis 
     const otpSession = await redisClient.get(redisKey);

     if(!otpSession){
       throw new Error("Otp Expired or not found ")
     }
     // parse stored data 
     const parsedData= JSON.parse(otpSession);
     // verify otp 
    if(String(parsedData.otp)!==String(otp)) throw new Error("Invalid OTP");
    const {userData} =parsedData;

    const existingUser= await User.findOne({
      $or:[{email: userData.email},{ phone: userData.phone }]
    })
    if (existingUser) {
      throw new Error("User already exists");
    }
    // create a new user 
    const newUser = await User.create({...userData,isEmailVerified:true});
    /* CREATE TUTOR PROFILE */
  if (newUser.role ==="tutor") {
    await Tutor.create({userId:newUser._id,});
  } 
    // Delete OTP from Redis after successful verification
     await redisClient.del(redisKey);
     return {
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
      message: "Account verified successfully",
    };

 }



 // auth login service 
export const loginUserService = async (payload) => {
  const { email, password } =payload;

  // Validate input
  if (!email || !password) {
    throw new Error( "Email and password are required");
  }

  // Find user
  const user = await User.findOne({email}).select("+password");

  if (!user) {
    throw new Error("Invalid email or password");
  }
 
  // Compare password
  const isPasswordMatch =await bcrypt.compare(password,user.password);

  if (!isPasswordMatch) {
    throw new Error("Invalid email or password" );
  }

  const tokenPayload = {
    id: user._id,
    email: user.email,
    role: user.role,
  };
  // Generate JWT Token
    const tokens = generateTokens(tokenPayload);

    //save refresh token in Redis 
     await redisClient.setEx(`refresh:${user._id}`,7*24*60*60,tokens.refreshToken)
    
  // Return response
  return {
    accessToken:tokens.accessToken,
    refreshToken:tokens.refreshToken,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone:user.phone,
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
export const refreshTokenService =async (payload) => {
    const { refreshToken,} = payload;

    if ( !refreshToken) {
      throw new Error("Refresh token required");
    }

    // Verify refresh token
    const decoded =jwt.verify(refreshToken,env.JWT_REFRESH_SECRET);

    // Redis key
    const redisKey = `refresh:${decoded.id}`;

    // get stored token
    const storedToken = await redisClient.get(redisKey);

    if (!storedToken) {
      throw new Error("Invalid refresh token");
    }

    // Match token
    if ( storedToken !== refreshToken) {
      throw new Error("Refresh token mismatch");
    }

    // Find user
    const user =await User.findById(decoded.id);

    if (!user) {
      throw new Error("User not found");
    }

    // Generate new access token
    const accessToken =  generateAccessToken(user);

    return {
      accessToken,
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
    const redisKey =`forgot:${email}`;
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
    // validation
    if (!email ||!password) {
      throw new Error("Email and password are required");
    }

    // password validation
    if (password.length <6) {
      throw new Error("Password must be at least 6 characters");
    }

    // redis key
    const redisKey =`forgot:${email}`;

    // check otp verified session
    const otpSession = await redisClient.get(redisKey );

    if (!otpSession) {
      throw new Error("Session expired. Please verify OTP again.");
    }
    // user exists
    const user = await User.findOne({email,}).select("+password");
    if (!user) {
      throw new Error("User not found");
    }
    // hash new password
    const hashedPassword = await bcrypt.hash(password,10);
    // update password
    user.password =hashedPassword;
    await user.save();
    // remove forgot session
    await redisClient.del( redisKey);
    return {message:"Password reset successfully",};
  };