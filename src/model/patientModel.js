const mongoose = require("mongoose");

const patientSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    doctor: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "doctor",
      },
    ],
    patient_name: {
      type: String,
      trim: true,
      required: true,
      minLength: 2,
      maxLength: 30,
    },
    disease: {
      type: String,
      trim: true,
      required: true,
      lowercase: true,
    },
    age: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("patient", patientSchema);
