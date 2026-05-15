
import {createClient} from 'redis'
import { env } from './env.js'

const redisClient = createClient({
    url:env.REDIS_URL,
});

redisClient.on("error",(err)=>{
    console.log("❌ Redis Error:",err)
});

redisClient.on("connect",()=>{
    console.log("✅ Redis Connected");
})

await redisClient.connect();

export default redisClient;