const authService = require("../services/authService");

const registerUser = async (req, res) => {
  try {
    const result = await authService.register(req.body);

    res.cookie("token", result.token, { httpOnly: true, sameSite: "lax" });
    res.status(201).json(result);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const result = await authService.login(req.body); // pass to service
    // console.log(result.token);
    
    res.cookie("token", result.token, { httpOnly: true, sameSite: "lax" });

    res.status(200).json({ result });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

module.exports = { registerUser, loginUser };
