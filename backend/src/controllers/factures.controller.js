const Facture = require("../models/Facture");
const Consultation = require("../models/Consultation");

exports.createFacture = async (req, res) => {
  try {
    const { consultation, montant, modePaiement } = req.body;

    console.log("BODY FACTURE :", req.body);

    const cons = await Consultation.findById(consultation).populate("patient");
    if (!cons) {
      return res.status(404).json({ message: "Consultation introuvable" });
    }

    const exist = await Facture.findOne({ consultation });
    if (exist) {
      return res.status(400).json({
        message: "Une facture existe déjà pour cette consultation",
      });
    }

    const facture = await Facture.create({
      patient: cons.patient._id,   
      consultation: cons._id,
      montant: montant,
      modePaiement: modePaiement,
      statut: "payée",             
    });

    res.status(201).json({
      message: "Facture créée ✔",
      facture,
    });

  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


exports.getAllFactures = async (req, res) => {
  try {
    const factures = await Facture.find()
      .populate({
        path: "consultation",
        populate: [{ path: "patient" }, { path: "medecin" }],
      });

    res.json(factures);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFactureById = async (req, res) => {
  try {
    const facture = await Facture.findById(req.params.id).populate({
      path: "consultation",
      populate: [{ path: "patient" }, { path: "medecin" }],
    });

    if (!facture) {
      return res.status(404).json({ message: "Facture introuvable" });
    }

    res.json(facture);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getFacturesByPatient = async (req, res) => {
  try {
    const { patientId } = req.params;

    const factures = await Facture.find()
      .populate({
        path: "consultation",
        match: { patient: patientId },
        populate: [{ path: "patient" }, { path: "medecin" }],
      });

    const filtered = factures.filter(f => f.consultation != null);

    res.json(filtered);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateFacture = async (req, res) => {
  try {
    const updateData = {};

    if (req.user.role === "medecin") {
      if (req.body.montant !== undefined) {
        updateData.montant = req.body.montant;
      }

      if (req.body.modePaiement) {
        updateData.modePaiement = req.body.modePaiement;
      }
    }

    if (req.user.role === "secretaire") {
      if (!["payée", "non payée"].includes(req.body.statut)) {
        return res.status(400).json({ message: "Statut invalide" });
      }
      updateData.statut = req.body.statut;
    }

    const facture = await Facture.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!facture) {
      return res.status(404).json({ message: "Facture introuvable" });
    }

    res.json({ message: "Facture modifiée ✔", facture });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


exports.deleteFacture = async (req, res) => {
  try {
    const deleted = await Facture.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Facture introuvable" });
    }

    res.json({ message: "Facture supprimée ✔" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.getFacturesByMedecin = async (req, res) => {
  try {
    const factures = await Facture.find()
      .populate({
        path: "consultation",
        match: { medecin: req.user.id },
        populate: [
          { path: "patient", select: "nom prenom" },
          { path: "medecin", select: "nom" }
        ]
      });

    const filtered = factures.filter(f => f.consultation);

    res.status(200).json(filtered);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


exports.getMyFacturesPatient = async (req, res) => {
  try {
    const factures = await Facture.find({ patient: req.user.id })
      .populate("consultation")
      .sort({ createdAt: -1 });

    res.json(factures);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

