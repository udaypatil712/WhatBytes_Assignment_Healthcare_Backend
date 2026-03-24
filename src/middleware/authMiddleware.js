const jwt = require("jsonwebtoken");
const userModel = require("../model/userModel");

const authMiddleware = async (req, res, next) => {
  try {
    // console.log(req.cookies);
    const token = req.cookies?.token;
    // console.log(token);
    if (!token) {
      return res.status(404).json({ message: "login required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // console.log(decoded);
    const user = await userModel.findOne({ userId: decoded.id });

    // console.log(user);

    req.user = {
      userId: user.id,
      name: user.name,
      email: user.email,
    };

    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = authMiddleware;
