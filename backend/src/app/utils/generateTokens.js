
import generateAccessToken from "./generateAccessToken";
import generateRefreshToken from "./generateRefreshToken";

const generateTokens=(user)=>{

    const accessToken=generateAccessToken(user)
    const refreshToken=generateRefreshToken(user)

    return {
        accessToken,
        refreshToken,
      };
}

export default generateTokens;