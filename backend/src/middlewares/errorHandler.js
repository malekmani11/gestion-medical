module.exports = (err, req, res, next) => {
  console.error("🔥 Erreur backend :", err);

  if (err.name === "ValidationError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "ID invalide" });
  }

  res.status(500).json({ message: "Erreur serveur interne" });
};
