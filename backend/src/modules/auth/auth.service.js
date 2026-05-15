
import bcrypt from 'bcryptjs'
import User from './auth.model.js';
import generateOtp from '../../app/utils/generateOtp.js';
import redisClient from '../../app/config/redis.js';
import sendOtpMail from '../../app/utils/sendOtpMail.js';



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
    const newUser = await User.create(userData);
      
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