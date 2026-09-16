
import { createFastCoinOrderService } from "./payment.service.js";

export  const createFastCoinOrder=async(req,res,next)=>{
    try { 

        const {packageId}= req.body ;

        if(!packageId){
            return res.status(400).json({
                success:false,
                message:"Package Id is required"
            })
        }

        const result = await createFastCoinOrderService(req.user.id,packageId);

        return res.status(201).json({
            success:true,
            message:"Payment order created successfully",
            data :result,
        })
        
    } catch (error) {
        next(error)
    }
}