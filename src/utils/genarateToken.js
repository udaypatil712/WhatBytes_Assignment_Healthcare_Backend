const jwt = require("jsonwebtoken");

const genarateToken = (user) => {
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "2d" },
  );
  return token;
};

module.exports = genarateToken;
