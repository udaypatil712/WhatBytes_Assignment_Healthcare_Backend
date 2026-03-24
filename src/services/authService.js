const userModel = require("../model/userModel");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/genarateToken");

const register = async ({ name, email, password }) => {
  const existingUser = await userModel.findOne({
    email,
  });
  if (existingUser) {
    const error = new Error("User already exists");
    error.statusCode = 409;
    throw error;
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    name,
    email,
    password: hashPassword,
  });

  const token = generateToken(user);

  return { token, user };
};

const login = async ({ email, password }) => {
  const user = await userModel.findOne({ email }).select("+password");
  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  const existingUser = await bcrypt.compare(password, user.password);

  if (!existingUser) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }
  const token = generateToken(user);

  return { token };
};

module.exports = { register, login };
