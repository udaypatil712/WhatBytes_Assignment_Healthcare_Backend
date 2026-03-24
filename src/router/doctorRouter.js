const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const doctorController = require("../controller/doctorController");

router.post("/doctor", authMiddleware, doctorController.registerDoctor);

router.get("/doctor", authMiddleware, doctorController.getDoctors);

router.get("/doctor/:id", authMiddleware, doctorController.getDoctorsById);

router.put("/doctor/:id", authMiddleware, doctorController.updateDoctor);

router.delete("/doctor/:id", authMiddleware, doctorController.deleteDoctor);

module.exports = router;
