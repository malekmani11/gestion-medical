const Patient = require("../models/Patient");

// CREATE
exports.createPatient = async (req, res) => {
  try {
    const patient = await Patient.create(req.body);
    res.json({ message: "Patient créé ✔", patient });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// GET ALL
exports.getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ONE
exports.getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient introuvable" });
    res.json(patient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE
exports.updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json({ message: "Patient modifié ✔", patient });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE
exports.deletePatient = async (req, res) => {
  try {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Patient supprimé ✔" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
