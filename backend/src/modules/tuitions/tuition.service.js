import Tuition from "./tuition.model.js";

export const getRecentTuitionsService = async () => {

  const tuitions = await Tuition.find({status:"active",}).sort({
        createdAt: -1,}).limit(30).select(`subject studentClass
        board teachingMode preferredTutorGender
        fee address.city createdAt
      `);

  return tuitions;
};

export const getTuitionsBySubjectService = async (subject) => {
  console.log("subject",subject)
  const tuitions = await Tuition.find({
      subject: {$regex:new RegExp(subject,"i"),},
      status:"active",}).sort({createdAt:-1,}).lean();

      console.log(tuitions)
  return tuitions;
};