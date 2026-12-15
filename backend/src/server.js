
import './app/config/env.js'
import app from  './app.js'
import { env } from './app/config/env.js'

import connectDB from './app/config/db.js'
import { seedDefaultSubscriptionPlans } from './modules/subscriptions/subscriptionPlan.seed.js'
import { ensureCmsSeeded } from './modules/cms/cms.seed.js'

const PORT = env.PORT || 7000

const startServer = async()=>{
    try {
            await connectDB();
            await seedDefaultSubscriptionPlans();
            await ensureCmsSeeded();
            app.listen(PORT,"0.0.0.0", ()=>{
            console.log(`🚀 Server running on port ${PORT}`);
          })
    } catch (error) {
        console.log("❌ Server Startup Failed");
        console.log(error.message);
        process.exit(1);
    }
}

startServer();

