const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const mappingController = require("../controller/mappingController");
const router = express.Router();

router.post("/mappings", authMiddleware, mappingController.assignDoctor);

router.get(
  "/mappings",
  authMiddleware,
  mappingController.getAllPatientWithDoctor,
);

router.get(
  "/mappings/:id",
  authMiddleware,
  mappingController.getDoctorsByPatient,
);

router.delete(
  "/mappings/:id",
  authMiddleware,
  mappingController.deleteDoctorByPatient,
);

module.exports = router;
