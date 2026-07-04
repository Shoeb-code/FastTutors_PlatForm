import Tutor from "../tutors/tutor.model.js";
import Tuition from "./tuition.model.js";

export const getRecentTuitionsService = async () => {

  const tuitions = await Tuition.find({status:"active",}).sort({
        createdAt: -1,}).limit(30).select(`subject studentClass
        board teachingMode preferredTutorGender description classesPerWeek fastCoins
        fee address.city address.area address.pincode  createdAt 
      `);

  return tuitions;
};

export const getTuitionsBySubjectService = async (subject) => {
  
  const tuitions = await Tuition.find({
      subject: {$regex:new RegExp(subject,"i"),},
      status:"active",}).sort({createdAt:-1,}).lean();

      
  return tuitions;
};




export const applyTuitionService = async (userId,tuitionId) => {

  const tutor = await Tutor.findOne({userId,});

  if (!tutor) {
    throw new Error("Tutor not found");
  }

  const tuition = await Tuition.findById(tuitionId);
  
  if (!tuition) {
    throw new Error("Tuition not found");
  }
  

  /* Already Applied */
  const alreadyApplied = tuition.applicants.some(
      (item) => item.tutor.toString() === tutor._id.toString());

  if (alreadyApplied) {
    throw new Error("Already applied");
  } 
  

  /* Not enough coins */
  if (tutor.fastCoins < tuition.fastCoins) {
    throw new Error("Not enough FastCoins");
  }

 
  tutor.fastCoins -= tuition.fastCoins ;
  
  tutor.appliedTuitions.push({
    tuitionId: tuition._id,
    appliedAt: new Date(),
    coinsUsed: tuition.fastCoins,
  });


  tuition.applicants.push(
    {tutor:tutor._id,
    appliedAt: new Date(),
    status: "pending",
  });

  await tutor.save();
  await tuition.save();

  return {
    fastCoins:tutor.fastCoins,
  };
};