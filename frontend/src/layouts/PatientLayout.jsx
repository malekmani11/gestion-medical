import { Outlet, NavLink } from "react-router-dom";
import "../styles/Sidebar.css";

const PatientLayout = () => {
  return (
    <div className="admin-container">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2>Patient</h2>

        <NavLink to="/patient" end>
         🏠 Accueil
        </NavLink>

        <NavLink to="/patient/appointments">
          📅 Mes rendez-vous
        </NavLink>

        <NavLink to="/patient/consultations">
          🩺 Mes consultations
        </NavLink>

        <NavLink to="/patient/factures">
          💳 Mes factures
        </NavLink>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default PatientLayout;
