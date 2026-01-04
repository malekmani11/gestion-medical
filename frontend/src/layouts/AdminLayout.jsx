import { NavLink, Outlet } from "react-router-dom";
import "../styles/AdminLayout.css";

const AdminLayout = () => {
  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <h2>👑 Admin</h2>

        <NavLink to="/admin">🏠 Accueil</NavLink>

        <NavLink to="/admin/users">
          👥 Utilisateurs
        </NavLink>

        <NavLink to="/admin/roles">
          🎭 Rôles
        </NavLink>

        <NavLink to="/admin/specialites">
          🩺 Spécialités
        </NavLink>
      </aside>

      <main className="admin-content">
        <Outlet />
              

      </main>
    </div>
  );
};

export default AdminLayout;
