const express = require("express");
const router = express.Router();

const {
  registerValidation,
  loginValidation,
} = require("../validations/userValidation");
const validation = require("../middleware/validation");
const authController = require("../controller/authController");

router.get("/check", (req, res) => {
  res.send("hii fro  router");
});

router.post(
  "/register",
  validation(registerValidation),
  authController.registerUser,
);

router.post("/login", validation(loginValidation), authController.loginUser);

module.exports = router;
