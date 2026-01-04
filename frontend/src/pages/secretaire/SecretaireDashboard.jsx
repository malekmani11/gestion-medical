import { useNavigate } from "react-router-dom";
import "../../styles/Dashboard.css";

const SecretaireDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-content">
      <h1>🧑‍💼 Tableau de bord Secrétaire</h1>

      <div className="dashboard-grid">
        <div className="dashboard-card clickable" onClick={() => navigate("/secretaire/patients")}>
          <h3>👤 Patients</h3>
          <p>Gérer les patients</p>
        </div>

        <div className="dashboard-card clickable" onClick={() => navigate("/secretaire/appointments")}>
          <h3>📅 Rendez-vous</h3>
          <p>Créer et gérer les rendez-vous</p>
        </div>

        <div className="dashboard-card clickable" onClick={() => navigate("/secretaire/consultations")}>
          <h3>🩺 Consultations</h3>
          <p>Consulter les consultations</p>
        </div>

        <div className="dashboard-card clickable" onClick={() => navigate("/secretaire/factures")}>
          <h3>🧾 Factures</h3>
          <p>Gérer les paiements</p>
        </div>
      </div>
    </div>
  );
};

export default SecretaireDashboard;
