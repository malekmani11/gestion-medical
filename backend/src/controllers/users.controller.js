const User = require("../models/User");

// GET tous les users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET un user par id
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
    res.json(user);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// UPDATE rôle ou infos user
exports.updateUser = async (req, res) => {
  try {
    const { nom, role } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { nom, role },
      { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });
    res.json({ message: "Utilisateur modifié ✔", user });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé ✔" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAllMedecins = async (req, res) => {
  try {
    const medecins = await User.find({ role: "medecin" }).select("-password");
    res.json(medecins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateUserRole = async (req, res) => {
  const { role } = req.body;

  if (!["admin", "medecin", "secretaire", "patient"].includes(role)) {
    return res.status(400).json({ message: "Rôle invalide" });
  }

  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  ).select("-password");

  res.json({ message: "Rôle mis à jour ✔", user });
};
exports.assignSpecialite = async (req, res) => {
  try {
    const { id } = req.params;
    const { specialiteId } = req.body;

    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

    if (user.role !== "medecin") {
      return res.status(400).json({ message: "Cet utilisateur n'est pas un médecin" });
    }

    user.specialite = specialiteId;
    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Erreur serveur" });
  }
};


