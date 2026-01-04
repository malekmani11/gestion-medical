const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { nom, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "Email déjà utilisé" });
    }

    const user = new User({
      nom,
      email,
      password,          
      role: role || "patient"
    });

    await user.save();

    res.status(201).json({
      message: "Utilisateur créé ✔",
      user: {
        _id: user._id,
        nom: user.nom,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "Utilisateur introuvable" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(401).json({ message: "Mot de passe incorrect" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

   res.json({
  message: "Connexion réussie ✔",
  token,
  user: {
    _id: user._id,
    nom: user.nom,
    email: user.email,
    role: user.role
  }
});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
