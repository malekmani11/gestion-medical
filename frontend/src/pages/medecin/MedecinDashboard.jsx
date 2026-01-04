import { useNavigate } from "react-router-dom";
import "../../styles/Dashboard.css";

const MedecinDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-content">
      <h1>🩺 Tableau de bord Médecin</h1>

      <div className="dashboard-grid">
        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/medecin/appointments")}
        >
          <h3>📅 Mes rendez-vous</h3>
          <p>Consulter les rendez-vous à venir</p>
        </div>

        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/medecin/consultations")}
        >
          <h3>📝 Mes consultations</h3>
          <p>Gérer les consultations</p>
        </div>

        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/medecin/factures")}
        >
          <h3>🧾 Mes factures</h3>
          <p>Consulter et modifier les factures</p>
        </div>
      </div>
    </div>
  );
};

export default MedecinDashboard;
