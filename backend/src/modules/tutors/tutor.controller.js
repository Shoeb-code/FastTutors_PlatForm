

import { getTutorProfileService, updateTutorProfileService } from "./tutor.service.js";

export const getTutorProfile =async (req, res, next) => {
    try {
     
     const result = await getTutorProfileService(req.user.id);
      res.status(200).json({success: true,message:"Tutor profile fetched successfully",data: result,});
    } catch (error) {
      console.log( "getTutorProfile error",error);
      next(error);
    }
  };

  export const updateTutorProfile = async (req,res,  next) => {
    try {
      const result =  await updateTutorProfileService(req.user.id,  req.body );
      res.status(200).json({
        success: true,
        message:"Profile updated successfully",
        data: result,
      });
    } catch (error) {
      console.log( "updateTutorProfile error",error);
      next(error);
    }
  };