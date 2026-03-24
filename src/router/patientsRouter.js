const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const patientController = require("../controller/patientController");

router.post("/patients", authMiddleware, patientController.registerPatient);

router.get("/patients", authMiddleware, patientController.getPatients);

router.get("/patients/:id", authMiddleware, patientController.getPatientById);

router.put("/patients/:id", authMiddleware, patientController.updatePatient);

router.delete("/patients/:id", authMiddleware, patientController.deletePatient);

module.exports = router;
