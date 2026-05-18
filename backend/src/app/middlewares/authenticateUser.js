import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

const authenticateUser = (req,res,next) => {
  try {
    const authHeader = req.headers.authorization;
   
    if ( !authHeader || ! authHeader.startsWith( "Bearer")) {
      return res.status(401).json({
        success:false,
        message:"Unauthorized access",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];
    // Verify token
    const decoded =jwt.verify(token,env.JWT_ACCESS_SECRET);
    // Attach user
    req.user = decoded;
    
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message:"Invalid or expired token",
    });
  }
};

export default authenticateUser;