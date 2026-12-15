import User from "../../modules/auth/auth.model.js";

const requireAdmin = async (req, res, next) => {
  try {
    if (!req.user?.id || req.user?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Administrator access required.",
      });
    }

    const admin = await User.findById(req.user.id)
      .select("name email role status")
      .lean();

    if (!admin || admin.role !== "admin" || admin.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Administrator access revoked or unavailable.",
      });
    }

    req.adminUser = {
      userId: admin._id,
      name: admin.name,
      email: admin.email,
    };

    return next();
  } catch (error) {
    return next(error);
  }
};

export default requireAdmin;
