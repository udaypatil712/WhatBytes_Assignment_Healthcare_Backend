const patientModel = require("../model/patientModel");

const registerPatient = async (req, res) => {
  try {
    const { patient_name, disease, age } = req.body;
    console.log(patient_name, disease, age);
    if (!patient_name || !disease || !age) {
      const error = new Error("All field Required");
      error.statusCode = 401;
      throw error;
    }

    const patient = await patientModel.create({
      patient_name,
      disease,
      age,
      userId: req.user.userId,
    });

    // console.log(req.user.userId);

    res.status(201).json({ message: "patient created", patient });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const getPatients = async (req, res) => {
  try {
    console.log(req.user.userId);
    const userId = req.user.userId;
    const getPatients = await patientModel.find({ userId });

    res.status(200).json({ message: "Get Patients", getPatients });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const getPatientById = async (req, res) => {
  try {
    const patientId = req.params.id;
    const userId = req.user.userId;

    // console.log(patientId, userId);

    const patient = await patientModel.findOne({
      _id: patientId,
      userId,
    });
    console.log("patient", patient);
    if (!patient) {
      const error = new Error("Patient Not Found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ patient });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const updatePatient = async (req, res) => {
  try {
    // console.log(req.params.id);
    // console.log(req.user.userId);
    const patient = await patientModel.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.userId,
      },
      req.body,
      { new: true },
    );

    if (!patient) {
      const error = new Error("Patient Not Found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ patient });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const deletePatient = async (req, res) => {
  try {
    const patient = await patientModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId,
    });

    if (!patient) {
      const error = new Error("Patient Not Found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ message: "Patient Deleted" });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

module.exports = {
  registerPatient,
  getPatients,
  getPatientById,
  updatePatient,
  deletePatient,
};
