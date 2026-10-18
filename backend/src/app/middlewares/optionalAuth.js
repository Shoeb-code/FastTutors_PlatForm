import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const optionalAuth = (req, res, next) => {
  try {
    const token =req.cookies?.accessToken ||
      req.headers.authorization?.split(" ")[1];

    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = jwt.verify(token,env.JWT_ACCESS_SECRET,);

    req.user = decoded;

    next();

  } catch (error) {
    req.user = null;
    next();
  }
};

export default optionalAuth;