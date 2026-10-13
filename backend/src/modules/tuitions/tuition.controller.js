import {  applyTuitionService, getRecentTuitionsService, getSingleTuitionService, getTuitionsBySubjectService, unlockContactService,} from "./tuition.service.js";
import { unsubscribeAlertsService } from "./tuitionAlert.service.js";
  
  export const getRecentTuitions = async (req,res,next) => {
    try {
      const response = await getRecentTuitionsService();
  
      return res.status(200).json({
          success:true,
          data:response,
        });
  
    } catch (error) {
  
      next(error);
    }
  };

  export const getTuitionsBySubject = async (req,res,next) => {
    try {
      const {subject,} =req.params;
      const {page=1,limit =10,}=req.query

      
      const result  = await getTuitionsBySubjectService(subject,page,limit);

      return res.status(200).json({success:true,
      message:"Tuitions fetched successfully",
      data:result,
        });
  
    } catch (error) {
      next(error);
    }
  };

 
  
  export const applyTuition = async (req,res,next) => {
    try {
      
      const result = await applyTuitionService(req.user.id,req.params.tuitionId);
      return res.status(200).json({
        success: true,
        message: "Applied successfully",
        data: result,
      });
  
    } catch (error) {
      next(error);
    }
  };

  

export const getSingleTuition = async (req, res) => {

    try {

        const result =
            await getSingleTuitionService(
                req.params.id,
                req.user?.id
            );

        res.status(200).json({
            success: true,
            data: result,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};


export const unlockContactController = async (req, res) => {
  try {
    const result = await unlockContactService(
      req.params.id,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: result.alreadyUnlocked
        ? "Contact already unlocked."
        : "Contact unlocked successfully.",
      data: result,
    });

  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const unsubscribeAlertsController = async (req, res, next) => {
  try {
    const token = req.query.token || req.body.token;
    const result = await unsubscribeAlertsService(token);
    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    next(error);
  }
};

