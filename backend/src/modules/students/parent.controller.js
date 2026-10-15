import {
  createQuickTuitionService,
  deleteTuitionService,
  getCurrentParentService,
  getParentDashboardService,
  getParentEnquiriesService,
  getTuitionByIdService,
  sendParentLoginOtpService,
  sendParentOtpService,
  updateParentProfileService,
  updateTuitionService,
  verifyParentLoginOtpService,
  verifyParentOtpService,
  addSavedTutorService,
  getSavedTutorsService,
  removeSavedTutorService,
} from "./parent.service.js";

import { env } from "../../app/config/env.js";

// =====================================================
// SEND PARENT OTP
// =====================================================

export const sendParentOtp = async (req, res) => {
  try {
    const result = await sendParentOtpService(req.body);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================================
// VERIFY PARENT OTP
// =====================================================

export const verifyParentOtp = async (req, res) => {
  try {
    const result = await verifyParentOtpService(req.body);

    const isProduction = env.NODE_ENV === "production";

    if (result.accessToken) {
      res.cookie("accessToken", result.accessToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        maxAge: 15 * 60 * 1000,
      });
    }

    if (result.refreshToken) {
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        maxAge: 30 * 24 * 60 * 60 * 1000,
      });
    }

    return res.status(201).json({
      success: true,
      message: result.message,
      parent: result.parent,
      tuition: result.tuition,
      accessToken: result.accessToken,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================================
// SEND PARENT LOGIN OTP
// =====================================================

export const sendParentLoginOtp = async (req, res) => {
  try {
    const result = await sendParentLoginOtpService(req.body);

    return res.status(200).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// =====================================================
// VERIFY PARENT LOGIN OTP
// =====================================================

export const verifyParentLoginOtp = async (req, res, next) => {
  try {
    const response = await verifyParentLoginOtpService(req.body);

    if (!response?.accessToken || !response?.refreshToken) {
      throw new Error("Token generation failed");
    }

    const isProduction = env.NODE_ENV === "production";

    res.cookie("accessToken", response.accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", response.refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 30 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: response.message,
      parent: response.parent,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// GET CURRENT PARENT
// =====================================================

export const getCurrentParent = async (req, res, next) => {
  try {
    const parent = await getCurrentParentService(req.user.id, req.user.email);

    return res.status(200).json({
      success: true,
      parent,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// GET PARENT DASHBOARD
// =====================================================

export const getParentDashboard = async (req, res, next) => {
  try {
    const response = await getParentDashboardService(req.user.id, req.user.email);

    return res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// GET PARENT ENQUIRIES
// =====================================================

export const getParentEnquiries = async (req, res, next) => {
  try {
    const response = await getParentEnquiriesService(req.user.id, req.user.email);

    return res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// GET TUITION BY ID
// =====================================================

export const getTuitionById = async (req, res, next) => {
  try {
    const response = await getTuitionByIdService(
      req.params.id,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// UPDATE TUITION
// =====================================================

export const updateTuition = async (req, res, next) => {
  try {
    const response = await updateTuitionService(
      req.params.id,
      req.user.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Tuition updated successfully",
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// DELETE TUITION
// =====================================================

export const deleteTuition = async (req, res, next) => {
  try {
    await deleteTuitionService(
      req.params.id,
      req.user.id
    );

    return res.status(200).json({
      success: true,
      message: "Tuition deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// CREATE QUICK TUITION
// =====================================================

export const createQuickTuition = async (req, res, next) => {
  try {
    const response = await createQuickTuitionService(
      req.user.id,
      req.body
    );

    return res.status(201).json({
      success: true,
      message: "Tuition posted successfully",
      data: response,
    });
  } catch (error) {
    next(error);
  }
};

// =====================================================
// UPDATE PARENT PROFILE
// =====================================================

export const updateParentProfile = async (req, res) => {
  try {
    const parentId = req.user.id;

    const updatedParent = await updateParentProfileService(
      parentId,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      parent: updatedParent,
    });

  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

// =====================================================
// SAVED / CART TUTORS
// =====================================================

export const addSavedTutor = async (req, res, next) => {
  try {
    const parentId = req.user.id || req.user._id;
    const { tutorId } = req.params;
    const result = await addSavedTutorService(parentId, tutorId, req.user);
    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

export const getSavedTutors = async (req, res, next) => {
  try {
    const parentId = req.user.id || req.user._id;
    const savedTutors = await getSavedTutorsService(parentId, req.user);
    return res.status(200).json({
      success: true,
      data: savedTutors,
      savedTutors,
    });
  } catch (error) {
    next(error);
  }
};

export const removeSavedTutor = async (req, res, next) => {
  try {
    const parentId = req.user.id || req.user._id;
    const { tutorId } = req.params;
    const result = await removeSavedTutorService(parentId, tutorId, req.user);
    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};