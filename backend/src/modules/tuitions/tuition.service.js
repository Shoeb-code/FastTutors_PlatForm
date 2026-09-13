import Parent from "../students/parent.model.js";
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

export const getTuitionsBySubjectService = async (subject,page=1,limit=10) => {

  const currentPage= Math.max(Number(page) || 1, 1);
  const pageSize= Math.min(Math.max(Number(limit) ||10 ,1),50);

  const skip=(currentPage-1)*pageSize;

  const filter ={
    subject:{$regex: new RegExp(subject,"i")},
    status:"active"
  }

  const [tuitions,totalItems]= await Promise.all([Tuition.find(filter)
    .sort({createdAt:-1,_id:-1})
    .skip(skip)
    .limit(pageSize)
    .lean(),

    Tuition.countDocuments(filter),
  ])
  const totalPages= Math.ceil(totalItems/pageSize);

  return {
    tuitions,
    paginations:{
      currentPage,
      pageSize,
      totalItems,
      totalPages,
      hasNextPage:currentPage<totalPages,
      hasPreviousPage:currentPage>1
    }
  }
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

export const getSingleTuitionService = async (tuitionId,userId) => {

    const tuition = await Tuition.findById(tuitionId).lean();

    if (!tuition) {
        throw new Error("Tuition not found");
    }

    let contactUnlocked = false;
    let parent = null;

    if (userId) {
        const tutor = await Tutor.findOne({ userId });
        if (tutor) {
            const unlocked =tutor.appliedTuitions.some(
                    item =>item.tuitionId.toString() === tuitionId);
            if (unlocked) {
                contactUnlocked = true;
                parent = await Parent.findById(tuition.parentId).select("name phone email");
            }
        }
    }

    return {
        tuition,
        contactUnlocked,
        parent,
    };
};

export const unlockContactService = async (tuitionId, userId) => {
  const tutor = await Tutor.findOne({ userId });

  if (!tutor) {
    throw new Error("Tutor profile not found.");
  }

  const tuition = await Tuition.findById(tuitionId);

  if (!tuition) {
    throw new Error("Tuition not found.");
  }

  // Already unlocked?
  const alreadyUnlocked = tutor.appliedTuitions.some(
    (item) => item.tuitionId.toString() === tuitionId
  );

  if (alreadyUnlocked) {
    const parent = await Parent.findById(tuition.parentId).select(
      "name phone email"
    );

    return {
      alreadyUnlocked: true,
      parent,
      remainingCoins: tutor.fastCoins,
    };
  }

  // FastCoins check
  if (tutor.fastCoins < tuition.fastCoins) {
    throw new Error(
      `You need ${tuition.fastCoins} FastCoins to unlock this contact.`
    );
  }

  // Deduct coins
  tutor.fastCoins -= tuition.fastCoins;

  // Save unlocked tuition
  tutor.appliedTuitions.push({
    tuitionId: tuition._id,
    coinsUsed: tuition.fastCoins,
  });

  await tutor.save();

  const parent = await Parent.findById(tuition.parentId).select(
    "name phone email"
  );

  return {
    alreadyUnlocked: false,
    parent,
    remainingCoins: tutor.fastCoins,
  };
};

