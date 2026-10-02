
import jwt from 'jsonwebtoken'

import { env } from '../config/env.js'

const generateAccessToken= (user)=>{
     
     const accessToken = jwt.sign(
         user,
         env.JWT_ACCESS_SECRET,
         { expiresIn: "1h" }
        );
        return accessToken;
};
export default generateAccessToken;
