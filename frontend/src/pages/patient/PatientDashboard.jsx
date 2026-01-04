import { useNavigate } from "react-router-dom";
import "../../styles/PatientDashboard.css";

const PatientDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="patient-dashboard">
      <h1>👤 Tableau de bord</h1>
      <p className="subtitle">
        Bienvenue dans votre espace personnel
      </p>

      <div className="patient-cards">
        <div
          className="card clickable"
          onClick={() => navigate("/patient/appointments")}
        >
          <h3>📅 Mes rendez-vous</h3>
          <p>Consulter vos rendez-vous à venir</p>
        </div>

        <div
          className="card clickable"
          onClick={() => navigate("/patient/consultations")}
        >
          <h3>🩺 Mes consultations</h3>
          <p>Voir l’historique de vos consultations</p>
        </div>

        <div
          className="card clickable"
          onClick={() => navigate("/patient/factures")}
        >
          <h3>💳 Mes factures</h3>
          <p>Consulter et télécharger vos factures</p>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
