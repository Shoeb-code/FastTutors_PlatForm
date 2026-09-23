import {createQuickTuitionService,
   deleteTuitionService, getCurrentParentService, 
   getParentDashboardService, getParentEnquiriesService, 
   getTuitionByIdService, sendParentLoginOtpService, 
   sendParentOtpService,updateParentProfileService,updateTuitionService,
   verifyParentLoginOtpService,verifyParentOtpService,} from "./parent.service.js";


import {env} from "../../app/config/env.js"   
  
  export const sendParentOtp = async (req,res) => {
      try {
        const result = await sendParentOtpService(req.body);
        return res.status(200).json({success:true,message:result.message,});
  
      } catch (error) {
        return res.status(400).json({success:false,message:error.message, });
      }
    };
  
  export const verifyParentOtp =async (req,res) => {
      try {
        const result = await verifyParentOtpService(req.body);
        return res.status(201).json({success:true,
            message:result.message,
            parent:result.parent,
            tuition:result.tuition,
          });
  
      } catch (error) {
        return res.status(400).json({
            success:false,
            message:error.message,
          });
      }
    };


    export const sendParentLoginOtp = async (req,res) => {
    try {
      const result = await sendParentLoginOtpService(req.body);
      return res.status(200).json({success:true,message:result.message,});
    } catch ( error) {
      return res.status(400).json({success:false,message:error.message,});
    }
  };

  export const verifyParentLoginOtp = async (req,res,next) => {
    try {
      const response =await verifyParentLoginOtpService(req.body);
  
      if (!response?.accessToken || !response?.refreshToken) {
        throw new Error("Token generation failed");
      }
     const isProduction = env.NODE_ENV === "production" 
      res.cookie("accessToken",response.accessToken,
        {
          httpOnly:true,
          secure:isProduction,
          sameSite: isProduction? "none": "lax",
          maxAge:15 * 60 * 1000,
        }
      );
  
      res.cookie("refreshToken",response.refreshToken,
        {
          httpOnly:true,
          secure:isProduction,
          sameSite: isProduction? "none": "lax",
          maxAge: 30 * 24 * 60 * 60 * 1000,
        }
      );
  
      return res.status(200).json({success:true,
        message:response.message,
        parent:response.parent,
      });
  
    } catch (error) {
      next(error);
    }
  };

  export const getCurrentParent = async (req,res,next) => {
    try {
      const parent = await getCurrentParentService(req.user.id);
      res.status(200).json({
        success: true,parent,});

    } catch (error) {
      next(error);
    }
  };

  export const getParentDashboard = async (req,res,next) => {
    try {
      const response = await getParentDashboardService(req.user.id);
      return res.status(200).json({success: true, data: response,});

    } catch (error) {
      next(error);
    }
  };

  export const getParentEnquiries = async (req,res,next) => {
    try {
      const response =await getParentEnquiriesService(req.user.id);
      return res.status(200).json({success: true,data: response,});

    } catch (error) {
      next(error);
    }
  };

  export const getTuitionById = async (req,res,next) => {

  try {
    const response = await getTuitionByIdService(req.params.id,req.user.id);
    return res.status(200).json({success:true,data:response,});
  } catch (error) {
    next(error);
  }
};


export const updateTuition = async (req,res, next) => {
  try {
    const response = await updateTuitionService(req.params.id,req.user.id,req.body);
    return res.status(200).json({
        success:true,
        message: "Tuition updated successfully",
        data:response,
      });

  } catch (error) {

    next(error);
  }
};


export const deleteTuition = async (req,res,next) => {
  try {
    await deleteTuitionService(req.params.id,req.user.id);
    return res.status(200).json({
        success:true,message:"Tuition deleted successfully",
      });
  } catch ( error) {

    next(error);
  }
};


export const createQuickTuition = async (req,res,next) => {
  try {
    const response = await createQuickTuitionService(req.user.id,req.body);

    return res.status(201) .
    json(
      {  success:true,
         message:"Tuition posted successfully",data:response,
         });

  } catch (
    error
  ) {

    next(error);
  }
};

// Update parent profile 

export const updateParentProfile = async(req,res)=>{
  try {
            const parentId = req.user.id
             
            const updatedParent=  await updateParentProfileService(parentId,req.body);

            return res.status(200).
            json({
              success:true,
              message:"Profile Updated Successfully ",
              parent:updatedParent});


  } catch (error) {

        console.log("Update Profile Error:", error);
        return res.status( error.statusCode || 500 ).json({
        success: false,
        message:error.message || "Internal Server Error", });
  }
}