const mongoose = require("mongoose");

const AppointmentSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },
    medecin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // User avec role "medecin"
      required: true
    },
    dateHeure: {
      type: Date,
      required: true
    },
    motif: {
      type: String
    },
    statut: {
  type: String,
 enum: ["prevu", "effectue", "annule"], // ✅ SANS ACCENTS
    default: "prevu", 
}

  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", AppointmentSchema);
