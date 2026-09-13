
import redisClient from '../config/redis.js'


const createRateLimiter =({keyPrefix, limit, windowSeconds,keyGenerator})=>{


    return async(req,res,next)=>{
        try {
            const identifier = keyGenerator(req);
            const key =`rate:${keyPrefix}:${identifier}`
            const count = await redisClient.incr(key);

            if(count===1){
                await redisClient.expire(key,windowSeconds);
            }

            if(count>limit){
                return res.status(429).json({
                    success:false,
                    message:"Too many requests. Please try again later.",
            })
           
        }
         next();
        } catch (error) {
               console.error("Rate limiter error:",error);
                // don't break auhtentication if Redis itself as an issue 
                next();
        }
    }
}

export const loginRateLimiter = createRateLimiter({
    keyPrefix: "login",
    limit: 5,
    windowSeconds: 60,
    keyGenerator: (req) => req.body.email?.toLowerCase().trim() || req.ip,
});

export const verifyOtpRateLimiter = createRateLimiter({
     keyPrefix: "verify-otp",
  limit: 5,
  windowSeconds: 5 * 60,
  keyGenerator: (req) => req.body.email?.toLowerCase().trim() || req.ip,
})

export const forgotPasswordRateLimiter = createRateLimiter({
  keyPrefix: "forgot-password",
  limit: 3,
  windowSeconds: 10 * 60,
  keyGenerator: (req) => req.body.email?.toLowerCase().trim() || req.ip,
});

export const refreshTokenRateLimiter = createRateLimiter({
  keyPrefix: "refresh-token",
  limit: 20,
  windowSeconds: 5 * 60,
  keyGenerator: (req) => req.ip,
});