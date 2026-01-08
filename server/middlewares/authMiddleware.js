const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

const authMiddleware = async (req, res, next) => {
  const token = req.header("Authorization").split(" ")[1];
  try {
    if (!token) {
      return res
        .status(400)
        .json({ success: false, error: "Token Not Provided" });
    }
    const decoded = jwt.verify(token, process.env.JWT_KEY);
    const user = await User.findById({ _id: decoded.id }).select("-password");
    if (!user) {
      return res.status(400).json({ success: false, error: "User not Found" });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(500).json({ success: false, error: "Server Error" });
  }
};
module.exports = authMiddleware;
