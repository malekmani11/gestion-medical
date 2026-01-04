import { useState } from "react";
import { analyzeConsultation } from "../services/aiService";

const ConsultationAI = ({ consultationId, token }) => {
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState("");
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    setLoading(true);
    setError("");
    setReport("");

    try {
      const data = await analyzeConsultation(consultationId, token);
      setReport(data.aiReport);
    } catch (err) {
      setError(
        err.response?.data?.message || "Erreur lors de l'analyse IA"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-box">
      <button onClick={handleAnalyze} disabled={loading}>
        {loading ? "Analyse en cours..." : "🧠 Analyser avec IA"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {report && (
        <div className="ai-report">
          <h3>📋 Rapport IA</h3>
          <pre>{report}</pre>
        </div>
      )}
    </div>
  );
};

export default ConsultationAI;
