const Specialite = require("../models/Specialite");


exports.createSpecialite = async (req, res) => {
  try {
    let { nom } = req.body;

    if (!nom || !nom.trim()) {
      return res.status(400).json({ message: "Nom obligatoire" });
    }

    nom = nom.trim().toLowerCase();

    const exist = await Specialite.findOne({ nom });
    if (exist) {
      return res.status(400).json({ message: "Spécialité déjà existante" });
    }

    const specialite = await Specialite.create({ nom });

    res.status(201).json(specialite);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// GET ALL
exports.getAllSpecialites = async (req, res) => {
  try {
    const specs = await Specialite.find();
    res.json(specs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ONE
exports.getSpecialiteById = async (req, res) => {
  try {
    const spec = await Specialite.findById(req.params.id);
    if (!spec) return res.status(404).json({ message: "Spécialité introuvable" });
    res.json(spec);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE
exports.updateSpecialite = async (req, res) => {
  try {
    const spec = await Specialite.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!spec) return res.status(404).json({ message: "Spécialité introuvable" });
    res.json({ message: "Spécialité modifiée ✔", spec });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE
exports.deleteSpecialite = async (req, res) => {
  try {
    await Specialite.findByIdAndDelete(req.params.id);
    res.json({ message: "Spécialité supprimée ✔" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
