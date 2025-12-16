import User from "../model/User.js";

const adminMiddleware = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId);
    if (!user || !user.isAdmin) {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  } catch {
    res.status(403).json({ message: "Unauthorized" });
  }
};

export default adminMiddleware;
