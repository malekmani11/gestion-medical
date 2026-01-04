import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../styles/Dashboard.css";

const Roles = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/users")
      .then(res => setUsers(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleRoleChange = async (userId, newRole) => {
    try {
      await api.put(`/users/${userId}/role`, { role: newRole });
      setUsers(users.map(u =>
        u._id === userId ? { ...u, role: newRole } : u
      ));
    } catch (err) {
      alert("Erreur lors de la mise à jour du rôle");
      console.error(err);
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="dashboard-body">
      <h2>🎭 Gestion des rôles</h2>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Rôle</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u._id}>
              <td>{u.nom}</td>
              <td>{u.email}</td>
              <td>
                <select
                  className="role-select"
                  value={u.role}
                  onChange={e => handleRoleChange(u._id, e.target.value)}
                >
                  <option value="admin">Admin</option>
                  <option value="medecin">Médecin</option>
                  <option value="secretaire">Secrétaire</option>
                  <option value="patient">Patient</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Roles;
