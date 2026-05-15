
import jwt from 'jsonwebtoken'

import { env } from '../config/env.js'

const generateAccessToken= async (user)=>{
     
     const accessToken = jwt.sign(
         {id:user._id , role:user.role},
         env.JWT_ACCESS_SECRET,
         {expiresIn: "15m",}
        );
        return accessToken;
};
export default generateAccessToken;
