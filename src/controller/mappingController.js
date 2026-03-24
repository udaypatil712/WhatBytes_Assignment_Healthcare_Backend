const doctorModel = require("../model/doctorModel");
const patientModel = require("../model/patientModel");

const assignDoctor = async (req, res) => {
  try {
    const { doctorId, patientId } = req.body;

    const doctor = await doctorModel.findById(doctorId);

    if (!doctor) {
      const error = new Error("Doctor not Found");
      error.statusCode = 404;
      throw error;
    }

    const patient = await patientModel.findOne({
      _id: patientId,
      userId: req.user.userId,
    });

    if (!patient) {
      const error = new Error("Patient not Found");
      error.statusCode = 404;
      throw error;
    }
    const assignDoctor = patient.doctor.includes(doctorId);

    if (assignDoctor) {
      const error = new Error("Same Doctor already Assign To Same Patient");
      error.statusCode = 401;
      throw error;
    }

    patient.doctor.push(doctorId);
    await patient.save();

    res.status(200).json({
      message: "Doctor assigned to Patient",
      patient,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const getAllPatientWithDoctor = async (req, res) => {
  try {
    const patientsWithDoctors = await patientModel
      .find({ userId: req.user.userId })
      .populate("doctor");

    res.status(200).json({ patientsWithDoctors });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const getDoctorsByPatient = async (req, res) => {
  try {
    const getDoctors = await patientModel
      .findOne({
        _id: req.params.id,
        userId: req.user.userId,
      })
      .populate("doctor");

    res.status(200).json({ getDoctors });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const deleteDoctorByPatient = async (req, res) => {
  try {
    const doctorId = req.params.id;
    const { patientId } = req.body;

    const patient = await patientModel.findOne({
      _id: patientId,
      userId: req.user.userId,
    });

    if (!patient) {
      const error = new Error("Patient not Found");
      error.statusCode = 404;
      throw error;
    }

    const doctor = patient.doctor.includes(doctorId);

    if (!doctor) {
      const error = new Error("Doctor not Found");
      error.statusCode = 404;
      throw error;
    }

    patient.doctor.pull(doctorId);

    await patient.save();

    res.status(200).json({ message: "Doctor deleted from patient " });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

module.exports = {
  assignDoctor,
  getAllPatientWithDoctor,
  getDoctorsByPatient,
  deleteDoctorByPatient,
};
