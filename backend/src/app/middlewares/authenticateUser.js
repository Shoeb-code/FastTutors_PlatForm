import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const authenticateUser =(req,res,next) => {
  try {
    /* GET TOKEN FROM COOKIE */
    const token =req.cookies?.accessToken;

    if (!token) {
      return res.status(401).json({success:false,message:"Unauthorized access",}
      );
    }
    /* VERIFY TOKEN */
    const decoded =jwt.verify(token,env.JWT_ACCESS_SECRET);
    req.user =decoded;
    next();

  } catch (error) {
    return res.status(401).json({success:false,
        message:"Invalid or expired token",});
      }
};

export default  authenticateUser;