import { useNavigate } from "react-router-dom";
import "../../styles/Dashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-content">
      <h1>👑 Tableau de bord Administrateur</h1>

      <div className="dashboard-grid">
        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/admin/users")}
        >
          <h3>👥 Utilisateurs</h3>
          <p>Gérer les comptes et les accès</p>
        </div>

        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/admin/roles")}
        >
          <h3>🎭 Rôles</h3>
          <p>Attribuer et modifier les rôles</p>
        </div>

        <div
          className="dashboard-card clickable"
          onClick={() => navigate("/admin/specialites")}
        >
          <h3>🩺 Spécialités</h3>
          <p>Gérer les spécialités médicales</p>
        </div>

      
      </div>
    </div>
  );
};

export default AdminDashboard;
