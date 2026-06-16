import {  getRecentTuitionsService, getTuitionsBySubjectService,} from "./tuition.service.js";
  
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
      const response = await getTuitionsBySubjectService(subject);

      return res.status(200).json({success:true,
      message:"Tuitions fetched successfully",
      data:response,
        });
  
    } catch (error) {
      next(error);
    }
  };