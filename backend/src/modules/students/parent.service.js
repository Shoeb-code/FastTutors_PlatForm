import Parent from "./parent.model.js";
import Tuition from "../tuitions/tuition.model.js";
import Tutor from "../tutors/tutor.model.js";
import redisClient from "../../app/config/redis.js";
import generateOtp from "../../app/utils/generateOtp.js";
import sendOtpMail from "../../app/utils/sendOtpMail.js";
import generateTokens from "../../app/utils/generateTokens.js";
import { calculateFastCoins } from "../tuitions/tuition.validation.js";
import { processTuitionAlerts } from "../tuitions/tuitionAlert.service.js";

export const sendParentOtpService = async (payload) => {
    const {parentName,email,phone,} = payload;
    if ( !parentName || !email || !phone) {
      throw new Error("Parent details are required");
    }
    const otp = generateOtp();

    const redisKey =`parent-otp:${email}`;

    await redisClient.set(redisKey,
    JSON.stringify({otp,tuitionData:payload,}),{EX:120,});

    await sendOtpMail(email,otp);
    return { message:"OTP sent successfully",};
  };

export const verifyParentOtpService = async (payload) => {
  const { email, otp } = payload;

  if (!email || !otp) {
    throw new Error("Email and OTP are required");
  }

  const redisKey = `parent-otp:${email}`;

  const otpSession = await redisClient.get(redisKey);

  if (!otpSession) {
    throw new Error("OTP expired or not found");
  }

  const parsedData = JSON.parse(otpSession);

  if (String(parsedData.otp) !== String(otp)) {
    throw new Error("Invalid OTP");
  }

  const { tuitionData } = parsedData;

  // --------------------------------------------------
  // FIND OR CREATE PARENT
  // --------------------------------------------------

  let parent = await Parent.findOne({
    email: tuitionData.email,
  });

  if (!parent) {
    const parentData = {
      name: tuitionData.parentName,
      email: tuitionData.email,
      phone: tuitionData.phone,

      country: tuitionData.country || "India",
      state: tuitionData.state,
      city: tuitionData.city,
      area: tuitionData.area,
      address: tuitionData.address,
      pincode: tuitionData.pincode,

      formattedAddress: tuitionData.formattedAddress,
      placeId: tuitionData.placeId,

      isEmailVerified: true,
    };

    // --------------------------------------------------
    // MAPBOX GEOLOCATION
    // GeoJSON format = [longitude, latitude]
    // --------------------------------------------------

    const latitude = Number(tuitionData.latitude);
    const longitude = Number(tuitionData.longitude);

    if (
      Number.isFinite(latitude) &&
      Number.isFinite(longitude)
    ) {
      parentData.location = {
        type: "Point",
        coordinates: [
          longitude,
          latitude,
        ],
      };
    }

    parent = await Parent.create(parentData);
  }

  // --------------------------------------------------
  // CHECK DUPLICATE TUITION
  // --------------------------------------------------

  const existingTuition = await Tuition.findOne({
    parentId: parent._id,
    subject: tuitionData.subject,
    studentClass: tuitionData.classLevel,

    createdAt: {
      $gte: new Date(Date.now() - 5 * 60 * 1000),
    },
  });

  if (existingTuition) {
    throw new Error("Tuition already posted");
  }

  // --------------------------------------------------
  // FAST COINS
  // --------------------------------------------------

  const fastCoins = calculateFastCoins(tuitionData.fee);

  // --------------------------------------------------
  // CREATE TUITION
  // --------------------------------------------------

  const tuition = await Tuition.create({
    parentId: parent._id,

    studentClass: tuitionData.classLevel,
    board: tuitionData.board,
    subject: tuitionData.subject,

    numberOfStudents: tuitionData.numberOfStudents,

    teachingMode: tuitionData.teachingMode,

    preferredTutorGender:
      tuitionData.preferredTutorGender,

    experienceRequired:
      tuitionData.experienceRequired,

    classesPerWeek:
      tuitionData.classesPerWeek,

    preferredTime:
      tuitionData.preferredTime,

    startDate:
      tuitionData.startDate,

    fee:
      tuitionData.fee,

    isNegotiable:
      tuitionData.isNegotiable,

    description:
      tuitionData.description,

    fastCoins,

    // --------------------------------------------------
    // TUITION ADDRESS
    // --------------------------------------------------

    address: {
      country: tuitionData.country,
      state: tuitionData.state,
      city: tuitionData.city,
      area: tuitionData.area,
      fullAddress: tuitionData.address,
      pincode: tuitionData.pincode,

      latitude: tuitionData.latitude,
      longitude: tuitionData.longitude,

      placeId: tuitionData.placeId,

      formattedAddress:
        tuitionData.formattedAddress,
    },
  });

  // Asynchronously process location-based email alerts (non-blocking)
  setImmediate(() => {
    processTuitionAlerts(tuition._id).catch((err) => {
      console.error("[TuitionAlert] Background alert processing error:", err?.message || err);
    });
  });

  // --------------------------------------------------
  // REMOVE OTP FROM REDIS
  // --------------------------------------------------

  await redisClient.del(redisKey);

  const { accessToken, refreshToken } = generateTokens({
    id: parent._id,
    email: parent.email,
    role: "parent",
  });

  await redisClient.setEx(`refresh:${parent._id}`, 7 * 24 * 60 * 60, refreshToken);

  return {
    message: "Tuition posted successfully",
    accessToken,
    refreshToken,
    parent,
    tuition,
  };
};


  export const sendParentLoginOtpService = async ( payload ) => {
    const {email, } = payload;

    if ( !email ) {
      throw new Error("Email is required" );
    }

    /* CHECK PARENT */
    const parent = await Parent.findOne({email,});

    if (!parent) {
      throw new Error( "No account found");
    }

    /* GENERATE OTP */
    const otp =generateOtp();
    const redisKey =`parent-login:${email}`;

    await redisClient.set(redisKey,
      JSON.stringify({ otp, parentId: parent._id,}),
      { EX: 120, }
    );

    /* SEND EMAIL */

    await sendOtpMail(email,otp);

    return { message:"OTP sent successfully",};
  };


  export const verifyParentLoginOtpService = async (payload,res) => {
    const {email,otp,} = payload;
    if (!email ||!otp ) {
      throw new Error("Email and OTP required");
    }
    const redisKey =`parent-login:${email}`;
    const otpSession = await redisClient.get(redisKey);

    if (!otpSession) {
      throw new Error("OTP expired");
    }
    const parsedData =JSON.parse(otpSession );

    if (String(parsedData.otp) !==String(otp)) {
      throw new Error( "Invalid OTP");
    }
    
    const parent = await Parent.findById(parsedData.parentId);
    if (!parent) {
      throw new Error("Parent not found");
    }
    
    const { accessToken, refreshToken,} = generateTokens(
          {  id:parent._id,
             email:parent.email,
             role:"parent",
          }
      );
  
     await redisClient.setEx(`refresh:${parent._id}`,7 * 24 * 60 * 60,refreshToken);
    

    /* DELETE OTP */

    await redisClient.del(redisKey );

    return {
      message:"Login successful",

      accessToken,
      refreshToken,
    
      parent: {
        id: parent._id,
        name: parent.name,
        email: parent.email,
        phone: parent.phone,
        city: parent.city,
        state: parent.state,
        country: parent.country,
        pincode: parent.pincode,
        isEmailVerified:parent.isEmailVerified,
        createdAt:parent.createdAt,
        role:"parent",
      },
    };
  };

  export const getCurrentParentService = async (parentId, userEmail) => {
    let parent = await Parent.findById(parentId).select("-password");
    if (!parent && userEmail) {
      parent = await Parent.findOne({ email: userEmail.toLowerCase().trim() }).select("-password");
    }
    if (!parent) {
      throw new Error("Parent not found");
    }
    return parent;
  };




export const getParentDashboardService = async (parentId, userEmail) => {
  let targetParentIds = [parentId];
  if (userEmail) {
    const parentByEmail = await Parent.findOne({ email: userEmail.toLowerCase().trim() });
    if (parentByEmail && !targetParentIds.includes(String(parentByEmail._id))) {
      targetParentIds.push(parentByEmail._id);
    }
  }

  const posts = await Tuition.find({ parentId: { $in: targetParentIds } }).sort({ createdAt: -1 });

  const activePosts = posts.filter((post) => post.status === "active").length;
  const pendingPosts = posts.filter((post) => post.status === "pending").length;
  
  const tutorResponses = posts.reduce(
      (total, post) => total + (post.responses?.length || 0), 0);

  const matchedTutors = posts.filter((post) => post.status === "matched").length;

  return {
    stats: {
       activePosts, 
       tutorResponses, 
       pendingPosts,
       matchedTutors,
    },
    recentPosts: posts.slice(0, 5),
  };
};



export const getParentEnquiriesService = async (parentId, userEmail) => {
  let targetParentIds = [parentId];
  if (userEmail) {
    const parentByEmail = await Parent.findOne({ email: userEmail.toLowerCase().trim() });
    if (parentByEmail && !targetParentIds.includes(String(parentByEmail._id))) {
      targetParentIds.push(parentByEmail._id);
    }
  }

  const enquiries = await Tuition.find({ parentId: { $in: targetParentIds } }).sort({ createdAt: -1 });
  return enquiries;
};




/* GET SINGLE */
export const getTuitionByIdService = async (tuitionId, parentId) => {

  const tuition = await Tuition.findOne({_id: tuitionId,parentId,});
  if (!tuition) {
    throw new Error("Tuition not found");
  }

  return tuition;
};


/* UPDATE */
export const updateTuitionService =async (tuitionId,parentId,payload) => {

  const updateData = {
    subject:payload.subject,studentClass:payload.studentClass, board:payload.board,
    teachingMode:payload.teachingMode?.toLowerCase(),
    preferredTutorGender:payload.preferredTutorGender?.toLowerCase(),
    fee:payload.fee,classesPerWeek:payload.classesPerWeek,
    startDate:payload.startDate,
    description:payload.description,
  };

  const tuition = await Tuition.findOneAndUpdate(
      {_id:tuitionId,parentId,},
      updateData,{ returnDocument: "after", runValidators: true,}
    );

  if (!tuition) {
    throw new Error( "Tuition not found");
  }

  return tuition;
};


/* DELETE */
export const deleteTuitionService = async ( tuitionId,parentId) => {

  const tuition = await Tuition.findOneAndDelete( {_id: tuitionId,parentId,});

  if (!tuition) {
    throw new Error("Tuition not found");
  }

  return tuition;
};




export const createQuickTuitionService = async (parentId,payload) => {

  const {subject,studentClass,board,teachingMode,preferredTutorGender,
    fee,classesPerWeek,startDate,description, } = payload;

  /* VALIDATION */
  if ( !subject || !studentClass ||!board ||!teachingMode ||!fee ) {
    throw new Error(  "Required fields are missing");
  }

  /* GET PARENT */
  const parent = await Parent.findById(parentId);

  if (!parent) {
    throw new Error( "Parent not found");
  }
   const fastCoins= calculateFastCoins(fee);

  /* CREATE TUITION */
  const tuition = await Tuition.create({

    parentId:parent._id,subject,studentClass,board,
    teachingMode:teachingMode?.toLowerCase(),
    preferredTutorGender:preferredTutorGender?.toLowerCase() || "any",
    fee,classesPerWeek,startDate,description,
    address: {
      city:parent.city,
      state:parent.state,
      country:parent.country,
      pincode:parent.pincode,
    },

    parentDetails: {
      name:parent.name,
      email:parent.email,
      phone:parent.phone,
    },
    fastCoins:fastCoins,
    status:"active",});

  // Asynchronously process location-based email alerts (non-blocking)
  setImmediate(() => {
    processTuitionAlerts(tuition._id).catch((err) => {
      console.error("[TuitionAlert] Background alert processing error:", err?.message || err);
    });
  });

  return tuition;
};


export const  updateParentProfileService = async(parentId,data)=>{

     const parent = await Parent.findById(parentId);

     if(!parent){
           const error= new Error("Parent not found");
           error.statusCode = 404;
           throw error;
     }
      if (data.name !== undefined) parent.name = data.name;
      if (data.phone !== undefined) parent.phone = data.phone;
      if (data.city !== undefined) parent.city = data.city;
      if (data.state !== undefined) parent.state = data.state;
      if (data.country !== undefined) parent.country = data.country;
      if (data.pincode !== undefined) parent.pincode = data.pincode;
      if (data.area !== undefined) parent.area = data.area;
      if (data.address !== undefined) parent.address = data.address;
      if (data.formattedAddress !== undefined) parent.formattedAddress = data.formattedAddress;
      if (data.placeId !== undefined) parent.placeId = data.placeId;
      if (data.coordinates && Array.isArray(data.coordinates) && data.coordinates.length === 2) {
        parent.location = {
          type: "Point",
          coordinates: data.coordinates,
        };
      }

      await parent.save();
      return parent;
}

export const addSavedTutorService = async (parentId, tutorId, userInfo = {}) => {
  let parent = await Parent.findById(parentId);
  if (!parent && userInfo.email) {
    parent = await Parent.findOne({ email: userInfo.email.toLowerCase().trim() });
  }

  if (!parent && userInfo.email) {
    parent = await Parent.create({
      name: userInfo.name || "Parent",
      email: userInfo.email.toLowerCase().trim(),
      phone: userInfo.phone || "0000000000",
      savedTutors: [],
    });
  }

  if (!parent) {
    const error = new Error("Parent account not found");
    error.statusCode = 404;
    throw error;
  }

  // Find tutor by either Tutor._id OR by Tutor.userId
  let tutor = null;
  try {
    tutor = await Tutor.findById(tutorId);
  } catch (e) {
    // ignore
  }

  if (!tutor) {
    try {
      tutor = await Tutor.findOne({ userId: tutorId });
    } catch (e) {
      // ignore
    }
  }

  if (!tutor) {
    const error = new Error("Tutor not found");
    error.statusCode = 404;
    throw error;
  }

  if (!parent.savedTutors) {
    parent.savedTutors = [];
  }

  const actualTutorIdStr = tutor._id.toString();
  const exists = parent.savedTutors.some((id) => id.toString() === actualTutorIdStr);
  if (!exists) {
    parent.savedTutors.push(tutor._id);
    await parent.save();
  }

  return {
    savedTutors: parent.savedTutors,
    message: "Tutor added to your cart / saved list successfully",
  };
};

export const getSavedTutorsService = async (parentId, userInfo = {}) => {
  let parent = await Parent.findById(parentId);
  if (!parent && userInfo.email) {
    parent = await Parent.findOne({ email: userInfo.email.toLowerCase().trim() });
  }

  if (!parent) {
    return [];
  }

  await parent.populate({
    path: "savedTutors",
    populate: {
      path: "userId",
      select: "name email phone profilePhoto",
    },
  });

  return parent.savedTutors || [];
};

export const removeSavedTutorService = async (parentId, tutorId, userInfo = {}) => {
  let parent = await Parent.findById(parentId);
  if (!parent && userInfo.email) {
    parent = await Parent.findOne({ email: userInfo.email.toLowerCase().trim() });
  }

  if (!parent) {
    const error = new Error("Parent not found");
    error.statusCode = 404;
    throw error;
  }

  if (!parent.savedTutors) {
    parent.savedTutors = [];
  }

  // Match Tutor._id as well as possible Tutor.userId
  let tutorIdsToMatch = [tutorId.toString()];
  try {
    const tutor = await Tutor.findOne({ userId: tutorId });
    if (tutor) {
      tutorIdsToMatch.push(tutor._id.toString());
    }
  } catch (e) {
    // ignore
  }

  parent.savedTutors = parent.savedTutors.filter(
    (id) => !tutorIdsToMatch.includes(id.toString())
  );

  await parent.save();

  return {
    savedTutors: parent.savedTutors,
    message: "Tutor removed from saved list",
  };
};