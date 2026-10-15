
import uploadToCloudinary from "../../app/utils/uploadToCloudinary.js";
import { buyFastCoinsService, getAllTutorsService, getAppliedTuitionDetailsService, getAppliedTuitionsService, getPurchaseHistoryService, getTutorByIdService, getTutorNotificationsService, getTutorProfileService, updateTutorProfileService } from "./tutor.service.js";
import { updateTutorAlertPreferencesService } from "../tuitions/tuitionAlert.service.js";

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


  export const buyFastCoins = async (req,res, next) => {

  try {
    const response = await buyFastCoinsService( req.user.id,req.body);

    return res.status(200).json({
        success:true,
        message:"FastCoins added successfully",
        data:response,
      });

  } catch (error) {
    next(error);
  }
};


export const getAppliedTuitions = async (req,res,next) => {

  try {

    const data = await getAppliedTuitionsService(req.user.id);
    res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    next(error);
  }
};

export const getAppliedTuitionDetails = async (req,res,next) => {
  try {
    const data = await getAppliedTuitionDetailsService(req.user.id,req.params.id);
    return res.status(200).json({
      success: true,
      data,
    });

  } catch (error) {
    next(error);
  }
};


// public 
export const getAllTutors= async(req,res,next)=>{
  try {
        const result = await getAllTutorsService(req.query);
        return res.status(200).json({success: true,...result,});
  } catch (error) {
    next(error);
  }
}

// tutor by Id 
export const getTutorById = async (req, res, next) => {
  try {

    const tutor = await getTutorByIdService(req.params.id);

    return res.status(200).json({
      success: true,
      tutor,
      data: tutor,
    });

  } catch (error) {
    next(error);
  }
};

export const updateTutorAlertPreferences = async (req, res, next) => {
  try {
    const preferences = await updateTutorAlertPreferencesService(req.user.id, req.body);
    return res.status(200).json({
      success: true,
      message: "Alert preferences updated successfully",
      data: preferences,
    });
  } catch (error) {
    next(error);
  }
};

export const getTutorNotifications = async (req, res, next) => {
  try {
    const data = await getTutorNotificationsService(req.user.id);
    return res.status(200).json({
      success: true,
      message: "Notifications fetched successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
};