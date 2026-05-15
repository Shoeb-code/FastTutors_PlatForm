
import jwt from 'jsonwebtoken'

import { env } from '../config/env'

const generateRefreshToken =(user)=>{
    
    const refreshToken= jwt.sign(
        { id: user._id,},env.JWT_REFRESH_SECRET,{expiresIn: "7d",})

        return refreshToken;
}

export default generateRefreshToken;