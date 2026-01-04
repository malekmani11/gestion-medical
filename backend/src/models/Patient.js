const mongoose = require("mongoose");

const PatientSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true
    },
    prenom: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      trim: true
    },
    telephone: {
      type: String,
      trim: true
    },
    dateNaissance: {
      type: Date
    },
    sexe: {
      type: String,
      enum: ["H", "F"],
      default: "H"
    },
    adresse: {
      type: String
    },
    antecedents: {
      type: String 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", PatientSchema);
