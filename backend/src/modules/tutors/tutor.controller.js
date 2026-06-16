


import uploadToCloudinary from "../../app/utils/uploadToCloudinary.js";
import { getPurchaseHistoryService, getTutorProfileService, updateTutorProfileService } from "./tutor.service.js";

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
      
      const result =  await updateTutorProfileService(req.user.id,req.body);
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

  export const uploadTutorMedia = async (req,res) => {
    try {
      if (!req.file) {
        return res.status(400).json({success:false,message: "Profile photo is required",});
      }
      const uploaded =await uploadToCloudinary(req.file,"fastTutors/profile");
      return res.status(200).json({
        success:true,
        data: {profilePhoto:uploaded.secure_url,},
      });

    } catch (error) {
      console.log("upload error ->",error);
      return res.status(500).json({success:false,message:error.message,});
    }
  };
  
  export const getPurchaseHistory = async (req,res,next) => {
    try {
  const response =await getPurchaseHistoryService(req.user.id);
      return res.status(200).json({success:true,data:response,});
  
    } catch (error) {
         next(error);
    }
  };