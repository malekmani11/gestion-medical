const Consultation = require("../models/Consultation");
const { generateText } = require("../config/gemini");

exports.analyzeConsultation = async (req, res) => {
  try {
    const consultation = await Consultation.findById(req.params.consultationId)
      .populate("patient", "nom prenom sexe age")
      .populate("medecin", "nom");

    if (!consultation) {
      return res.status(404).json({ message: "Consultation introuvable" });
    }

    const prompt = `
Tu es un assistant médical intelligent.
Tu aides à la décision clinique, sans poser de diagnostic définitif.

Patient : ${consultation.patient.nom} ${consultation.patient.prenom}
Motif : ${consultation.motif}
Notes cliniques : ${consultation.notes}

Donne :
1. Résumé clinique
2. Hypothèses médicales
3. Examens recommandés
4. Conseils de suivi
5. Avertissement médical
`;

    const aiReport = await generateText(prompt);

    res.json({ success: true, aiReport });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Erreur lors de l'analyse IA",
      error: err.message,
    });
  }
};
