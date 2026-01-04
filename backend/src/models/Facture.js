const mongoose = require("mongoose");

const FactureSchema = new mongoose.Schema(
  {
    patient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Patient",
      required: true
    },
    consultation: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Consultation",
      required: true,
      unique: true
    },
    montant: {
      type: Number,
      required: true
    },
    modePaiement: {
      type: String,
      enum: ["especes", "carte", "virement"],
      required: true
    },
    datePaiement: {
      type: Date,
      default: Date.now
    },
    statut: {
      type: String,
      enum: ["payée", "non payée"],
      default: "payée"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Facture", FactureSchema);
