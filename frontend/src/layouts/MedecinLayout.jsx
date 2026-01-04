import { NavLink, Outlet } from "react-router-dom";

const MedecinLayout = () => {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>Médecin</h2>

        <NavLink to="/medecin"> 🏠 Accueil</NavLink>
        <NavLink to="/medecin/consultations">🩺 Consultations</NavLink>
        <NavLink to="/medecin/consultations/create">➕ Nouvelle consultation</NavLink>
        <NavLink to="/medecin/factures">Factures</NavLink>
        <NavLink to="/medecin/factures/create">➕ Nouvelle facture</NavLink>
        <NavLink to="/medecin/appointments">📅 Rendez-vous</NavLink>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default MedecinLayout;
