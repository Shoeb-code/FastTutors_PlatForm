
import express from 'express'
import authRoutes from "../modules/auth/auth.routes.js";
import tutorProfile from '../modules/tutors/tutor.routes.js';
 import parentRoutes from '../modules/students/parent.routes.js'
 import tuitionRoutes from '../modules/tuitions/tuition.routes.js'
//  import paymentRoutes from '../modules/payments/payment.routes.js'
import locationRoutes from "../modules/locations/location.routes.js";
import subscriptionRoutes from "../modules/subscriptions/subscription.routes.js";
import paymentRoutes from "../modules/payments/payment.routes.js";
import { adminCmsRouter, publicCmsRouter } from "../modules/cms/cms.routes.js";
 
const router =express.Router()
router.get('/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message:"API Healthy ✅",
    })
})

router.use("/auth", authRoutes);
router.use('/tutor',tutorProfile);
router.use('/tutors', tutorProfile);

router.use("/parents",parentRoutes);
router.use("/tuition",tuitionRoutes);
router.use("/location", locationRoutes);
router.use("/subscription", subscriptionRoutes);
router.use("/payments", paymentRoutes);
router.use("/admin/cms", adminCmsRouter);
router.use("/public/cms", publicCmsRouter);

export default router;

