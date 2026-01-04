import { NavLink, Outlet } from "react-router-dom";

const SecretaireLayout = () => {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>Secrétaire</h2>

        <NavLink to="/secretaire">🏠 Accueil</NavLink>
        <NavLink to="/secretaire/patients"> 👤 Patients</NavLink>
<NavLink to="/secretaire/patients/create" className="sub-link">
    ➕ Ajouter patient
</NavLink>
 
        <NavLink to="/secretaire/appointments">➕ Rendez-vous</NavLink>
        
        <NavLink to="/secretaire/consultations"> 🩺 Consultations</NavLink>
        <NavLink to="/secretaire/factures">💳 Factures</NavLink>
      </aside>

      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default SecretaireLayout;
