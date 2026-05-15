
import './app/config/env.js'
import app from  './app.js'
import { env } from './app/config/env.js'

import connectDB from './app/config/db.js'

const PORT = env.PORT || 7000

const startServer = async()=>{
    try {
            await connectDB();
            app.listen(PORT,()=>{
            console.log(`🚀 Server running on port http://localhost:${PORT}`);
          })
    } catch (error) {
        console.log("❌ Server Startup Failed");
        console.log(error.message);
        process.exit(1);
    }
}

startServer();

