import mongoose from "mongoose";
import Tutor from "./tutor.model.js";
import User from "../auth/auth.model.js";
import Tuition from "../tuitions/tuition.model.js";
import { escapeRegex } from "../tuitions/tuitionAlert.service.js";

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
      id: tutor._id,
      _id: tutor._id,
      tutorId: tutor._id,
      userId: user._id,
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
      notifications: tutor.notifications,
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
        { returnDocument: "after", runValidators: true, }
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
      .populate("userId", "name profilePhoto")
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .lean(),
    Tutor.countDocuments(filter),
    Tutor.distinct("location.city", { "location.city": { $exists: true, $ne: "" } }),
  ]);

  // Ensure contact details are stripped from listing responses
  const sanitizedTutors = tutors.map((tut) => {
    const copy = { ...tut };
    delete copy.phone;
    delete copy.email;
    if (copy.userId && typeof copy.userId === "object") {
      copy.name = copy.name || copy.userId.name;
      copy.profilePhoto = copy.profilePhoto || copy.userId.profilePhoto;
      delete copy.userId.phone;
      delete copy.userId.email;
    }
    return copy;
  });

  const totalPages = Math.ceil(totalTutors / limit) || 1;

  return {
    tutors: sanitizedTutors,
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
  if (!id) {
    throw new Error("Tutor ID is required");
  }

  let tutor = null;

  // 1. Try finding by Tutor _id
  if (mongoose.Types.ObjectId.isValid(id)) {
    try {
      tutor = await Tutor.findById(id).populate("userId", "name profilePhoto");
    } catch (err) {
      // ignore cast error
    }

    // 2. If not found by Tutor _id, try finding by userId (in case user._id was passed)
    if (!tutor) {
      try {
        tutor = await Tutor.findOne({ userId: id }).populate("userId", "name profilePhoto");
      } catch (err) {
        // ignore error
      }
    }
  }

  if (!tutor) {
    throw new Error("Tutor not found");
  }

  const tutorObj = tutor.toObject ? tutor.toObject() : { ...tutor };
  if (tutorObj.userId && typeof tutorObj.userId === "object") {
    tutorObj.name = tutorObj.name || tutorObj.userId.name;
    if (!tutorObj.profilePhoto && tutorObj.userId.profilePhoto) {
      tutorObj.profilePhoto = tutorObj.userId.profilePhoto;
    }
    delete tutorObj.userId.phone;
    delete tutorObj.userId.email;
  }

  // Never return raw contact info in public profile response
  delete tutorObj.phone;
  delete tutorObj.email;

  return tutorObj;
};

export const getTutorNotificationsService = async (userId) => {
  const tutor = await Tutor.findOne({ userId });
  if (!tutor) {
    throw new Error("Tutor profile not found");
  }

  const tutorCity = tutor.location?.city ? tutor.location.city.trim() : "";
  const tutorPin = tutor.location?.pincode ? String(tutor.location.pincode).trim() : "";
  const tutorPins = (tutor.location?.pincodes || []).map((p) => String(p).trim()).filter(Boolean);
  const tutorAreas = [
    tutor.location?.area,
    ...(tutor.location?.areas || []),
  ].filter(Boolean).map((a) => a.trim().toLowerCase());
  const tutorSubjects = (tutor.subjects || []).map((s) => s.trim().toLowerCase()).filter(Boolean);

  const queryOrConditions = [];

  if (tutorPin) {
    queryOrConditions.push({ "address.pincode": tutorPin });
  }
  for (const pin of tutorPins) {
    queryOrConditions.push({ "address.pincode": pin });
  }

  if (tutorCity) {
    queryOrConditions.push({ "address.city": new RegExp(`^${escapeRegex(tutorCity)}$`, "i") });
  }

  if (tutorSubjects.length > 0) {
    queryOrConditions.push({
      subject: { $in: tutorSubjects.map((sub) => new RegExp(`^${escapeRegex(sub)}$`, "i")) },
    });
  }

  const filter = { status: "active" };
  if (queryOrConditions.length > 0) {
    filter.$or = queryOrConditions;
  }

  const candidateTuitions = await Tuition.find(filter)
    .sort({ createdAt: -1 })
    .limit(30)
    .select(`_id studentClass board subject teachingMode preferredTutorGender description classesPerWeek fee fastCoins address createdAt`)
    .lean();

  const scoredNotifications = candidateTuitions.map((tuition) => {
    const tuitionCity = (tuition.address?.city || "").trim().toLowerCase();
    const tuitionPin = (tuition.address?.pincode || "").trim();
    const tuitionArea = (tuition.address?.area || "").trim().toLowerCase();
    const tuitionSubjects = (tuition.subject || []).map((s) => s.trim().toLowerCase());

    const matchTags = [];
    let priority = 0;

    // PIN Match
    if ((tutorPin && tuitionPin === tutorPin) || tutorPins.includes(tuitionPin)) {
      matchTags.push({ type: "pincode", label: `PIN: ${tuitionPin}` });
      priority += 4;
    }

    // Area Match
    if (tuitionArea && tutorAreas.includes(tuitionArea) && tuitionCity === tutorCity.toLowerCase()) {
      matchTags.push({ type: "area", label: `Area: ${tuition.address.area}` });
      priority += 3;
    }

    // Subject Match
    const matchedSubject = (tuition.subject || []).find((sub) =>
      tutorSubjects.includes(sub.trim().toLowerCase())
    );
    if (matchedSubject) {
      matchTags.push({ type: "subject", label: `Subject: ${matchedSubject}` });
      priority += 2.5;
    }

    // City Match
    if (tutorCity && tuitionCity === tutorCity.toLowerCase()) {
      matchTags.push({ type: "city", label: `City: ${tuition.address.city}` });
      priority += 1;
    }

    const isApplied = (tutor.appliedTuitions || []).some(
      (app) => app.tuitionId.toString() === tuition._id.toString()
    );

    return {
      _id: tuition._id,
      studentClass: tuition.studentClass,
      board: tuition.board,
      subject: tuition.subject,
      teachingMode: tuition.teachingMode,
      fee: tuition.fee,
      fastCoins: tuition.fastCoins,
      address: tuition.address,
      createdAt: tuition.createdAt,
      matchTags,
      priority,
      isApplied,
    };
  });

  scoredNotifications.sort(
    (a, b) => b.priority - a.priority || new Date(b.createdAt) - new Date(a.createdAt)
  );

  return {
    tutorCriteria: {
      city: tutor.location?.city || "",
      pincode: tutor.location?.pincode || "",
      subjects: tutor.subjects || [],
    },
    notifications: scoredNotifications.slice(0, 20),
    totalMatched: scoredNotifications.length,
  };
};