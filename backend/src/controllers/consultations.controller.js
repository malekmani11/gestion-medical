const Consultation = require("../models/Consultation");
const Patient = require("../models/Patient");
const User = require("../models/User");
const Appointment = require("../models/Appointment");


exports.createConsultation = async (req, res) => {
  try {
    const { appointment, motif, notes, prix, prochainRDV } = req.body;

    const rdv = await Appointment.findById(appointment).populate("patient");
    if (!rdv) {
      return res.status(400).json({ message: "Rendez-vous introuvable" });
    }

    const medecin = req.user.id;

    if (rdv.medecin.toString() !== medecin) {
      return res.status(403).json({ message: "Accès refusé à ce rendez-vous" });
    }

    const exist = await Consultation.findOne({ appointment });
    if (exist) {
      return res.status(400).json({
      });
    }

    const consultation = await Consultation.create({
      appointment: rdv._id,
      patient: rdv.patient._id,
      medecin,
      motif,
      notes,
      prix,
      prochainRDV,
    });

    rdv.statut = "effectue";
    await rdv.save();

    res.status(201).json({
      message: "Consultation créée ✔",
      consultation,
    });

  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

exports.getConsultationsByPatient = async (req, res) => {
  try {
    const consultations = await Consultation.find({
      patient: req.params.patientId,
    })
      .populate("medecin", "nom")
      .sort({ createdAt: -1 });

    res.json(consultations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyConsultations = async (req, res) => {
  try {
    console.log("MEDECIN CONNECTÉ =", req.user.id);

    const consultations = await Consultation.find({
      medecin: req.user.id
    })
      .populate("patient", "nom prenom")
      .sort({ createdAt: -1 });

    res.json(consultations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};
exports.getAllConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find()
      .populate("patient", "nom prenom")
      .populate("medecin", "nom");

    res.json(consultations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getConsultationById = async (req, res) => {
  try {
    const consultation = await Consultation.findById(req.params.id)
      .populate("patient", "nom prenom")
      .populate("medecin", "nom");

    if (!consultation) {
      return res.status(404).json({ message: "Consultation introuvable" });
    }

    res.json(consultation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.updateConsultation = async (req, res) => {
  try {
    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
      .populate("patient", "nom prenom")
      .populate("medecin", "nom");

    if (!consultation) {
      return res.status(404).json({ message: "Consultation introuvable" });
    }

    res.json({ message: "Consultation modifiée ✔", consultation });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
