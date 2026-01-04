const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");
const User = require("../models/User");

exports.createAppointment = async (req, res) => {
  try {
    const { patient, medecin, dateHeure, motif } = req.body;

    const p = await Patient.findById(patient);
    if (!p) {
      return res.status(400).json({ message: "Patient introuvable" });
    }

    const m = await User.findOne({
      _id: medecin,
      role: "medecin",
    });
    if (!m) {
      return res.status(400).json({ message: "Médecin invalide" });
    }

    const rdv = await Appointment.create({
      patient,
      medecin,
      dateHeure,
      motif,
      statut: "prevu",
    });

    res.status(201).json({
      message: "Rendez-vous créé ✔",
      rdv,
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


exports.getAppointments = async (req, res) => {
  try {
    const rdvs = await Appointment.find()
      .populate("patient", "nom prenom")
      .populate("medecin", "nom")
      .sort({ dateHeure: 1 });

    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// UPDATE statut RDV
exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { statut } = req.body;
    const allowed = ["prévu", "effectué", "annulé"];

    if (!allowed.includes(statut)) {
      return res.status(400).json({ message: "Statut invalide" });
    }

    const rdv = await Appointment.findByIdAndUpdate(
      req.params.id,
      { statut },
      { new: true }
    );

    if (!rdv) return res.status(404).json({ message: "RDV introuvable" });

    res.json({ message: "Rendez-vous mis à jour ✔", rdv });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
exports.getMyAppointments = async (req, res) => {
  try {
    const rdvs = await Appointment.find({ medecin: req.user.id })
      .populate("patient", "nom prenom")
      .populate("medecin", "nom")
      .sort({ dateHeure: 1 });

    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientAppointments = async (req, res) => {
  try {
    const patientId = req.user.id;

    const rdvs = await Appointment.find({ patient: patientId })
      .populate("medecin", "nom")
      .sort({ dateHeure: 1 });

    res.json(rdvs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



