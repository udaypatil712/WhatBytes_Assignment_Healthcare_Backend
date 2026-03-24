const doctorModel = require("../model/doctorModel");

const registerDoctor = async (req, res) => {
  try {
    const { doctor_name, specialization, experience } = req.body;

    if (!doctor_name || !specialization || !experience) {
      const error = new Error("All field Required");
      error.statusCode = 404;
      throw error;
    }

    const doctor = await doctorModel.create({
      doctor_name,
      specialization,
      experience,
    });

    res.status(201).json({ message: "doctor created", doctor });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const getDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel.find();

    if (!doctors) {
      const error = new Error("Doctors is not available");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({ doctors });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const getDoctorsById = async (req, res) => {
  try {
    const doctorId = req.params.id;

    const doctor = await doctorModel.findById(doctorId);
    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({ doctor });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const updateDoctor = async (req, res) => {
  try {
    const doctorId = req.params.id;
    console.log(doctorId);
    const updatedDetails = await doctorModel.findByIdAndUpdate(
      doctorId,
      req.body,
      { new: true },
    );

    res.status(200).json({ updatedDetails });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

const deleteDoctor = async (req, res) => {
  try {
    console.log(req.params.id);
    if (!req.params.id) {
      const error = new Error("Doctor not found");
      error.statusCode = 404;
      throw error;
    }
    const doctor = await doctorModel.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "doctor deleted" });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message,
    });
  }
};

module.exports = {
  registerDoctor,
  getDoctors,
  getDoctorsById,
  updateDoctor,
  deleteDoctor,
};
