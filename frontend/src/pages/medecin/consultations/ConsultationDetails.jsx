import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../../api/axios";
import "../../../styles/Dashboard.css";

const ConsultationDetails = () => {
  const { id } = useParams();

  const [consultation, setConsultation] = useState(null);
  const [aiReport, setAiReport] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const [errorAI, setErrorAI] = useState("");

  useEffect(() => {
    api.get(`/consultations/${id}`)
      .then(res => setConsultation(res.data))
      .catch(console.error);
  }, [id]);

  // 🧠 APPEL IA
  const analyzeWithAI = async () => {
    try {
      setLoadingAI(true);
      setErrorAI("");
      setAiReport("");

      const res = await api.post(`/ai/consultation/${id}`);
      setAiReport(res.data.aiReport);

    } catch (err) {
      console.error(err);
      setErrorAI("Erreur lors de l'analyse IA");
    } finally {
      setLoadingAI(false);
    }
  };

  if (!consultation) return <p>Chargement...</p>;

  return (
    <div className="dashboard-body">
      <h2 className="details-title">🩺 Détails consultation</h2>

      <div className="details-list">
        <div className="details-item">
          <span>👤 Patient</span>
          <strong>
            {consultation.patient?.nom} {consultation.patient?.prenom}
          </strong>
        </div>

        <div className="details-item">
          <span>🧠 Diagnostic</span>
          <strong>{consultation.diagnostic || "-"}</strong>
        </div>

        <div className="details-item">
          <span>📝 Notes</span>
          <strong>{consultation.notes || "-"}</strong>
        </div>

        <div className="details-item price">
          <span>💰 Prix</span>
          <strong>{consultation.prix} DT</strong>
        </div>
      </div>

      {/* 🔹 BOUTON IA */}
      <div style={{ marginTop: "30px" }}>
        <button
          className="btn-primary"
          onClick={analyzeWithAI}
          disabled={loadingAI}
        >
          🧠 Analyser avec IA
        </button>
      </div>

      {/* 🔹 LOADING */}
      {loadingAI && <p>Analyse IA en cours...</p>}

      {/* 🔹 ERREUR */}
      {errorAI && <p style={{ color: "red" }}>{errorAI}</p>}

      {/* 🔹 RÉSULTAT IA */}
      {aiReport && (
        <div className="ai-report">
          <h3>📊 Analyse IA</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{aiReport}</pre>
        </div>
      )}
    </div>
  );
};

export default ConsultationDetails;
