import Parent from "../../modules/students/parent.model.js";

/**
 * Middleware to ensure the authenticated user has the 'parent' role
 * and an existing Parent profile.
 */
export const requireParent = async (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (req.user.role !== "parent") {
      return res.status(403).json({
        success: false,
        message: "Forbidden: Parent subscription features are exclusively for parent accounts",
      });
    }

    const parent = await Parent.findById(req.user.id);
    if (!parent) {
      return res.status(404).json({
        success: false,
        message: "Parent profile not found",
      });
    }

    req.parent = parent;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Parent authorization error",
    });
  }
};

export default requireParent;
