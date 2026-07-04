
import jwt from 'jsonwebtoken'

import { env } from '../config/env.js'

const generateRefreshToken =(user)=>{
    
    const refreshToken= jwt.sign(
        user,
        env.JWT_REFRESH_SECRET,
        {expiresIn: "7d",})

        return refreshToken;
}

export default generateRefreshToken;