const mongoose = require("mongoose");

const doctorSchema = mongoose.Schema(
  {
    doctor_name: {
      type: String,
      required: true,
      trim: true,
    },
    specialization: {
      type: String,
      required: true,
      trim: true,
    },
    experience: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("doctor", doctorSchema);
