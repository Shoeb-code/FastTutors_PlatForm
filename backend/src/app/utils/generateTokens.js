
import generateAccessToken from "./generateAccessToken.js";
import generateRefreshToken from "./generateRefreshToken.js";

const generateTokens=(user)=>{
    const accessToken=generateAccessToken(user)
    const refreshToken=generateRefreshToken(user)
    return {
        accessToken,
        refreshToken,
      };
}
export default generateTokens;