
import express from 'express'
import authRoutes from "../modules/auth/auth.routes.js";
import tutorProfile from '../modules/tutors/tutor.routes.js';

const router =express.Router()
router.get('/health',(req,res)=>{
    res.status(200).json({
        success:true,
        message: "API Healthy ✅",
    })
})

router.use("/auth", authRoutes);
router.use('/tutor',tutorProfile)

export default router;

