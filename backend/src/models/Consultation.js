const mongoose = require("mongoose");

const ConsultationSchema = new mongoose.Schema(
  {
    appointment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
      required: true,
    },
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true,
    },
    medecin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    motif: String,
    diagnostic: String,
    traitement: String,
    notes: String,
    prix: Number,
    prochainRDV: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Consultation", ConsultationSchema);
