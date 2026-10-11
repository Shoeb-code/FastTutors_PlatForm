import Tutor from "./tutor.model.js";
import User from "../auth/auth.model.js";
import Tuition from "../tuitions/tuition.model.js";

export const getTutorProfileService =async (userId) => {

    
    const user = await User.findById(userId).select("-password");
    if (!user) {
      throw new Error("User not found");
    }
    
    const tutor = await Tutor.findOne({userId:userId,});
    
    if (!tutor) {
      throw new Error("Tutor profile not found");
    }
    // merge user + tutor data
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      isEmailVerified:user.isEmailVerified,
      status: user.status,
      profilePhoto: tutor.profilePhoto ||"",
      coverPhoto: tutor.coverPhoto,
      headline: tutor.headline,
      bio:tutor.bio,
      gender:tutor.gender,
      dateOfBirth: tutor.dateOfBirth,
      languages: tutor.languages ||["Marathi"],
      subjects:tutor.subjects || [],
      teachingModes: tutor.teachingModes ||[],
      classes: tutor.classes || [],
      expertise: tutor.expertise || [],
      experience: tutor.experience,
      pricing: tutor.pricing,
      education: tutor.education || [],
      workExperience: tutor.workExperience || [],
      availability:tutor.availability || [],
      location: tutor.location,
      socialLinks:tutor.socialLinks,

      analytics: { 
        totalStudents: tutor.totalStudents,
        totalClasses: tutor.totalClasses,
        totalReviews: tutor.totalReviews,
        averageRating:tutor.averageRating,
        totalEarnings:tutor.totalEarnings,
        profileViews: tutor.profileViews,
      },
      isVerified: tutor.isVerified,
      isProfileCompleted: tutor.isProfileCompleted,
      isAvailable: tutor.isAvailable,
      fastCoins: tutor.fastCoins,
    };
  };



// tutor update profile
export const updateTutorProfileService = async (userId,payload) => {
    const tutor = await Tutor.findOne({userId, });
    
    if (!tutor) {
      throw new Error( "Tutor profile not found");
    }
    
    const updatedTutor = await Tutor.findOneAndUpdate(
        { userId,},
        { $set: payload,},
        { new: true, runValidators: true, }
      );

    return updatedTutor;
  };




export const getPurchaseHistoryService = async (userId) => {
const tutor = await Tutor.findOne({userId,}).select("coinPurchaseHistory");
  if (!tutor) {
    throw new Error("Tutor not found");
  }
  return (tutor.coinPurchaseHistory ||[]).sort(
    (a,b) =>new Date(b.purchasedAt) - new Date(a.purchasedAt)
  );
};

export const buyFastCoinsService = async (userId,payload) => {

  const { coins,amount,packageName,} = payload;
  
  const tutor = await Tutor.findOne({userId,});
  if (!tutor) {
    throw new Error("Tutor not found");
  }

  /* ADD COINS */
  tutor.fastCoins += Number(coins);

  /* SAVE PURCHASE */
  tutor.coinPurchaseHistory.push(
    {
      packageName,coins,
      amount,paymentStatus:"success",
    }
  );

  await tutor.save();
  return { fastCoins:tutor.fastCoins,};
};

export const getAppliedTuitionsService = async (userId) => {

  const tutor = await Tutor.findOne({userId,}).populate({
      path: "appliedTuitions.tuitionId",
      populate: {
         path: "parentId",
         select:"name phone email", },
    });

  if (!tutor) {
    throw new Error( "Tutor not found");
  }

  return tutor.appliedTuitions;
};

export const getAppliedTuitionDetailsService = async (userId,tuitionId) => {

  const tutor = await Tutor.findOne({userId,});

  if (!tutor) {
    throw new Error("Tutor not found");
  }

  const applied = tutor.appliedTuitions.find(
      (item) => item.tuitionId.toString() === tuitionId );

  if (!applied) {
    throw new Error( "You have not applied for this tuition.");
  }

  const tuition = await Tuition.findById(tuitionId).populate(
      "parentId","name phone email");

  if (!tuition) {
    throw new Error("Tuition not found");
  }

  return {
    tuition,
    application: applied,
  };
};

export const getAllTutorsService = async (query = {}) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.max(1, Math.min(100, Number(query.limit) || 12));
  const skip = (page - 1) * limit;

  const filter = {
    status: { $ne: "blocked" },
    isAvailable: { $ne: false },
  };

  if (query.city && query.city.trim() && query.city.toLowerCase() !== "all" && query.city.toLowerCase() !== "all cities") {
    filter["location.city"] = { $regex: new RegExp(`^${query.city.trim()}$`, "i") };
  }

  if (query.subject && query.subject.trim() && query.subject.toLowerCase() !== "all") {
    filter["subjects"] = { $regex: new RegExp(query.subject.trim(), "i") };
  }

  if (query.teachingMode && query.teachingMode.trim() && query.teachingMode.toLowerCase() !== "all") {
    filter["teachingModes"] = query.teachingMode.trim().toLowerCase();
  }

  if (query.search && query.search.trim()) {
    const searchRegex = { $regex: query.search.trim(), $options: "i" };
    filter.$or = [
      { headline: searchRegex },
      { bio: searchRegex },
      { subjects: searchRegex },
      { "location.city": searchRegex },
      { classes: searchRegex },
    ];
  }

  if (query.minPrice || query.maxPrice) {
    filter["pricing.hourlyRate"] = {};
    if (query.minPrice) filter["pricing.hourlyRate"].$gte = Number(query.minPrice);
    if (query.maxPrice) filter["pricing.hourlyRate"].$lte = Number(query.maxPrice);
  }

  let sortObj = { createdAt: -1 };
  if (query.sortBy === "rating") {
    sortObj = { averageRating: -1, createdAt: -1 };
  } else if (query.sortBy === "experience") {
    sortObj = { experience: -1, createdAt: -1 };
  } else if (query.sortBy === "price_asc") {
    sortObj = { "pricing.hourlyRate": 1, createdAt: -1 };
  } else if (query.sortBy === "price_desc") {
    sortObj = { "pricing.hourlyRate": -1, createdAt: -1 };
  }

  const [tutors, totalTutors, distinctCities] = await Promise.all([
    Tutor.find(filter)
      .populate("userId", "name email phone profilePhoto")
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean(),
    Tutor.countDocuments(filter),
    Tutor.distinct("location.city", { "location.city": { $exists: true, $ne: "" } }),
  ]);

  const totalPages = Math.ceil(totalTutors / limit) || 1;

  return {
    tutors,
    distinctCities: distinctCities.filter(Boolean),
    pagination: {
      page,
      limit,
      totalTutors,
      totalPages,
    },
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
  };
};

export const getTutorByIdService = async (id) => {

    const tutor = await Tutor.findById(id).populate("userId"," name ");

    if (!tutor) {
        throw new Error("Tutor not found");
    }

    return tutor;
};